/**
 * Karma Fire Protection Backup — Google Apps Script
 * Install in the supplied spreadsheet via Extensions > Apps Script.
 *
 * Script Properties (Project Settings):
 *   SUPABASE_URL = https://dpqqjjjaojqsvdmpffks.supabase.co
 *   SUPABASE_SERVICE_ROLE_KEY = [set privately; never commit]
 * Do not share the project with untrusted editors.
 */
const TABLES = [
  {table:'enquiries',sheet:'Enquiries Backup',header:['ID','Created At (UTC)','Name','Email','Phone','Message','Status','Internal Notes'],columns:r=>[r.id,r.created_at,r.name,r.email,r.phone,r.message,r.status,r.notes]},
  {table:'reviews',sheet:'Reviews Backup',header:['ID','Created At (UTC)','Reviewer','Company','Rating','Review','Reply','Approved'],columns:r=>[r.id,r.created_at,r.reviewer,r.company,r.rating,r.body,r.reply,r.approved]},
  {table:'services',sheet:'Services Backup',header:['ID','Name','Published','Data JSON'],columns:r=>[r.id,(r.data||{}).name,r.published,JSON.stringify(r.data||{})]},
  {table:'team_members',sheet:'Team Backup',header:['ID','Name','Published','Data JSON'],columns:r=>[r.id,(r.data||{}).name,r.published,JSON.stringify(r.data||{})]},
  {table:'projects',sheet:'Projects Backup',header:['ID','Title','Published','Data JSON'],columns:r=>[r.id,(r.data||{}).title,r.published,JSON.stringify(r.data||{})]}
];
function safeCell(v){
  const s = v==null?'':String(v);
  // Prevent malicious customer input from becoming a spreadsheet formula.
  return /^[=+\-@\t\r]/.test(s) ? "'"+s : s;
}
function fetchAll(table,url,key){
 const out=[];const limit=500;let offset=0;
 while(true){
  const response=UrlFetchApp.fetch(url+'/rest/v1/kfp_backup_'+table+'?select=*&order=id.asc&limit='+limit+'&offset='+offset,{
    headers:{apikey:key,Authorization:'Bearer '+key,Accept:'application/json'},muteHttpExceptions:true
  });
  if(response.getResponseCode()!==200)throw new Error('Backup read failed for '+table+': HTTP '+response.getResponseCode());
  const chunk=JSON.parse(response.getContentText());out.push(...chunk);
  if(chunk.length<limit)break;offset+=limit;
  if(offset>50000)throw new Error('Large export must use chunked archival beyond 50,000 rows');
 }
 return out;
}
function runBackup(){
 const props=PropertiesService.getScriptProperties();
 const base=props.getProperty('SUPABASE_URL');
 const key=props.getProperty('SUPABASE_SERVICE_ROLE_KEY');
 if(!base || !/^https:\/\//.test(base) || !key)throw new Error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in Script Properties');
 const lock=LockService.getScriptLock();
 if(!lock.tryLock(30000))return;
 try{
  const book=SpreadsheetApp.getActiveSpreadsheet();
  const snapshots=TABLES.map(spec=>({spec,records:fetchAll(spec.table,base.replace(/\/$/,''),key)}));
  // Collect every table before modifying any tab; don't overwrite anything on fetch failure.
  for(const {spec,records} of snapshots){
    const sheet=book.getSheetByName(spec.sheet);
    if(!sheet)throw new Error('Missing backup tab: '+spec.sheet);
    const values=[spec.header,...records.map(r=>spec.columns(r).map(safeCell))];
    if(sheet.getMaxRows()<values.length)sheet.insertRowsAfter(sheet.getMaxRows(),values.length-sheet.getMaxRows());
    const width=spec.header.length;
    const oldRows=sheet.getLastRow();
    sheet.getRange(1,1,values.length,width).setValues(values);
    if(oldRows>values.length)sheet.getRange(values.length+1,1,oldRows-values.length,width).clearContent();
    sheet.setFrozenRows(1);
  }
  props.setProperty('LAST_BACKUP_SUCCEEDED_AT',new Date().toISOString());
  props.deleteProperty('LAST_BACKUP_ERROR');
 }catch(error){
  props.setProperty('LAST_BACKUP_ERROR',String(error).slice(0,400));
  throw error;
 }finally{lock.releaseLock()}
}
function installHourlyBackup(){
 const existing=ScriptApp.getProjectTriggers().filter(t=>t.getHandlerFunction()==='runBackup');
 existing.forEach(t=>ScriptApp.deleteTrigger(t));
 ScriptApp.newTrigger('runBackup').timeBased().everyHours(1).create();
 runBackup();
}
