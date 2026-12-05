
const URL_BASE='https://dpqqjjjaojqsvdmpffks.supabase.co', KEY='sb_publishable_MLibB3KTkMg22fAUntST6A_WVUv5bW_';
const tabs=[['overview','Overview'],['enquiries','Requests'],['reviews','Reviews'],['services','Services'],['team','Team'],['projects','Projects'],['audit','Web Analytics'],['settings','Settings']];
const $=id=>document.getElementById(id);
let db, channel, currentUser, currentMembership, busy=false;
const canView=id=>currentMembership?.active&&(currentMembership.role==='super_admin'||currentMembership.permissions?.[id]?.view===true);
const table=n=>'kfp_backup_'+n;
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e};
function button(text,fn){const b=el('button',text,'kfp-btn');b.dataset.action=text.toLowerCase();b.type='button';b.onclick=async()=>{b.disabled=true;try{await fn()}catch(e){alert(e.message)}finally{b.disabled=false}};return b}
function check(r){if(r.error)throw Error(r.error.message);return r.data}
async function rows(n){const data=check(await db.from(table(n)).select('*'));return [...new Map(data.map(x=>[x.id??x.user_id,x])).values()]}
function showAuth(on){$('login-view').classList.toggle('hidden',on);$('login-view').style.display=on?'none':'grid';$('app-shell').classList.toggle('hidden',!on);$('app-shell').style.display=on?'flex':'none'} function toggleAuth(on){showAuth(on);if(!on){currentUser=null;if(db){if(channel)db.removeChannel(channel);channel=null;db.auth.signOut().catch(console.error)}}}
async function handleSignIn(e){e.preventDefault();try{if(!db)throw Error('Authentication service is not ready. Reload and try again.');localStorage.setItem('kfp-admin-remember',$('kfp-remember').checked?'yes':'no');check(await db.auth.signInWithPassword({email:$('kfp-email').value,password:$('kfp-password').value}));await authorize()}catch(err){alert(err.message)}}
async function authorize(){const u=check(await db.auth.getUser()).user;if(!u)throw Error('Sign in required');const membership=check(await db.from(table('admin_users')).select('*').eq('user_id',u.id).maybeSingle());if(!membership?.active){await db.auth.signOut();throw Error('Account is not authorized for backup admin')}currentUser=u;currentMembership=membership;document.querySelectorAll('#sidebar-nav [data-tab]').forEach(b=>b.hidden=!canView(b.dataset.tab));document.querySelectorAll('.mobile-bottom a').forEach(a=>a.hidden=!canView(a.getAttribute('href').replace('.html','')));toggleAuth(true);await refreshAdminBrand();await renderView();if(channel)await db.removeChannel(channel);channel=db.channel('backup-admin');for(const n of ['enquiries','reviews','services','team_members','projects','social_links','website_settings','visitor_events','cookie_consents'])channel.on('postgres_changes',{event:'*',schema:'public',table:table(n)},()=>{if(!viewTables[activeTab()]?.includes(n))return;clearTimeout(refreshTimer);refreshTimer=setTimeout(()=>{if(!busy&&!document.querySelector('dialog[open], [data-editing]')&&!document.activeElement?.matches('input,textarea,select')&&viewTables[activeTab()]?.includes(n))renderView()},250)});channel.subscribe()}
function field(parent,label,value='',type='text'){const l=el('label',label,'block font-medium');const i=el(type==='textarea'?'textarea':'input');if(type!=='textarea')i.type=type;i.value=value??'';i.className=type==='checkbox'?'kfp-check':'kfp-field';if(type==='checkbox')l.className='kfp-check-row';else l.className='kfp-field-label';l.append(i);parent.append(l);return i}
function panel(root,title){const p=el('section',null,'bg-white border rounded-lg p-4 space-y-3');p.append(el('h2',title,'text-xl font-bold'));root.append(p);return p}
async function write(n,row,id){busy=true;try{const q=db.from(table(n));check(await(id?q.update(row).eq('id',id):q.insert(row)));await renderView()}finally{busy=false}}

