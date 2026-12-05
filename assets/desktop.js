
    let cookieDecided = false;
    try { cookieDecided = Boolean(localStorage.getItem('karma_cookie_consent')); } catch (_) {}

    const PUBLIC_PROJECTS = [
      { title: 'Bhiwandi Hydrant Ring Main', client: 'Apex Logistics Hub', location: 'Bhiwandi, MH', category: 'Fire Hydrant System', img: 'https://lh3.googleusercontent.com/aida/ALJJyrDFszxgJ1PmcLjTnVhlMTIIxvFUdxOixZ4qVkKwxOKV4s5UkjpbV7zAnorDFpgY5VwmYCt_CJK76PqOazmH-9K56RoBYBWe1vIngxZnO0uEoenaBoEQXDg0oJ13frP82R9VUCwTP8FlHTAXsRmL3U2dyWlnKemA3__zIUpJNM8dKH5dmc80b2oPo5jesHV2cB09FL1qZZ5yBKDMylEJT40ZklZ1K5acjrbpaQimBQc75R5gdJKw_4aqVw', desc: 'Complete external hydrant ring main, pump house manifold, and riser network.' },
      { title: 'Crescent ICU Gas Suppression', client: 'Crescent Multispeciality', location: 'Pune, MH', category: 'Fire Suppression System', img: 'https://lh3.googleusercontent.com/aida/ALJJyrCrQOaRHJzYpy4pPXzQVThbWdBq1sRFCT0jkaOONbgOgzWiuopWKRF5cRTk_IKtLbIs6rgPH_oZKKabDHG6kgmvAF41ZpjsKEcgT172BmbuhDhnp78WdCDswTg-ID_h1IJrWqdl0_YwLXsXe33wZjlm2wZ7oJbj1r78sARpgwY2mfWerHMHbdvDtCEFn1pJm2Q7Ks6p-vpJejho8E5bVNcXbK_JXJUSTDsCisIv4u2Vsjja2xHnzrwa9gSvtIk', desc: 'Clean-agent enclosure protection and cross-zone detection for critical hospital wings.' },
      { title: 'Zenith Tower Alarm Retrofit', client: 'Zenith IT Park', location: 'Navi Mumbai, MH', category: 'Fire Alarm System', img: 'https://lh3.googleusercontent.com/aida/ALJJyrBBiB_fVAwP-7NRWM70NzVntN6Emucq0ktRGedoL1ohZ9lT61hGPXcEfD-NvF6XieNvRBTmEABLbNwt6zp3L3mhjZY3_onevmEs8u4LqMXomom9qsmCXtIkPOya8DLl7Erwk8Jg6oQlqPOFOVAFDVvk2Qb1pTPmCIzzLEBY-gWkjErTosm9jTjYRij8WAyYOfG4_PBAzmWCXOEydmYtmpKxby5wZbJp8zTVFHK56hM55Z98CErq', desc: 'Multi-floor addressable detection loop upgrade and PA integration.' }
    ];

    const PUBLIC_TEAM = [
      { name: 'Vikram Deshmukh', role: 'Operations Lead', dept: 'Project Execution', img: 'https://lh3.googleusercontent.com/aida/ALJJyrBp01NwGv-bIASB2qqymThvRV6ukD1IdlsTfAMoxn0ZptY4zGe1kvqHLWCJg1XWRuLAxiuiBdJWgrbFqDab25jeiExMkljuYSDssD8hcfgNJeIlyH8fUMpCvQ0fXTVZHm5CJMcfw4AzfGwQHd45vfclqwzr4aawclGvu5OWTsGgRshNxAWV5ir_Hm0OqGtSo6kO-uzr3MRCQEGnHMK8Olz0cdMyED9GHdYaG2DdmWiFGlfaBo0', bio: 'Coordinates site engineering, client handovers, and multi-site fire safety deployments.' },
      { name: 'Rohan Kulkarni', role: 'Lead Survey Engineer', dept: 'Surveys & Audits', img: 'https://lh3.googleusercontent.com/aida/ALJJyrDNJgECl8xMWQjPsKlfivLDDwq7ArHcySZfrMaDAsev-shq4RqtF02pIetX6z-kfSvofMspYxoTwpYlpDtcTdnshEneYkwGuCtVWmVURzA9l5_O00P9_Img4H9b7xmrpmkOVqQkGDaZOm70JS5PznH6lZ0S_09-5CEiousiH9V0uXMzKhl19hxtlTch_STIZpBhq1vAOvOIiAF5oWOfm3PuWWW8-UyTPcQY7-IiePg8NuQ3Dw', bio: 'Conducts building hazard assessments, hydraulic pressure checks, and audit reporting.' },
      { name: 'Amitabh Verma', role: 'Senior Service Technician', dept: 'AMC & Maintenance', img: 'https://lh3.googleusercontent.com/aida/ALJJyrAB6L2LDp4V2EYlqxC791vaHgVeYJm5__aVh-PFuM8963bw6emCGRQ0hLNultr_6aw4aV5yDUTV9L6vzZkIItGrF5jd-avkEmMk65Ax7FtDCOQ868ePBtCmuIyk42JJW_9zHJCRFNS-zEopL24QJwEwJE2ha91H3TqW1USf_nxQsljMHw7f8r9OOBYvFF8Ife9XpOVJH2_6PffALTPo7QoVzEs-qTIw3_z90BZ2ohknyARTynBy', bio: 'Manages preventive maintenance schedules, pump testing, and breakdown resolution.' }
    ];

    const PUBLIC_REVIEWS = [
      { reviewer: 'Rajeshwari Nair', company: 'Apex Logistics Hub', rating: 5, approved: true, text: 'The hydrant ring main installation and pump room commissioning at our Bhiwandi warehouse were executed cleanly and documented thoroughly.' },
      { reviewer: 'Siddharth Mehta', company: 'Crescent Multispeciality', rating: 5, approved: true, text: 'Reliable hospital safety audits and prompt AMC inspection visits across our main wing and critical care enclosures.' },
      { reviewer: 'Ananya Chatterjee', company: 'Zenith IT Park', rating: 5, approved: true, text: 'Clear communication during our multi-floor fire alarm loop upgrade with minimal disruption to building tenants.' }
    ];

    function renderDynamicData() {
      const projectCard = p => `
        <article class="bg-light-surface-container-lowest rounded-md border border-light-outline-variant overflow-hidden shadow-sm flex flex-col">
          <img src="${p.img}" alt="${p.title}" loading="lazy" class="w-full h-44 object-cover" />
          <div class="p-gutter-xl flex flex-col gap-gutter-xs">
            <span class="font-label text-label-sm text-light-error">${p.category}</span>
            <h3 class="font-title text-title-md text-light-on-surface">${p.title}</h3>
            <p class="font-body text-body-sm text-light-on-surface-variant">${p.client} · ${p.location}</p>
            <p class="font-body text-body-sm text-light-on-surface-variant mt-1">${p.desc}</p>
          </div>
        </article>
      `;
      if(document.getElementById('home-projects-grid')) document.getElementById('home-projects-grid').innerHTML = PUBLIC_PROJECTS.map(projectCard).join('');
      if(document.getElementById('all-projects-grid')) document.getElementById('all-projects-grid').innerHTML = PUBLIC_PROJECTS.map(projectCard).join('');

      if(document.getElementById('about-team-grid')) document.getElementById('about-team-grid').innerHTML = PUBLIC_TEAM.map(t => `
        <article class="rounded-md bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden shadow-sm flex flex-col h-full">
          <img src="${t.img}" alt="${t.name} — ${t.role}" loading="lazy" class="w-full h-64 object-cover object-top" />
          <div class="p-gutter-xl flex flex-col gap-gutter-xs">
            <span class="font-label text-label-sm text-light-error">${t.dept}</span>
            <h3 class="font-title text-title-md text-light-on-surface">${t.name}</h3>
            <p class="font-label text-label-sm text-light-on-surface-variant">${t.role}</p>
            <p class="font-body text-body-sm text-light-on-surface-variant mt-1">${t.bio}</p>
          </div>
        </article>
      `).join('');

      const approvedReviews = PUBLIC_REVIEWS.filter(r => r.approved);
      const reviewCard = r => `
        <article class="p-gutter-xl rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col justify-between gap-gutter-md h-full">
          <div class="flex flex-col gap-gutter-sm">
            <div class="flex items-center gap-gutter-xs text-warning" aria-label="${r.rating} out of 5 stars">
              ${Array.from({ length: r.rating }).map(() => '<span class="material-symbols-outlined text-title-md" style="font-variation-settings: \'FILL\' 1;">star</span>').join('')}
            </div>
            <p class="font-body text-body-md text-light-on-surface text-pretty">"${r.text}"</p>
          </div>
          <div class="pt-gutter-sm border-t border-light-outline-variant">
            <p class="font-title text-title-md text-light-on-surface">${r.reviewer}</p>
            <p class="font-body text-body-sm text-light-on-surface-variant">${r.company}</p>
          </div>
        </article>
      `;
      if(document.getElementById('home-reviews-grid')) document.getElementById('home-reviews-grid').innerHTML = approvedReviews.map(reviewCard).join('');
      if(document.getElementById('projects-reviews-grid')) document.getElementById('projects-reviews-grid').innerHTML = approvedReviews.map(reviewCard).join('');
    }

    function navigateTo(pageId, anchorId=null) {const routes=ROUTES; if(pageId===CURRENT){if(anchorId) scrollToAnchor(anchorId);else window.scrollTo(0,0);return;} location.href=routes[pageId]+(anchorId?'#'+anchorId:'');}
    function scrollToAnchor(id) {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function requestQuoteForService(serviceName) {
      location.href='contact.html?service='+encodeURIComponent(serviceName);
    }

    function toggleMobileMenu(open) {
      document.getElementById('mobile-menu').classList.toggle('hidden', !open);
    }

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        toggleMobileMenu(false);
        closeReviewModal();
      }
    });

    function openReviewModal() {
      document.getElementById('rev-success').classList.add('hidden');
      document.getElementById('review-modal').classList.remove('hidden');
    }

    function closeReviewModal() {
      document.getElementById('review-modal').classList.add('hidden');
    }

    function openCookiePopup() {
      document.getElementById('cookie-banner').classList.remove('hidden');
    }

    function setCookieConsent(level) {
      cookieDecided = true;
      try { localStorage.setItem('karma_cookie_consent', level); } catch (_) {}
      document.getElementById('cookie-banner').classList.add('hidden');
    }

    function handleLeadSubmit(e) {
      e.preventDefault();
      if (document.getElementById('website').value.trim() !== '') return;

      const checks = [
        { id: 'lead-name', err: 'err-name', valid: v => v.trim().length >= 2 },
        { id: 'lead-phone', err: 'err-phone', valid: v => v.replace(/\D/g, '').length >= 10 },
        { id: 'lead-email', err: 'err-email', valid: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) },
        { id: 'lead-building', err: 'err-building', valid: v => v.trim() !== '' },
        { id: 'lead-service', err: 'err-service', valid: v => v.trim() !== '' },
        { id: 'lead-location', err: 'err-location', valid: v => v.trim().length >= 2 }
      ];

      let firstInvalid = null;
      checks.forEach(c => {
        const input = document.getElementById(c.id);
        const ok = c.valid(input.value);
        document.getElementById(c.err).classList.toggle('hidden', ok);
        if (!ok && !firstInvalid) firstInvalid = input;
      });

      const consent = document.getElementById('lead-consent');
      const consentOk = consent.checked;
      document.getElementById('err-consent').classList.toggle('hidden', consentOk);
      if (!consentOk && !firstInvalid) firstInvalid = consent;

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      document.getElementById('form-success').classList.remove('hidden');
      document.getElementById('lead-form').reset();
    }

    let selectedReviewRating = 5;
    function setReviewRating(val) {
      selectedReviewRating = val;
      document.querySelectorAll('.rev-star').forEach((btn, idx) => {
        btn.classList.toggle('text-warning', idx < val);
        btn.classList.toggle('text-light-outline-variant', idx >= val);
      });
    }

    function handleReviewSubmit(e) {
      e.preventDefault();
      const name = document.getElementById('rev-name');
      const text = document.getElementById('rev-text');
      if (name.value.trim().length < 2) { name.focus(); return; }
      if (text.value.trim().length < 5) { text.focus(); return; }
      document.getElementById('rev-success').classList.remove('hidden');
      document.getElementById('review-form').reset();
      setReviewRating(5);
    }

    if(CURRENT==='home' && !cookieDecided) document.getElementById('cookie-banner').classList.remove('hidden'); else document.getElementById('cookie-banner').classList.add('hidden'); const service=new URLSearchParams(location.search).get('service'); if(service && document.getElementById('lead-service')) document.getElementById('lead-service').value=service; if(location.hash) setTimeout(()=>scrollToAnchor(location.hash.slice(1)),100); document.querySelectorAll('.nav-link').forEach(b=>{if(b.dataset.nav===CURRENT){b.classList.remove('text-dark-secondary');b.classList.add('text-dark-error');}});
  