const defaultStatuses=['New','Viewed','Connected','Follow-up','Quotation Sent','Closed','Not Interested'];
async function requestStatuses(){const cfg=(await rows('website_settings')).find(x=>x.id==='main');return Array.isArray(cfg?.data?.requestStatuses)?cfg.data.requestStatuses:defaultStatuses}
function contactLink(label,href){const a=el('a',label,'inline-block px-3 py-2 rounded border bg-light-primary text-white');a.href=href;if(href.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer'}return a}
function paginate(root,records,draw,defaultSize=10){let page=0,size=defaultSize;const body=el('div'),footer=el('div',null,'kfp-pagination');root.append(body,footer);function render(){const pages=Math.max(1,Math.ceil(records.length/size));page=Math.min(page,pages-1);body.replaceChildren();footer.replaceChildren();draw(body,records.slice(page*size,(page+1)*size),page*size);const count=el('span',records.length?'Showing '+(page*size+1)+'–'+Math.min((page+1)*size,records.length)+' of '+records.length:'0 records');const select=el('select');select.setAttribute('aria-label','Rows per page');for(const n of [10,20]){const o=el('option',n+' per page');o.value=n;select.append(o)}select.value=size;select.onchange=()=>{size=Number(select.value);page=0;render()};const prev=button('Previous',()=>{page--;render()}),next=button('Next',()=>{page++;render()});prev.disabled=page===0;next.disabled=page>=pages-1;footer.append(count,select,prev,el('span','Page '+(page+1)+' of '+pages),next)}render()}
async function renderRequests(root){const [data,statuses]=await Promise.all([rows('enquiries'),requestStatuses()]);data.sort((a,b)=>b.created_at.localeCompare(a.created_at)||String(a.id).localeCompare(String(b.id)));const filter=el('select');for(const v of ['All statuses',...new Set([...statuses,...data.map(x=>x.status)])]){const o=el('option',v);o.value=v;filter.append(o)}const search=el('input');search.placeholder='Search requests';const toolbar=el('div',null,'kfp-toolbar');toolbar.append(search,filter);root.append(toolbar);const report=panel(root,'Enquiry report');const list=el('div');report.append(list);function details(row){const d=el('dialog',null,'kfp-request-dialog');d.append(el('h2','Request details'));for(const [label,value] of [['Request ID',row.id],['Customer',row.name],['Phone',row.phone],['Email',row.email],['Submitted',new Date(row.created_at).toLocaleString()],['Request details',row.message]])d.append(el('strong',label),el('p',value||'—','whitespace-pre-wrap break-words'));const notes=field(d,'Internal notes',row.notes,'textarea');const feedback=el('p','Notes save when you leave the field.');let pending=Promise.resolve();notes.onchange=()=>{const value=notes.value;pending=pending.then(async()=>{busy=true;feedback.textContent='Saving…';try{check(await db.from(table('enquiries')).update({notes:value}).eq('id',row.id).select('id').single());row.notes=value;feedback.textContent='Saved'}catch(e){feedback.textContent='Not saved: '+e.message}finally{busy=false}})};d.append(feedback,button('Close',async()=>{notes.blur();await pending;if(notes.value===(row.notes||''))d.close()}));d.oncancel=e=>{if(notes.value!==(row.notes||'')){e.preventDefault();notes.blur()}};d.onclose=()=>d.remove();document.body.append(d);d.showModal()}function draw(){list.replaceChildren();const matches=data.filter(x=>(filter.value==='All statuses'||x.status===filter.value)&&[x.name,x.email,x.phone,x.message].join(' ').toLowerCase().includes(search.value.toLowerCase()));paginate(list,matches,(body,records,offset)=>{const wrap=el('div',null,'kfp-table-wrap');const t=el('table',null,'kfp-request-table');const head=el('thead'),hr=el('tr');for(const h of ['#','Customer / contact','Submitted','Status','Actions'])hr.append(el('th',h));head.append(hr);t.append(head);const tb=el('tbody');records.forEach((row,i)=>{const tr=el('tr');tr.append(el('td',String(offset+i+1)));const customer=el('td');customer.append(el('strong',row.name||'—'),el('small',row.phone||'—'),el('small',row.email||'—'));tr.append(customer,el('td',new Date(row.created_at).toLocaleString()));const status=el('td');const select=el('select');for(const v of new Set([...statuses,row.status])){const o=el('option',v);o.value=v;select.append(o)}select.value=row.status;const feedback=el('small','Changes save automatically');status.append(select,feedback);select.onchange=async()=>{const previous=row.status;select.disabled=true;feedback.textContent='Saving…';busy=true;try{check(await db.from(table('enquiries')).update({status:select.value}).eq('id',row.id).select('id').single());row.status=select.value;feedback.textContent='Saved';if(filter.value!=='All statuses'&&filter.value!==row.status)draw()}catch(e){select.value=previous;feedback.textContent='Not saved: '+e.message}finally{busy=false;select.disabled=false}};tr.append(status);const actions=el('td');actions.append(button('View',()=>details(row)));const digits=String(row.phone||'').replace(/\\D/g,'');if(digits.length>=10&&digits.length<=15){const number=digits.length===10?'91'+digits:digits;actions.append(contactLink('Call','tel:+'+number),contactLink('WhatsApp','https://wa.me/'+number))}if(row.email&&row.email.includes('@'))actions.append(contactLink('Email','mailto:'+encodeURIComponent(row.email).replace(/%40/g,'@')));tr.append(actions);tb.append(tr)});t.append(tb);wrap.append(t);body.append(wrap);if(!records.length)body.append(el('p','No matching requests.'))},10)}search.oninput=draw;filter.onchange=draw;draw()}
async function renderStatusSettings(root){const p=panel(root,'Request status options');const statuses=await requestStatuses();const input=field(p,'One status per line',statuses.join('\n'),'textarea');p.append(el('p','New is required for incoming requests. Existing requests retain their status if an option is removed.'));p.append(button('Save request statuses',async()=>{const values=[...new Set(input.value.split('\n').map(x=>x.trim()).filter(Boolean))];if(!values.includes('New')||values.length>30||values.some(x=>x.length>60))throw Error('Include New; maximum 30 statuses of 60 characters each.');const cfg=(await rows('website_settings')).find(x=>x.id==='main');await write('website_settings',{data:{...cfg.data,requestStatuses:values}},'main')}))}



function contentPreview(n,v,published){
 const dialog=el('dialog');dialog.style.cssText='width:min(94vw,760px);max-height:90vh;overflow:auto;padding:20px;border:1px solid #cbd5e1;border-radius:12px;background:#fff;color:#0b1120;margin:auto';
 const heading=el('h2','Website content preview','text-xl font-bold');dialog.append(heading,el('p',published?'Publication enabled on save':'Draft / hidden on website','text-sm'));
 const frame=el('div');frame.style.cssText='margin:16px auto;max-width:680px;border:1px solid #dce1e8;border-radius:10px;overflow:hidden;background:#f4f7fc';
 const modes=el('div',null,'flex flex-wrap gap-2');modes.append(button('Desktop',()=>frame.style.maxWidth='680px'),button('Mobile',()=>frame.style.maxWidth='340px'));dialog.append(modes,frame);
 if(v.img){try{const u=new URL(v.img,location.href);if(u.protocol==='https:'||/^data:image\/jpeg;base64,/.test(v.img)){const img=el('img');img.src=u.href;img.alt=v.name||v.title||'Content image';img.style.cssText='display:block;width:100%;aspect-ratio:'+(n==='team_members'?'1/1':'3/2')+';object-fit:cover';img.onerror=()=>{img.replaceWith(el('p','Image unavailable','p-4'))};frame.append(img)}}catch{}}
 const body=el('div',null,'p-4 space-y-2');body.append(el('h3',v.name||v.title||v.reviewer||'Untitled','text-xl font-bold'));for(const k of ['role','dept','subName','client','location','category','company','rating','bio','desc','body','reply'])if(v[k])body.append(el('p',k==='rating'?'Rating: '+v[k]+'/5':String(v[k]),'whitespace-pre-wrap break-words'));frame.append(body);
 dialog.append(el('p','Approximate card preview. Unsaved changes are not published.','text-sm'),button('Close preview',()=>dialog.close()));dialog.addEventListener('close',()=>dialog.remove(),{once:true});document.body.append(dialog);dialog.showModal();
}

function imageEditor(parent,input,n){
 const portrait=n==='team_members'||n==='social_icons';let w=portrait?600:1200,h=portrait?600:628;
 const p=panel(parent,'Photo upload');p.dataset.mediaEditor='true';
 p.append(el('p','Recommended: '+w+' × '+h+' px · '+(portrait?'1:1 square':'3:2 landscape')+' · JPEG, PNG or WebP · maximum source 15 MB'));
 const file=el('input');file.type='file';file.accept='image/jpeg,image/png,image/webp';p.append(file);
 const canvas=el('canvas');canvas.width=w;canvas.height=h;canvas.style.cssText='width:100%;max-width:420px;height:auto;border:1px solid #ddd;display:none';p.append(canvas);
 const preview=el('img');preview.alt='Current photo';preview.style.cssText='max-width:200px;max-height:160px;object-fit:contain';if(input.value&&/^https:\/\//i.test(input.value)){preview.src=input.value;p.append(preview)}
 const controls=el('div');controls.hidden=true;p.append(controls);const ratios=el('div',null,'kfp-crop-ratios');const square=el('canvas'),landscape=el('canvas');square.width=300;square.height=300;landscape.width=382;landscape.height=200;for(const [label,c] of [['Square (1:1)',square],['Landscape (1.91:1)',landscape]]){const wrap=el('div');wrap.append(el('strong',label),c);ratios.append(wrap)}controls.append(ratios,button('Use square crop',()=>{w=600;h=600;canvas.width=w;canvas.height=h;draw()}),button('Use landscape crop',()=>{w=1200;h=628;canvas.width=w;canvas.height=h;draw()}));
 const slider=(label,min,max,value,step)=>{const a=field(controls,label,value,'range');a.min=min;a.max=max;a.step=step;return a};
 const zoom=slider('Zoom',1,4,1,.01),x=slider('Horizontal crop',0,100,50,1),y=slider('Vertical crop',0,100,50,1);
 let image=null,dirty=false,loading=false;
 function draw(){if(!image)return;const scale=Math.max(w/image.naturalWidth,h/image.naturalHeight)*Number(zoom.value);const sw=w/scale,sh=h/scale;const sx=(image.naturalWidth-sw)*Number(x.value)/100,sy=(image.naturalHeight-sh)*Number(y.value)/100;const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h);ctx.drawImage(image,sx,sy,sw,sh,0,0,w,h);for(const c of [square,landscape]){const scale=Math.max(c.width/image.naturalWidth,c.height/image.naturalHeight)*Number(zoom.value),cw=c.width/scale,ch=c.height/scale;c.getContext('2d').drawImage(image,(image.naturalWidth-cw)*Number(x.value)/100,(image.naturalHeight-ch)*Number(y.value)/100,cw,ch,0,0,c.width,c.height)}dirty=true}
 for(const a of [zoom,x,y])a.oninput=draw;
 file.onchange=async()=>{const f=file.files[0];if(!f)return;loading=true;try{if(!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>15*1024*1024)throw Error('Choose a JPEG, PNG or WebP under 15 MB');const url=URL.createObjectURL(f);try{const img=new Image();img.src=url;await img.decode();if(img.naturalWidth*img.naturalHeight>50000000)throw Error('Image exceeds 50 megapixels');image=img;zoom.value=1;x.value=y.value=50;canvas.style.display='block';controls.hidden=false;draw()}finally{URL.revokeObjectURL(url)}}catch(e){alert(e.message)}finally{loading=false;file.value=''}};
 controls.append(button('Reset crop',()=>{zoom.value=1;x.value=y.value=50;draw()}),button('Cancel new photo',()=>{image=null;dirty=false;canvas.style.display='none';controls.hidden=true}));
 const upload=async()=>{if(loading)throw Error('Wait for image preview');if(!dirty)return input.value;const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.85));if(!blob||blob.size>2097152)throw Error('Unable to compress photo below 2 MB');const key=n+'/'+crypto.randomUUID()+'.jpg';check(await db.storage.from('kfp-backup-media').upload(key,blob,{contentType:'image/jpeg',upsert:false}));input.value=db.storage.from('kfp-backup-media').getPublicUrl(key).data.publicUrl;dirty=false;return input.value};upload.preview=()=>dirty?canvas.toDataURL('image/jpeg',.85):input.value;return upload;
}


const navIcons={overview:'dashboard',enquiries:'inbox',reviews:'reviews',services:'construction',team:'groups',projects:'folder',audit:'analytics',settings:'settings'};
function glyph(name){return el('span',name,'material-symbols-outlined')}
function goTab(id){history.pushState({},'','index.html?tab='+encodeURIComponent(id));document.body.classList.remove('nav-open');renderView().catch(e=>alert(e.message))}
function metricGrid(root,items){const g=el('div',null,'kfp-metrics');root.append(g);for(const [label,value,icon,target] of items){const p=el('section',null,'kfp-metric');p.append(glyph(icon),el('p',label),el('strong',String(value)));if(target){p.classList.add('kfp-metric-link');p.tabIndex=0;p.setAttribute('role','link');p.setAttribute('aria-label','Open '+label);p.onclick=()=>goTab(target);p.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();goTab(target)}}}g.append(p)}}
function dataTable(root,headers,records){const wrap=el('div',null,'kfp-table-wrap');const t=el('table');const head=el('thead'),tr=el('tr');headers.forEach(x=>tr.append(el('th',x)));head.append(tr);t.append(head);const body=el('tbody');for(const record of records){const row=el('tr');record.forEach(x=>row.append(el('td',String(x??'—'))));body.append(row)}t.append(body);wrap.append(t);root.append(wrap);if(!records.length)root.append(el('p','No records in this period.'))}
async function auditView(root){const [events,consents]=await Promise.all([rows('visitor_events'),rows('cookie_consents')]);const filter=el('select');for(const [v,label] of [['7','Last 7 days'],['30','Last 30 days'],['0','All loaded records']]){const o=el('option',label);o.value=v;filter.append(o)}root.append(filter);const content=el('div',null,'kfp-audit');root.append(content);function draw(){content.replaceChildren();const cutoff=filter.value==='0'?0:Date.now()-Number(filter.value)*86400000;const a=events.filter(x=>Date.parse(x.created_at)>=cutoff),c=consents.filter(x=>Date.parse(x.created_at)>=cutoff),pv=a.filter(x=>x.event==='page_view');metricGrid(content,[['Unique visitors',new Set(a.map(x=>x.visitor_id).filter(Boolean)).size,'person'],['Sessions',new Set(a.map(x=>x.session_id).filter(Boolean)).size,'schedule'],['Page views',pv.length,'visibility'],['Contact clicks',a.filter(x=>x.event==='click'&&['whatsapp','instagram','phone','email'].includes(x.detail?.category)).length,'touch_app']]);const g=el('div',null,'kfp-two');content.append(g);const d=panel(g,'Device breakdown');dataTable(d,['Device','Visitors','Page views'],['desktop','mobile','tablet'].map(k=>[k,new Set(a.filter(x=>x.device===k).map(x=>x.visitor_id).filter(Boolean)).size,pv.filter(x=>x.device===k).length]));const pages=panel(g,'Most viewed pages');const counts={};pv.forEach(x=>counts[x.page]=(counts[x.page]||0)+1);dataTable(pages,['Page','Views'],Object.entries(counts).sort((a,b)=>b[1]-a[1]));const consent=panel(content,'Cookie consent');dataTable(consent,['Choice','Count'],['accepted','rejected'].map(k=>[k,c.filter(x=>x.choice===k).length]));const activity=panel(content,'Recent activity');paginate(activity,a.sort((a,b)=>b.created_at.localeCompare(a.created_at)),(body,records)=>dataTable(body,['Time','Device','Page','Event'],records.map(x=>[new Date(x.created_at).toLocaleString(),x.device,x.page,x.event])),10);const raw=el('details');raw.append(el('summary','Technical event and consent details'));dataTable(raw,['Event','Visitor ID','Session ID','Consent ID'],a.slice(0,50).map(x=>[x.event,x.visitor_id,x.session_id,x.consent_id]));dataTable(raw,['Time','Choice','Consent ID'],c.slice(0,50).map(x=>[new Date(x.created_at).toLocaleString(),x.choice,x.consent_id]));content.append(raw)}filter.onchange=draw;draw();const ga=panel(root,'Google Analytics 4');ga.append(el('p','G-W4ZEQH12V3 · Google reporting authorization required. Above metrics are Supabase records (limited to loaded rows).'),contactLink('Open Google Analytics','https://analytics.google.com/'))}
const socialIcons={whatsapp:'WA',facebook:'f',instagram:'◎',linkedin:'in',twitter:'𝕏',youtube:'▶'};
async function userManagementView(root){const p=panel(root,'Users & Permissions');p.append(el('p','Manage administrative accounts and module access.'));const status=el('p','Checking secure user management service…');p.append(status);async function call(action,data={}){const session=check(await db.auth.getSession()).session;const res=await fetch(URL_BASE+'/functions/v1/kfp-backup-users',{method:'POST',headers:{Authorization:'Bearer '+session.access_token,apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify({action,...data})});const result=await res.json();if(!res.ok)throw Error(result.error||'User management unavailable');return result}try{const result=await call('list');status.textContent='';const list=el('div');p.append(list);function edit(user={}){list.replaceChildren();const form=el('form',null,'kfp-user-form');form.style.cssText='display:grid;gap:16px;min-width:0;max-width:100%';form.addEventListener('submit',e=>e.preventDefault());list.append(form);form.append(el('h3',user.user_id?'Edit user':'Create new user'),el('p','An invitation email lets the user set their own password.'));const email=field(form,'Email',user.email||'','email');email.disabled=!!user.user_id;email.required=true;email.autocomplete='email';const role=el('select',null,'kfp-field');for(const v of ['admin','employee']){const o=el('option',v);o.value=v;role.append(o)}role.value=user.role||'employee';form.append(el('label','Role'),role);const team=el('select',null,'kfp-field');team.append(el('option','Independent account'));team.firstChild.value='';for(const t of result.team||[]){const o=el('option',t.data?.name||t.id);o.value=t.id;team.append(o)}team.value=user.team_id||'';form.append(el('label','Linked team member'),team);const permissions={};const matrix=el('div');matrix.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:12px';form.append(matrix);for(const [key,label] of tabs){const section=el('div');section.append(el('strong',label));permissions[key]={};for(const action of ['view','add','edit','delete']){const c=field(section,action,'','checkbox');c.checked=!!user.permissions?.[key]?.[action];permissions[key][action]=c}section.style.cssText='border:1px solid #d1d5db;border-radius:8px;padding:12px;min-width:0';matrix.append(section)}form.append(button('Select all permissions',()=>{for(const v of Object.values(permissions))for(const c of Object.values(v))c.checked=true}),button('Clear permissions',()=>{for(const v of Object.values(permissions))for(const c of Object.values(v))c.checked=false}),button(user.user_id?'Save changes':'Send invitation',async()=>{if(!form.reportValidity())return;await call(user.user_id?'update':'invite',{user_id:user.user_id,email:email.value,role:role.value,team_id:team.value||null,permissions:Object.fromEntries(Object.entries(permissions).map(([k,v])=>[k,Object.fromEntries(Object.entries(v).map(([a,c])=>[a,c.checked]))]))});alert(user.user_id?'Permissions saved':'Invitation requested');await renderView()}),button('Cancel',()=>renderView()))}p.append(button('Add user',()=>edit()));for(const user of result.users||[]){const card=panel(p,user.email||user.user_id);card.append(el('p',user.role||'employee'));if(user.role!=='super_admin'){card.append(button('Edit permissions',()=>edit(user)),button(user.active===false?'Restore access':'Suspend access',async()=>{await call('status',{user_id:user.user_id,active:user.active===false});await renderView()}),button('Send password reset',async()=>{await call('reset',{user_id:user.user_id});alert('Password reset requested')}))}}}catch(e){status.textContent='User management backend unavailable: '+e.message}}
async function settingsView(root){const nav=el('div',null,'kfp-settings-nav');root.append(nav);const body=el('div');root.append(body);const sections=[['Company','business'],['Social media','share'],['Request statuses','list_alt'],['Backup & security','lock'],['Account','person']];if(currentUser?.email?.toLowerCase()==='ns077751@gmail.com')sections.splice(4,0,['Users & Permissions','shield']);async function open(name){body.replaceChildren();if(name==='Users & Permissions'){if(currentUser?.email?.toLowerCase()!=='ns077751@gmail.com')throw Error('Access denied');await userManagementView(body);return;}nav.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.name===name));if(name==='Account'){const p=panel(body,'Account');p.append(el('p',currentUser?.email||''),button('Sign out',()=>toggleAuth(false)));return}if(name==='Request statuses'){await renderStatusSettings(body);return}if(name==='Social media'){const p=panel(body,'Social media channels');p.append(el('p','Choose a platform to configure its link and visibility.'));const grid=el('div',null,'kfp-social-grid');p.append(grid);const records=await rows('social_links');const editor=el('div');p.append(editor);for(const row of records){const b=button('',async()=>{editor.replaceChildren();const box=panel(editor,row.label);const url=field(box,'Profile or contact URL',row.url,'url');const msg=field(box,'Predefined message (WhatsApp only)',row.message||'','textarea');msg.disabled=row.id!=='whatsapp';const active=field(box,'Show on public website','','checkbox');active.checked=row.published;const cfg=(await rows('website_settings')).find(x=>x.id==='main');const icon=field(box,'Custom icon URL',cfg?.data?.socialIcons?.[row.id]||'');const upload=imageEditor(box,icon,'social_icons');box.append(button('Use default icon',()=>{icon.value=''}));box.append(button('Save channel',async()=>{if(url.value&&!/^https:\/\//i.test(url.value))throw Error('Use HTTPS');if(active.checked&&!url.value)throw Error('Enter a URL before publishing');await upload();if(icon.value&&!/^https:\/\//i.test(icon.value))throw Error('Icon must use HTTPS');const latest=(await rows('website_settings')).find(x=>x.id==='main');check(await db.from(table('website_settings')).update({data:{...latest.data,socialIcons:{...latest.data.socialIcons,[row.id]:icon.value}}}).eq('id','main').select('id').single());return write('social_links',{url:url.value.trim(),message:msg.value,published:active.checked},row.id)}))});b.className='kfp-social-choice';b.append(el('strong',socialIcons[row.id]||'↗'),el('span',row.label),el('small',row.published?'Published':'Hidden'));grid.append(b)}return}if(name==='Company'){const cfg=(await rows('website_settings')).find(x=>x.id==='main');const p=panel(body,'Company information');const inputs={};for(const [k,label] of [['phone','Phone'],['email','Email'],['address','Address'],['mapUrl','Google Maps embed URL']])inputs[k]=field(p,label,cfg?.data?.[k]);inputs.logoUrl=field(p,'Company logo URL',cfg?.data?.logoUrl||'','url');const logoUpload=imageEditor(p,inputs.logoUrl,'company_logo');const map=field(p,'Show Google Maps','','checkbox');map.checked=cfg?.data?.mapPublished!==false;p.append(button('Save company settings',async()=>{await logoUpload();return write('website_settings',{data:{...cfg.data,...Object.fromEntries(Object.entries(inputs).map(([k,v])=>[k,v.value])),dockVisible:false,mapPublished:map.checked}},'main')}));return}const p=panel(body,'Google Sheets backup');const old=(await rows('backup_settings'))[0];const link=field(p,'Spreadsheet URL',old?.spreadsheet_url,'url');link.readOnly=true;p.append(el('p','Password verification required to change the destination. Automatic synchronization requires Google authorization.'));p.append(button('Edit destination',()=>{link.readOnly=false;const pw=field(p,'Confirm your administrator password','','password');pw.autocomplete='current-password';p.append(button('Verify and save',async()=>{try{const session=check(await db.auth.getSession()).session;const response=await fetch(URL_BASE+'/functions/v1/kfp-backup-sheet-destination',{method:'POST',headers:{Authorization:'Bearer '+session.access_token,apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify({password:pw.value,url:link.value.trim()})});const result=await response.json();if(!response.ok)throw Error(result.error||'Verification failed');alert('Destination saved. Google authorization required.');await renderView()}finally{pw.value=''}}))}));}
for(const [name,icon] of sections){const b=button('',()=>open(name));b.dataset.name=name;b.append(glyph(icon),el('span',name));nav.append(b)}await open('Company')}

let renderGeneration=0,refreshTimer;const viewTables={overview:['enquiries','reviews','services','team_members','projects'],enquiries:['enquiries','website_settings'],reviews:['reviews'],services:['services'],team:['team_members'],projects:['projects'],audit:['visitor_events','cookie_consents','admin_audit_log'],settings:['social_links','website_settings','backup_settings']};function activeTab(){return new URLSearchParams(location.search).get('tab')||document.body.dataset.tab||'overview'} async function renderView(){if(!currentUser)return;const generation=++renderGeneration;const host=$('view-container');const root=el('div');root.className='kfp-view-stage';try{if(!canView(activeTab())){root.append(el('p','You do not have access to this module.'));host.replaceChildren(root);return;}await buildView(root);if(generation!==renderGeneration||!currentUser)return;host.replaceChildren(root);host.dataset.tab=activeTab()}catch(e){if(generation===renderGeneration){host.replaceChildren(el('p','Unable to load this tab: '+e.message));console.error('Admin render failed',e)}}} async function reviewView(root){const data=await rows('reviews');data.sort((a,b)=>String(b.created_at).localeCompare(String(a.created_at)));metricGrid(root,[['Total reviews',data.length,'reviews'],['Published',data.filter(x=>x.approved).length,'visibility'],['Awaiting reply',data.filter(x=>!x.reply).length,'reply'],['Average rating',data.length?(data.reduce((a,x)=>a+Number(x.rating||0),0)/data.length).toFixed(1):'—','star']]);const bar=el('div',null,'kfp-toolbar'),search=el('input'),filter=el('select');search.placeholder='Search reviews';for(const v of ['All reviews','Published','Hidden','Awaiting reply','Google','Website']){const o=el('option',v);o.value=v;filter.append(o)}bar.append(search,filter);root.append(bar);const info=el('p','Google reviews: automatic import requires authorized Google Business Profile access. Website replies are not posted to Google.');root.append(info);const list=el('div');root.append(list);function edit(row){const d=el('dialog',null,'kfp-request-dialog');d.append(el('h2',row?'Manage review':'Add website review'));const google=row?.source==='google';const name=field(d,'Reviewer',row?.reviewer),company=field(d,'Company',row?.company),rating=field(d,'Rating (1–5)',row?.rating||5,'number'),body=field(d,'Review',row?.body,'textarea'),reply=field(d,'Website reply',row?.reply,'textarea'),approved=field(d,'Publish on website','','checkbox');rating.min=1;rating.max=5;approved.checked=!!row?.approved;for(const f of [name,company,rating,body])f.readOnly=google;d.append(button('Save changes',async()=>{if(!google&&(!name.value.trim()||!body.value.trim()||!Number.isInteger(Number(rating.value))||Number(rating.value)<1||Number(rating.value)>5))throw Error('Enter reviewer, review and rating from 1 to 5');await write('reviews',google?{reply:reply.value,approved:approved.checked}:{reviewer:name.value,company:company.value,rating:Number(rating.value),body:body.value,reply:reply.value,approved:approved.checked},row?.id);d.close()}),button('Cancel',()=>d.close()));d.onclose=()=>d.remove();document.body.append(d);d.showModal()}bar.append(button('Add review',()=>edit(null)));function draw(){list.replaceChildren();const matches=data.filter(x=>[x.reviewer,x.company,x.body,x.reply].join(' ').toLowerCase().includes(search.value.toLowerCase())&&({'All reviews':true,Published:x.approved,Hidden:!x.approved,'Awaiting reply':!x.reply,Google:x.source==='google',Website:x.source!=='google'}[filter.value]));paginate(list,matches,(host,records)=>{const grid=el('div',null,'kfp-review-grid');host.append(grid);for(const row of records){const p=el('article',null,'kfp-review-card');const top=el('div',null,'kfp-review-top');const identity=el('div',null,'kfp-review-identity');identity.append(glyph('person'),el('strong',row.reviewer||'Anonymous'),el('small','Source: '+(row.source==='google'?'Google':'Website')));const publication=el('small',row.approved?'Published':'Hidden',row.approved?'kfp-review-published':'');top.append(identity,publication);p.append(top,el('p','★'.repeat(Math.max(0,Math.min(5,Number(row.rating)||0)))+' · '+row.rating+'/5','kfp-review-stars'),el('small',new Date(row.created_at).toLocaleDateString()),el('p',row.body||'','whitespace-pre-wrap'));if(row.reply){const reply=el('div',null,'kfp-review-reply');reply.append(el('strong','Website reply'),el('p',row.reply));p.append(reply)}const actions=el('div',null,'kfp-review-actions');actions.append(button('Edit / Reply',()=>edit(row)),button(row.approved?'Hide':'Publish',()=>write('reviews',{approved:!row.approved},row.id)));if(row.source!=='google')actions.append(button('Delete',async()=>{if(confirm('Delete this review?')){check(await db.from(table('reviews')).delete().eq('id',row.id));await renderView()}}));p.append(actions);grid.append(p)}if(!records.length)host.append(el('p','No matching reviews.'))},10)}search.oninput=draw;filter.onchange=draw;draw()}
async function buildView(root){const tab=new URLSearchParams(location.search).get('tab')||document.body.dataset.tab||'overview';root.replaceChildren();$('page-title').textContent=tabs.find(t=>t[0]===tab)?.[1]||'Overview';$('page-subtitle').textContent='Backup website · Supabase';root.dataset.tab=tab;document.querySelectorAll('#sidebar-nav button').forEach(b=>{b.classList.toggle('active',b.dataset.tab===tab);if(b.dataset.tab===tab)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});if(tab==='audit'){await auditView(root);const logs=panel(root,'Record change history');const data=check(await db.from(table('admin_audit_log')).select('*').order('id',{ascending:false}).limit(100));dataTable(logs,['Time','Module','Action','Record ID','Actor ID'],data.map(x=>[new Date(x.created_at).toLocaleString(),x.table_name.replace('kfp_backup_',''),x.operation,x.record_id,x.actor||'Public / server']));return}if(tab==='overview'){const names=[['enquiries','Requests','inbox','enquiries'],['reviews','Reviews','reviews','reviews'],['services','Services','construction','services'],['team_members','Team members','groups','team'],['projects','Projects','folder','projects']];const data=await Promise.all(names.map(x=>rows(x[0])));metricGrid(root,names.map((x,i)=>[x[1],data[i].length,x[2],x[3]]));const recent=el('div',null,'kfp-two');root.append(recent);for(const [title,records,target] of [['Recent requests',data[0],'enquiries'],['Recent reviews',data[1],'reviews']]){const p=panel(recent,title);const sorted=[...records].sort((a,b)=>String(b.created_at||'').localeCompare(String(a.created_at||''))).slice(0,5);for(const row of sorted){const item=el('article',null,'kfp-recent-item');item.append(el('strong',row.name||row.reviewer||'Anonymous'),el('small',row.created_at?new Date(row.created_at).toLocaleString():'—'),el('p',target==='reviews'?(String(row.rating||'—')+'/5 · '+(row.body||'')):(row.status||'New')+' · '+(row.message||'')));p.append(item)}if(!sorted.length)p.append(el('p','No records yet.'));p.append(button('View all',()=>goTab(target)))}return}if(tab==='enquiries'){await renderRequests(root);return}if(tab==='reviews'){await reviewView(root);return}if(tab==='settings'){await settingsView(root);return}
const n=tab==='team'?'team_members':tab; if(!['enquiries','reviews','services','team_members','projects'].includes(n))return;
const data=await rows(n);const keys=n==='reviews'?['reviewer','company','rating','body','reply']:n==='enquiries'?['name','email','phone','message','status','notes']:n==='team_members'?['name','role','dept','bio','img']:n==='projects'?['title','client','location','category','desc','img']:['name','subName','desc','img'];
function editor(row){root.querySelector('[data-editing]')?.remove();const p=panel(root,row?'Edit record':'Add record');p.dataset.editing='true';root.prepend(p);p.append(button('Cancel',()=>p.remove()));p.scrollIntoView({block:'start'});const vals=row?.data||row||{};const fields=Object.fromEntries(keys.map(k=>[k,field(p,k,vals[k],['body','message','notes','bio','desc'].includes(k)?'textarea':'text')]));const upload=fields.img?imageEditor(p,fields.img,n):null;const flag=n==='reviews'?'approved':n==='enquiries'?null:'published';const active=flag?field(p,flag,'','checkbox'):null;if(active)active.checked=!!row?.[flag];p.append(button('Save',async()=>{if(upload)await upload();const v=Object.fromEntries(keys.map(k=>[k,fields[k].value]));if(n==='reviews')v.rating=Number(v.rating);return write(n,n==='reviews'||n==='enquiries'?{...v,...(flag?{[flag]:active.checked}:{})}:{data:v,published:active.checked},row?.id)}));}
if(n!=='enquiries')root.append(button('Add record',()=>editor(null)));const grid=el('div',null,'kfp-content-grid');root.append(grid);for(const row of data){const v=row.data||row;const p=el('article',null,'kfp-content-card');grid.append(p);if(v.img){const img=el('img');try{const u=new URL(v.img,location.href);if(u.protocol==='https:'){img.src=u.href;img.alt=v.name||v.title||'Content image';img.loading='lazy';img.className='kfp-card-image '+(n==='team_members'?'portrait':'');img.onerror=()=>{img.replaceWith(el('div','Image unavailable','kfp-image-empty'))};p.append(img)}}catch{}}const body=el('div',null,'kfp-card-body');p.append(body);body.append(el('small',(row.published||row.approved)?'Published':'Hidden'),el('h3',v.name||v.title||v.reviewer||'Untitled'));for(const k of ['role','dept','subName','client','location','category','company','rating','bio','desc','body','reply'])if(v[k])body.append(el('p',k==='rating'?'Rating: '+v[k]+'/5':String(v[k])));body.append(button('Edit',()=>editor(row)),button('Delete',async()=>{if(confirm('Delete this record?')){check(await db.from(table(n)).delete().eq('id',row.id));await renderView()}}))}
}
(async()=>{showAuth(false);const form=document.querySelector('#login-view form');form.classList.add('kfp-login-form');form.replaceChildren();const brand=el('img');brand.src='../assets/logo.png';brand.alt='Karma Fire Protection LLP';brand.className='kfp-login-brand';form.append(brand,el('h2','Welcome back','kfp-login-title'),el('p','Sign in to manage your website.','kfp-login-subtitle'));const email=field(form,'Email address','','email');email.id='kfp-email';email.required=true;email.autocomplete='username';email.placeholder='Enter your email';const pw=field(form,'Password','','password');pw.id='kfp-password';pw.required=true;pw.autocomplete='current-password';pw.placeholder='Enter your password';const toggle=el('button','Show','kfp-password-toggle');toggle.type='button';toggle.setAttribute('aria-controls',pw.id);toggle.setAttribute('aria-pressed','false');pw.parentElement.classList.add('kfp-password-field');pw.parentElement.append(toggle);toggle.onclick=()=>{const visible=pw.type==='password';pw.type=visible?'text':'password';toggle.textContent=visible?'Hide':'Show';toggle.setAttribute('aria-pressed',String(visible))};const rememberLabel=el('label',null,'kfp-remember-row');const remember=el('input');remember.type='checkbox';remember.id='kfp-remember';remember.checked=localStorage.getItem('kfp-admin-remember')!=='no';rememberLabel.append(remember,el('span','Keep me signed in on this device'));form.append(rememberLabel);const submit=el('button','Sign in','kfp-login-submit');submit.type='submit';submit.disabled=true;const status=el('p','','kfp-login-status');status.setAttribute('role','status');status.setAttribute('aria-live','polite');form.append(submit,status,el('p','Authorized administrators only','kfp-login-footer'));form.addEventListener('submit',async e=>{e.preventDefault();e.stopImmediatePropagation();if(submit.disabled)return;submit.disabled=true;submit.textContent='Signing in…';status.textContent='';try{localStorage.setItem('kfp-admin-remember',remember.checked?'yes':'no');check(await db.auth.signInWithPassword({email:email.value.trim(),password:pw.value}));await authorize();pw.value=''}catch(err){status.textContent=err.message||'Unable to sign in. Try again.'}finally{submit.disabled=false;submit.textContent='Sign in'}},true);$('app-shell').classList.add('hidden');const banner=document.querySelector('.preview-banner');if(banner)banner.hidden=true;$('sidebar-nav').replaceChildren(...tabs.map(([id,label])=>{const b=button('',()=>goTab(id));b.dataset.tab=id;b.append(glyph(navIcons[id]),el('span',label));return b}));const sdk=await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm');db=sdk.createClient(URL_BASE,KEY,{auth:{storageKey:'kfp-backup-admin',persistSession:true,autoRefreshToken:true,storage:{getItem(k){return sessionStorage.getItem(k)||localStorage.getItem(k)},setItem(k,v){if(localStorage.getItem('kfp-admin-remember')==='no'){localStorage.removeItem(k);sessionStorage.setItem(k,v)}else{sessionStorage.removeItem(k);localStorage.setItem(k,v)}},removeItem(k){sessionStorage.removeItem(k);localStorage.removeItem(k)}}}});const recovery=()=>{showAuth(false);form.replaceChildren(el('h2','Set your password'));const p=field(form,'New password','','password');p.minLength=12;p.autocomplete='new-password';const confirm=field(form,'Confirm password','','password');form.append(button('Save password',async()=>{if(p.value.length<12||p.value!==confirm.value)throw Error('Use matching passwords of at least 12 characters');check(await db.auth.updateUser({password:p.value}));await db.auth.signOut();location.replace(location.pathname)}))};const reset=button('Forgot password?',async()=>{if(!email.value.trim())throw Error('Enter your email address first');check(await db.auth.resetPasswordForEmail(email.value.trim(),{redirectTo:location.origin+location.pathname}));status.textContent='If your account is eligible, a recovery email will be sent.'});form.append(reset);const recoveryLink=/type=(recovery|invite)/.test(location.hash);db.auth.onAuthStateChange(event=>{if(event==='PASSWORD_RECOVERY')recovery()});status.textContent='Restoring session…';try{const session=check(await db.auth.getSession()).session;if(session&&recoveryLink)recovery();else if(session)await authorize();status.textContent=''}catch(e){status.textContent='Session could not be restored: '+e.message;showAuth(false)}finally{submit.disabled=false}window.addEventListener('popstate',()=>{if(currentUser)renderView().catch(console.error)});db.auth.onAuthStateChange((event)=>{if(event==='SIGNED_OUT'){currentUser=null;showAuth(false);if(channel){db.removeChannel(channel);channel=null}}});document.querySelectorAll('.mobile-bottom a').forEach(a=>{a.addEventListener('click',e=>{e.preventDefault();const id=a.getAttribute('href').replace('.html','');history.pushState({},'','index.html?tab='+encodeURIComponent(id));renderView().catch(console.error)})})})().catch(e=>{showAuth(false);const form=document.querySelector('#login-view form');if(form){const msg=el('p','Unable to initialize admin: '+e.message+'. Reload to retry.','text-red-700');msg.setAttribute('role','alert');form.append(msg)}});


/* Responsive CMS presentation layer. Retains existing Supabase CRUD and auth paths. */
const __kfpOriginalBuildView=buildView;
const __kfpCmsDefinitions={
  services:{title:'Services',singular:'Service',table:'services',fields:[['name','Service title'],['subName','Subtitle'],['desc','Description'],['img','Cover image URL']],search:['name','subName','desc'],meta:[['subName','Subtitle'],['desc','Description']],icon:'construction'},
  team:{title:'Team',singular:'Team Member',table:'team_members',fields:[['name','Full name'],['role','Designation'],['dept','Department'],['bio','Biography'],['img','Profile photograph URL']],search:['name','role','dept','bio'],meta:[['role','Designation'],['dept','Department'],['bio','Biography']],icon:'groups'},
  projects:{title:'Projects',singular:'Project',table:'projects',fields:[['title','Project title'],['client','Client'],['location','Location'],['category','Category'],['desc','Description'],['img','Cover image URL']],search:['title','client','location','category','desc'],meta:[['client','Client'],['location','Location'],['category','Category'],['desc','Description']],icon:'folder'}
};
function __kfpStatus(published){return el('span',published?'Published':'Unpublished','kfp-status '+(published?'is-published':'is-hidden'))}
function __kfpIcon(name){const i=glyph(name);i.setAttribute('aria-hidden','true');return i}
function __kfpAction(label,icon,action,cls=''){
  const b=button('',action);b.className='kfp-action '+cls;b.append(__kfpIcon(icon),el('span',label));b.setAttribute('aria-label',label);return b;
}
function __kfpFieldValue(obj,key){return String(obj?.[key]??'')}
function __kfpCmsEditor(config,row){
  const vals=row?.data||row||{},isNew=!row;
  const d=el('dialog',null,'kfp-editor-dialog');
  const header=el('header',null,'kfp-editor-header');
  header.append(el('div',null,'kfp-editor-heading'),__kfpAction('Close','close',()=>d.close(),'is-neutral'));
  header.firstChild.append(el('small','WEBSITE CONTENT'),el('h2',(isNew?'Add ':'Edit ')+config.singular));
  d.append(header);
  const form=el('form',null,'kfp-editor-form');form.method='dialog';d.append(form);
  const fields={};
  const info=el('section',null,'kfp-editor-section');info.append(el('h3','01 — '+config.singular+' information'));
  for(const [key,label] of config.fields){
    const control=field(info,label,__kfpFieldValue(vals,key),['bio','desc'].includes(key)?'textarea':'text');
    fields[key]=control;
    control.setAttribute('autocomplete','off');
    if(key==='img')control.placeholder='Existing HTTPS image URL or upload below';
  }
  form.append(info);
  const image=fields.img?imageEditor(form,fields.img,config.table):null;
  const publish=el('section',null,'kfp-editor-section');publish.append(el('h3','02 — Publication settings'));
  const active=field(publish,'Display on public website','','checkbox');active.checked=!!row?.published;
  publish.append(el('p','Publication uses the existing website visibility field.','kfp-helper'));form.append(publish);
  const footer=el('footer',null,'kfp-editor-footer');
  footer.append(__kfpAction('Cancel','close',()=>d.close(),'is-neutral'));
  footer.append(__kfpAction('Preview','visibility',()=>{const v=Object.fromEntries(Object.keys(fields).map(k=>[k,fields[k].value]));if(image?.preview)v.img=image.preview();contentPreview(config.table,v,active.checked)},'is-neutral'));
  footer.append(__kfpAction('Save '+config.singular,'save',async()=>{
    if(!fields[config.fields[0][0]].value.trim())throw Error(config.singular+' title/name is required');
    if(image)await image();
    const data={...vals,...Object.fromEntries(Object.keys(fields).map(k=>[k,fields[k].value]))};
    await write(config.table,{data,published:active.checked},row?.id);
    d.close();
  },'is-primary'));form.append(footer);
  d.addEventListener('close',()=>d.remove(),{once:true});
  document.body.append(d);d.showModal();
}
async function __kfpCmsView(root,tab){
  const cfg=__kfpCmsDefinitions[tab],data=await rows(cfg.table);
  const content=root;content.dataset.tab=tab;
  $('page-title').textContent=cfg.title;
  $('page-subtitle').textContent='Manage '+cfg.title.toLowerCase()+' and their public website visibility.';
  document.querySelectorAll('#sidebar-nav button').forEach(b=>{
    b.classList.toggle('active',b.dataset.tab===tab);
    if(b.dataset.tab===tab)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
  });
  const intro=el('div',null,'kfp-cms-intro');
  intro.append(el('div',null,'kfp-cms-crumb'),el('p','Manage your website '+cfg.title.toLowerCase()+', images and publication status.'));
  intro.firstChild.append(__kfpIcon(cfg.icon),el('span',cfg.title+' management'));
  root.append(intro);
  metricGrid(root,[['Total '+cfg.title,data.length,cfg.icon],['Published',data.filter(x=>x.published).length,'visibility'],['Unpublished',data.filter(x=>!x.published).length,'visibility_off']]);
  const toolbar=el('div',null,'kfp-cms-toolbar');
  const search=el('input');search.type='search';search.placeholder='Search '+cfg.title.toLowerCase()+'…';search.setAttribute('aria-label','Search '+cfg.title);
  const filter=el('select');filter.setAttribute('aria-label','Publication filter');
  for(const [value,label] of [['all','All statuses'],['published','Published'],['unpublished','Unpublished']]){const o=el('option',label);o.value=value;filter.append(o)}
  const sort=el('select');sort.setAttribute('aria-label','Sort records');
  for(const [value,label] of [['new','Newest first'],['old','Oldest first'],['az','Name A–Z'],['za','Name Z–A']]){const o=el('option',label);o.value=value;sort.append(o)}
  const display=el('div',null,'kfp-view-toggle');
  const gridBtn=__kfpAction('Grid','grid_view',()=>{mode='grid';redraw()},'is-neutral');
  const listBtn=__kfpAction('List','view_list',()=>{mode='list';redraw()},'is-neutral');
  display.append(gridBtn,listBtn);
  const add=__kfpAction('Add '+cfg.singular,'add',()=>__kfpCmsEditor(cfg,null),'is-primary');
  toolbar.append(search,filter,sort,display,add);root.append(toolbar);
  const host=el('div',null,'kfp-cms-results');root.append(host);
  let mode='grid';
  function redraw(){
    const q=search.value.trim().toLowerCase();
    const result=data.filter(r=>{
      const v=r.data||r;
      return (filter.value==='all'||(filter.value==='published'===!!r.published))&&cfg.search.some(k=>__kfpFieldValue(v,k).toLowerCase().includes(q));
    }).sort((a,b)=>{
      const name=x=>__kfpFieldValue(x.data||x,cfg.fields[0][0]);
      if(sort.value==='az'||sort.value==='za')return name(a).localeCompare(name(b))*(sort.value==='az'?1:-1);
      const d=String(a.created_at||a.updated_at||'').localeCompare(String(b.created_at||b.updated_at||''));
      return (sort.value==='new'?-1:1)*d;
    });
    gridBtn.setAttribute('aria-pressed',String(mode==='grid'));listBtn.setAttribute('aria-pressed',String(mode==='list'));
    host.replaceChildren();
    if(!result.length){const empty=el('div',null,'kfp-cms-empty');empty.append(__kfpIcon('search_off'),el('h3','No matching '+cfg.title.toLowerCase()),el('p','Try another search or publication filter.'),__kfpAction('Clear filters','restart_alt',()=>{search.value='';filter.value='all';redraw()},'is-neutral'));host.append(empty);return}
    paginate(host,result,(place,items)=>{
      const cards=el('div',null,'kfp-modern-cards '+(mode==='list'?'is-list':'is-grid'));place.append(cards);
      for(const row of items){
        const v=row.data||row,card=el('article',null,'kfp-modern-card');
        const picture=el('div',null,'kfp-modern-media');
        if(v.img){try{const url=new URL(v.img,location.href);if(url.protocol==='https:'||/^data:image\/jpeg;base64,/.test(v.img)){const img=el('img');img.src=url.href;img.alt=__kfpFieldValue(v,cfg.fields[0][0])+' image';img.loading='lazy';img.decoding='async';img.onerror=()=>img.replaceWith(el('span','Image unavailable','kfp-image-placeholder'));picture.append(img)}}catch{}}
        if(!picture.childNodes.length)picture.append(__kfpIcon('image_not_supported'));
        if(tab==='team')picture.classList.add('is-person');
        const body=el('div',null,'kfp-modern-body');
        const heading=el('div',null,'kfp-modern-heading');
        heading.append(el('h3',__kfpFieldValue(v,cfg.fields[0][0])||'Untitled'),__kfpStatus(!!row.published));body.append(heading);
        const meta=el('div',null,'kfp-modern-meta');
        for(const [k,label] of cfg.meta){if(!v[k])continue;const item=el('p');item.append(el('strong',label+': '),el('span',String(v[k])));meta.append(item)}
        body.append(meta);
        if(row.updated_at||row.created_at){const date=new Date(row.updated_at||row.created_at);if(!Number.isNaN(date.getTime()))body.append(el('small','Updated '+date.toLocaleDateString(),'kfp-updated'))}
        const actions=el('div',null,'kfp-modern-actions');
        actions.append(__kfpAction('Edit','edit',()=>__kfpCmsEditor(cfg,row),'is-neutral'));
        actions.append(__kfpAction('Preview','visibility',()=>contentPreview(cfg.table,v,row.published),'is-neutral'));
        actions.append(__kfpAction('Delete','delete',async()=>{
          if(!confirm('Permanently delete '+(__kfpFieldValue(v,cfg.fields[0][0])||'this record')+'? This cannot be undone.'))return;
          check(await db.from(table(cfg.table)).delete().eq('id',row.id));
          await renderView();
        },'is-danger'));
        body.append(actions);card.append(picture,body);cards.append(card);
      }
    },10);
  }
  search.addEventListener('input',redraw);filter.addEventListener('change',redraw);sort.addEventListener('change',redraw);redraw();
}
buildView=async function(root){
  const tab=activeTab();
  if(__kfpCmsDefinitions[tab]){root.replaceChildren();await __kfpCmsView(root,tab);return}
  await __kfpOriginalBuildView(root);
  if(tab==='enquiries'){
    const report=root.querySelector('.kfp-request-table');
    if(report)report.setAttribute('aria-label','Customer enquiries');
  }
};


/* Responsive requests view: desktop table and mobile cards from one enquiry dataset. */
async function __kfpResponsiveRequests(root){
  const [data,statuses]=await Promise.all([rows('enquiries'),requestStatuses()]);
  data.sort((a,b)=>String(b.created_at||'').localeCompare(String(a.created_at||'')));
  metricGrid(root,[['Total enquiries',data.length,'inbox'],['New',data.filter(x=>String(x.status).toLowerCase()==='new').length,'schedule'],['Viewed',data.filter(x=>String(x.status).toLowerCase()==='viewed').length,'visibility'],['Closed',data.filter(x=>String(x.status).toLowerCase()==='closed').length,'task_alt']]);
  const bar=el('div',null,'kfp-toolbar kfp-requests-filters');
  const search=el('input');search.type='search';search.placeholder='Search by customer, email or phone';search.setAttribute('aria-label','Search enquiries');
  const statusFilter=el('select');statusFilter.setAttribute('aria-label','Filter enquiry status');
  for(const name of ['All statuses',...new Set([...statuses,...data.map(x=>x.status).filter(Boolean)])]){const o=el('option',name);o.value=name;statusFilter.append(o)}
  const date=el('input');date.type='date';date.setAttribute('aria-label','Filter submitted date');date.title='Submitted date';
  const clear=__kfpAction('Clear','filter_alt_off',()=>{search.value='';statusFilter.value='All statuses';date.value='';draw()},'is-neutral');
  bar.append(search,statusFilter,date,clear);root.append(bar);
  const body=panel(root,'Enquiry report');body.classList.add('kfp-enquiries-panel');
  const host=el('div');body.append(host);
  function showDetails(row){
    const d=el('dialog',null,'kfp-request-dialog kfp-enquiry-detail');
    d.append(el('h2','Enquiry details'));
    for(const [label,value] of [['Customer',row.name],['Phone',row.phone],['Email',row.email],['Submitted',row.created_at?new Date(row.created_at).toLocaleString():'—'],['Message',row.message]]){
      d.append(el('strong',label),el('p',String(value||'—'),'whitespace-pre-wrap break-words'));
    }
    const notes=field(d,'Internal notes',row.notes,'textarea');
    const feedback=el('small','Notes save on change.');
    let pending=Promise.resolve();
    notes.addEventListener('change',()=>{
      const value=notes.value;
      pending=pending.then(async()=>{
        feedback.textContent='Saving…';
        try{check(await db.from(table('enquiries')).update({notes:value}).eq('id',row.id).select('id').single());row.notes=value;feedback.textContent='Saved'}
        catch(e){feedback.textContent='Save failed: '+e.message}
      });
    });
    d.append(feedback,__kfpAction('Close','close',async()=>{notes.blur();await pending;if(notes.value===String(row.notes||''))d.close()},'is-neutral'));
    d.addEventListener('cancel',e=>{if(notes.value!==String(row.notes||'')){e.preventDefault();notes.blur()}});
    d.addEventListener('close',()=>d.remove(),{once:true});document.body.append(d);d.showModal();
  }
  function actionsFor(row){
    const box=el('div',null,'kfp-enquiry-actions');
    box.append(__kfpAction('View','visibility',()=>showDetails(row),'is-neutral'));
    const digits=String(row.phone||'').replace(/\D/g,'');
    if(digits.length>=10&&digits.length<=15){
      const phone=digits.length===10?'91'+digits:digits;
      box.append(contactLink('Call','tel:+'+phone),contactLink('WhatsApp','https://wa.me/'+phone));
    }
    if(row.email&&String(row.email).includes('@'))box.append(contactLink('Email','mailto:'+encodeURIComponent(row.email).replace(/%40/g,'@')));
    return box;
  }
  function statusFor(row){
    const wrap=el('div',null,'kfp-enquiry-status');const select=el('select');select.setAttribute('aria-label','Status for '+(row.name||'enquiry'));
    for(const name of new Set([...statuses,row.status].filter(Boolean))){const o=el('option',name);o.value=name;select.append(o)}
    select.value=row.status;
    const note=el('small','Auto-save enabled');
    select.addEventListener('change',async()=>{
      const next=select.value,previous=row.status;select.disabled=true;note.textContent='Saving…';
      try{
        check(await db.from(table('enquiries')).update({status:next}).eq('id',row.id).select('id').single());
        row.status=next;note.textContent='Saved';
        if(statusFilter.value!=='All statuses'&&statusFilter.value!==next)draw();
      }catch(e){select.value=previous;note.textContent='Not saved: '+e.message}
      finally{select.disabled=false}
    });
    wrap.append(select,note);return wrap;
  }
  function draw(){
    const q=search.value.trim().toLowerCase(),day=date.value;
    const matches=data.filter(r=>(statusFilter.value==='All statuses'||r.status===statusFilter.value)&&(!day||String(r.created_at||'').slice(0,10)===day)&&[r.name,r.email,r.phone,r.message].join(' ').toLowerCase().includes(q));
    host.replaceChildren();
    paginate(host,matches,(place,items,offset)=>{
      if(!items.length){place.append(el('p','No matching enquiries.','kfp-empty-copy'));return}
      const tableWrap=el('div',null,'kfp-table-wrap kfp-enquiries-desktop');
      const tableEl=el('table');tableEl.setAttribute('aria-label','Customer enquiries');
      const head=el('thead'),headRow=el('tr');
      for(const name of ['#','Customer / contact','Submitted','Status','Actions'])headRow.append(el('th',name));
      head.append(headRow);tableEl.append(head);
      const tbody=el('tbody');
      const mobile=el('div',null,'kfp-enquiries-mobile');
      for(const [i,row] of items.entries()){
        const name=row.name||'Unnamed customer',submitted=row.created_at?new Date(row.created_at).toLocaleString():'—';
        const tr=el('tr'),identity=el('td');
        identity.append(el('strong',name),el('small',row.phone||'—'),el('small',row.email||'—'));
        tr.append(el('td',String(offset+i+1)),identity,el('td',submitted));
        const statusCell=el('td');statusCell.append(statusFor(row));tr.append(statusCell);
        const actionCell=el('td');actionCell.append(actionsFor(row));tr.append(actionCell);tbody.append(tr);
        const card=el('article',null,'kfp-enquiry-card');
        const title=el('div',null,'kfp-enquiry-card-header');
        title.append(el('strong',name),el('small',submitted));card.append(title);
        const info=el('div',null,'kfp-enquiry-contact');
        info.append(el('p',row.phone||'—'),el('p',row.email||'—'));card.append(info,statusFor(row),actionsFor(row));mobile.append(card);
      }
      tableEl.append(tbody);tableWrap.append(tableEl);place.append(tableWrap,mobile);
    },10);
  }
  search.addEventListener('input',draw);statusFilter.addEventListener('change',draw);date.addEventListener('change',draw);draw();
}
renderRequests=__kfpResponsiveRequests;

async function refreshAdminBrand(){try{const cfg=(await rows('website_settings')).find(x=>x.id==='main');const url=cfg?.data?.logoUrl;document.querySelectorAll('.kfp-mobile-brand').forEach(img=>{img.src=typeof url==='string'&&/^https:\/\//i.test(url)?url:'../assets/logo.png'})}catch(e){console.warn('Brand refresh failed',e)}}
setInterval(()=>{if(currentUser&&!document.hidden){refreshAdminBrand();if(activeTab()!=='settings'&&!busy&&!document.querySelector('dialog[open],[data-editing]')&&!document.activeElement?.matches('input,textarea,select'))renderView()}},30000);