const KFP_URL='https://dpqqjjjaojqsvdmpffks.supabase.co';
const KFP_KEY='sb_publishable_MLibB3KTkMg22fAUntST6A_WVUv5bW_';
async function kfpRequest(table,method='GET',body,query=''){
 const r=await fetch(KFP_URL+'/rest/v1/kfp_backup_'+table+query,{method,headers:{apikey:KFP_KEY,'Content-Type':'application/json',Prefer:'return=minimal'},...(body?{body:JSON.stringify(body)}:{})});
 if(!r.ok)throw Error('Database request failed ('+r.status+')');return method==='GET'?r.json():null;
}
const kfpEscape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const kfpImage=s=>/^https:\/\//i.test(s||'')?kfpEscape(s):'assets/logo.png';
let kfpRefreshVersion=0;async function kfpRefresh(){const version=++kfpRefreshVersion;
 const [social,settings,team,reviews,projects]=await Promise.all(['social_links','website_settings','team_members','reviews','projects'].map(t=>kfpRequest(t)));
 if(version!==kfpRefreshVersion)return;const cfg=settings.find(x=>x.id==='main')?.data||{};

 const icons={whatsapp:'WA',instagram:'◎',facebook:'f',linkedin:'in',twitter:'𝕏',youtube:'▶',telegram:'➤',tiktok:'♪'};
 const colors={whatsapp:'#128c4a',instagram:'#a52d75',facebook:'#1877f2',linkedin:'#0a66c2',twitter:'#111',youtube:'#c00',telegram:'#229ed9',tiktok:'#111'};
 const contact=CURRENT==='contact'||/\/contact\.html$/i.test(location.pathname);
 document.querySelectorAll('aside[aria-label="Social Media Shortcuts"],#mobile-social-dock').forEach(n=>n.remove());
 let hosts=[...document.querySelectorAll('.kfp-inline-social')];
 if(!contact){hosts.forEach(n=>n.remove());let dock=document.querySelector('.kfp-dynamic-social-dock');if(!dock){dock=document.createElement('aside');dock.className='kfp-dynamic-social-dock';dock.setAttribute('aria-label','Social media channels');document.body.append(dock)}hosts=[dock]}
 else{document.querySelectorAll('.kfp-dynamic-social-dock').forEach(n=>n.remove());if(!hosts.length){for(const map of document.querySelectorAll('[data-kfp-map]')){const host=document.createElement('div');host.className='kfp-inline-social';(map.closest('article')||map).before(host);hosts.push(host)}}}
 for(const host of hosts){host.replaceChildren();for(const row of social){if(!row.published)continue;let url;try{url=new URL(row.url);if(url.protocol!=='https:')continue;if(row.id==='whatsapp'&&row.message)url.searchParams.set('text',row.message)}catch{continue}const label=String(row.label||row.id||'Social media');const a=document.createElement('a');a.className=contact?'kfp-inline-social-button':'kfp-dynamic-social-button';a.href=url.href;a.target='_blank';a.rel='noopener noreferrer';a.title=label;a.setAttribute('aria-label',label);a.style.backgroundColor=colors[row.id]||'#0f244a';const fallback=document.createElement('span');fallback.className='kfp-social-symbol';const brandPaths={"instagram":"M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.5-3a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z","linkedin":"M4 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM2 9h4v13H2zm7 0h4v2c1-2 3-2 4-2 4 0 5 2 5 6v7h-4v-7c0-2-1-3-2-3s-3 1-3 3v7H9z","twitter":"M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.9-7.4L5.4 22H2.2l8.2-9.4L1 2h6.4l4.5 6.8L18.9 2zm-1.1 18h1.7L6.3 4H4.5z","whatsapp":"M12 2a10 10 0 0 0-8.7 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.5 14.6l-2.7.7.7-2.6A8 8 0 0 1 12 4zm-3.4 3.4c-.5 0-1.4.7-1.4 2.1 0 2.9 3.7 6.7 6.8 7.1 1.5.2 2.7-.8 2.7-1.7 0-.4-2.3-1.5-2.6-1.4-.4.1-.7 1-1.1 1-.8 0-3.3-2.3-3.3-3.1 0-.4.8-.8.8-1.2 0-.3-1-2.8-1.9-2.8z","facebook":"M14 22v-9h3l.5-4H14V7c0-1 .5-2 2-2h2V2h-3c-4 0-5 2-5 5v2H7v4h3v9z","youtube":"M22 7c-.3-2-1-3-3-3H5C3 4 2 5 2 7v10c0 2 1 3 3 3h14c2 0 3-1 3-3zM10 8l6 4-6 4z","telegram":"M2 11 22 3l-4 18-6-5-3 3 1-6 9-7-11 6z","x":"M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.9-7.4L5.4 22H2.2l8.2-9.4L1 2h6.4l4.5 6.8L18.9 2zm-1.1 18h1.7L6.3 4H4.5z"};const brand=brandPaths[row.id];if(brand){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',brand);path.setAttribute('fill','currentColor');path.setAttribute('fill-rule','evenodd');svg.append(path);fallback.append(svg)}else fallback.textContent=label.slice(0,2).toUpperCase();a.append(fallback);const icon=cfg.socialIcons?.[row.id];if(typeof icon==='string'&&/^https:\/\//i.test(icon)){const img=document.createElement('img');img.alt='';img.className='kfp-custom-social-icon';img.src=icon;img.onload=()=>{fallback.hidden=true};img.onerror=()=>{img.remove();fallback.hidden=false};a.prepend(img)}if(contact){const text=document.createElement('span');text.className='kfp-social-label';text.textContent=label;a.append(text)}host.append(a)}host.hidden=!host.childElementCount}
 PUBLIC_TEAM.splice(0,Infinity,...team.map(x=>({...Object.fromEntries(Object.entries(x.data).map(([k,v])=>[k,kfpEscape(v)])),img:kfpImage(x.data.img)})));
 PUBLIC_PROJECTS.splice(0,Infinity,...projects.map(x=>({...Object.fromEntries(Object.entries(x.data).map(([k,v])=>[k,kfpEscape(v)])),img:kfpImage(x.data.img)})));
 PUBLIC_REVIEWS.splice(0,Infinity,...reviews.map(x=>({reviewer:kfpEscape(x.reviewer),company:kfpEscape(x.company),rating:x.rating,approved:true,text:kfpEscape(x.body+(x.reply?' — Company reply: '+x.reply:''))})));
 renderDynamicData();
}
function kfpValue(id){return document.getElementById(id)?.value.trim()||''}
async function kfpSubmit(e,table,payload,success){e.preventDefault();const f=e.target;if(f.dataset.sending)return;f.dataset.sending='1';const b=f.querySelector('[type=submit]');if(b)b.disabled=true;try{await kfpRequest(table,'POST',payload);const s=document.getElementById(success);s.textContent='Submitted successfully.';s.classList.remove('hidden');f.reset();}catch(err){alert(err.message+' — please retry.')}finally{delete f.dataset.sending;if(b)b.disabled=false;}}
handleReviewSubmit=function(e){e.preventDefault();if(kfpValue('rev-name').length<2||kfpValue('rev-text').length<5)return alert('Enter your name and feedback.');return kfpSubmit(e,'reviews',{reviewer:kfpValue('rev-name'),company:kfpValue('rev-company'),rating:selectedReviewRating,body:kfpValue('rev-text')},'rev-success')};
handleLeadSubmit=function(e){e.preventDefault();if(kfpValue('website'))return;if(!document.getElementById('lead-consent').checked||!kfpValue('lead-name')||!kfpValue('lead-email')||kfpValue('lead-phone').replace(/\D/g,'').length<10)return alert('Complete contact details and consent.');return kfpSubmit(e,'enquiries',{name:kfpValue('lead-name'),email:kfpValue('lead-email'),phone:kfpValue('lead-phone'),message:['company','building','service','location','pref','message'].map(k=>k+': '+kfpValue('lead-'+k)).join('\n')},'form-success')};
PUBLIC_TEAM.length=PUBLIC_PROJECTS.length=PUBLIC_REVIEWS.length=0;renderDynamicData();
kfpRefresh().catch(console.error);setInterval(()=>kfpRefresh().catch(console.error),5000);

let kfpExtrasVersion=0;async function kfpExtras(){const version=++kfpExtrasVersion;
 const [services,settings]=await Promise.all([kfpRequest('services'),kfpRequest('website_settings')]);if(version!==kfpExtrasVersion)return;const cfg=settings.find(x=>x.id==='main')?.data||{};
 if(CURRENT==='services'){let grid=document.getElementById('kfp-live-services');const page=document.getElementById('page-services');if(!grid&&page){grid=document.createElement('section');grid.id='kfp-live-services';grid.className='kfp-public-services';page.append(grid)}if(grid){grid.replaceChildren();const staticNames=new Map([...page.querySelectorAll('article[id]')].map(a=>[a.querySelector('h2')?.textContent.trim().toLowerCase(),a]));for(const row of new Map(services.map(x=>[x.id,x])).values()){const v=row.data||{},name=String(v.name||'').trim();const existing=staticNames.get(name.toLowerCase());if(existing){const img=existing.querySelector('img');if(img&&v.img)img.src=kfpImage(v.img);continue}const card=document.createElement('article');card.className='kfp-public-service-card';if(v.img){const img=document.createElement('img');img.src=kfpImage(v.img);img.alt=name;img.loading='lazy';card.append(img)}const h=document.createElement('h3');h.textContent=name;const p=document.createElement('p');p.textContent=v.desc||'';card.append(h,p);grid.append(card)}}}

 if(CURRENT==='contact'){const boxes=[...document.querySelectorAll('[data-kfp-map]')];const box=boxes.shift();boxes.forEach(x=>x.remove());document.querySelectorAll('iframe[src*="google.com/maps/embed"],iframe#kfp-map').forEach(x=>{if(!box?.contains(x))x.remove()});if(box){const valid=cfg.mapPublished!==false&&/^https:\/\/www\.google\.com\/maps\/embed\?/.test(cfg.mapUrl||'');box.hidden=!valid;const frame=box.querySelector('iframe');if(!valid)frame.removeAttribute('src');else if(frame.getAttribute('src')!==cfg.mapUrl)frame.setAttribute('src',cfg.mapUrl);}}
}
(async()=>{const sdk=await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm');const db=sdk.createClient(KFP_URL,KFP_KEY,{auth:{persistSession:false,autoRefreshToken:false}});const c=db.channel('backup-public');for(const t of ['social_links','website_settings','team_members','reviews','projects','services'])c.on('postgres_changes',{event:'*',schema:'public',table:'kfp_backup_'+t},()=>{kfpRefresh().catch(console.error);kfpExtras().catch(console.error)});c.subscribe();await kfpExtras()})().catch(console.error);
setInterval(()=>kfpExtras().catch(console.error),5000);

/* Consent-based first-party analytics. No form values or external cookie access. */
(()=>{
 const path=new URL('./', window.location.href).pathname;
 const get=n=>document.cookie.split('; ').find(x=>x.startsWith(n+'='))?.split('=')[1]||'';
 const put=(n,v,age)=>{document.cookie=n+'='+v+'; Path='+path+'; Max-Age='+age+'; SameSite=Lax; Secure'};
 const device=()=>/iPad|Tablet/i.test(navigator.userAgent)?'tablet':/Mobile|Android|iPhone/i.test(navigator.userAgent)?'mobile':'desktop';
 const allowed=()=>get('kfp_consent')==='accepted';
 const send=(t,data)=>kfpRequest(t,'POST',data).catch(()=>{});
 let started=false, depth=0, start=Date.now(), session='';
 function event(name,detail={}){
  if(!allowed()||!get('kfp_visitor')||!session)return;
  send('visitor_events',{page:CURRENT,event:name,visitor_id:get('kfp_visitor'),session_id:session,consent_id:get('kfp_consent_id'),device:device(),detail});
 }
 function begin(){if(started||!allowed())return; if(!get('kfp_visitor'))put('kfp_visitor',crypto.randomUUID(),15552000);if(!get('kfp_consent_id'))return;try{session=sessionStorage.getItem('kfp_backup_session')||crypto.randomUUID();sessionStorage.setItem('kfp_backup_session',session)}catch{session=crypto.randomUUID()}started=true;start=Date.now();event('page_view');}
 const old=setCookieConsent;
 setCookieConsent=function(level){old(level);const accepted=level==='all';const id=crypto.randomUUID();put('kfp_consent',accepted?'accepted':'rejected',15552000);put('kfp_consent_id',id,15552000);send('cookie_consents',{choice:accepted?'accepted':'rejected',consent_id:id,device:device(),consent_version:'2'});if(accepted){begin()}else{put('kfp_visitor','',0);try{sessionStorage.removeItem('kfp_backup_session')}catch{}started=false;session='';}};
 let savedChoice='';try{savedChoice=localStorage.getItem('karma_cookie_consent')||''}catch{} const decided=['accepted','rejected'].includes(get('kfp_consent'))||['all','essential'].includes(savedChoice);document.querySelectorAll('#cookie-banner').forEach(e=>e.classList.toggle('hidden',decided));
 begin();
 addEventListener('scroll',()=>{if(!allowed())return;const max=document.documentElement.scrollHeight-innerHeight;if(max<=0)return;const pct=100*scrollY/max;for(const threshold of [25,50,75,90])if(pct>=threshold&&depth<threshold){depth=threshold;event('scroll_depth',{percent:threshold})}},{passive:true});
 document.addEventListener('click',e=>{const a=e.target.closest('a,button');if(!a||a.closest('#cookie-banner,form'))return;const href=a.getAttribute('href')||'';const category=/wa\.me|whatsapp/i.test(href)?'whatsapp':/instagram/i.test(href)?'instagram':href.startsWith('tel:')?'phone':href.startsWith('mailto:')?'email':a.dataset.nav?'navigation':'button';event('click',{category})});
 setInterval(()=>{if(document.visibilityState==='visible'&&allowed())event('heartbeat',{elapsed_seconds:Math.round((Date.now()-start)/1000)})},30000);
})();

/* GA4 basic consent mode: load only after explicit analytics opt-in. */
(()=>{
 const id='G-W4ZEQH12V3', disabled='ga-disable-'+id;
 const accepted=()=>document.cookie.split('; ').includes('kfp_consent=accepted');
 let loaded=false;
 const consent={ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'};
 window.dataLayer=window.dataLayer||[];
 window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};
 window[disabled]=true;
 window.gtag('consent','default',{...consent,analytics_storage:'denied'});
 function sync(){
  if(!accepted()){window[disabled]=true;if(loaded)window.gtag('consent','update',{...consent,analytics_storage:'denied'});return}
  window[disabled]=false;window.gtag('consent','update',{...consent,analytics_storage:'granted'});
  if(loaded)return;loaded=true;
  window.gtag('js',new Date());
  window.gtag('config',id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_path:new URL('./', window.location.href).pathname});
  window.gtag('event','page_view',{page_location:location.origin+location.pathname,page_referrer:document.referrer?document.referrer.split('?')[0].split('#')[0]:'',page_title:document.title});
  const tag=document.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.append(tag);
 }
 const previous=setCookieConsent;setCookieConsent=function(level){previous(level);sync()};
 sync();
 document.addEventListener('click',e=>{if(!accepted()||!loaded)return;const a=e.target.closest('a');if(!a)return;const href=a.getAttribute('href')||'';const category=/wa\.me|whatsapp/i.test(href)?'whatsapp':/instagram\.com/i.test(href)?'instagram':href.startsWith('tel:')?'phone':href.startsWith('mailto:')?'email':null;if(category)window.gtag('event','contact_click',{contact_channel:category})});
})();
