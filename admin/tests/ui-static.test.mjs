import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here=dirname(fileURLToPath(import.meta.url));
const admin=resolve(here,'..');
const source=readFileSync(resolve(admin,'assets/admin.js'),'utf8');
const styles=readFileSync(resolve(admin,'assets/admin.css'),'utf8');
const routes=['index','overview','enquiries','reviews','services','team','audit','settings'];

test('all admin entry pages reference the same cache-busted assets',()=>{
  for(const route of routes){
    const html=readFileSync(resolve(admin,route+'.html'),'utf8');
    const css=html.match(/assets\/admin\.css\?v=([A-Za-z0-9_-]+)/);
    const js=html.match(/assets\/admin\.js\?v=([A-Za-z0-9_-]+)/);
    assert.ok(css,route+' CSS reference');
    assert.ok(js,route+' JS reference');
    assert.equal(css[1],js[1],route+' CSS/JS cache version parity');
  }
});
test('existing Supabase auth and backup tables remain connected',()=>{
  assert.match(source,/createClient\(/);
  assert.match(source,/auth\.signInWithPassword/);
  assert.match(source,/kfp_backup_/);
  assert.match(source,/async function write\(/);
});
test('responsive requests retains search, statuses and notes handling',()=>{
  assert.match(source,/renderRequests=__kfpResponsiveRequests/);
  assert.match(source,/requestStatuses\(\)/);
  assert.match(source,/Internal notes/);
  assert.match(source,/Filter enquiry status/);
});
test('responsive CMS covers services, team and projects',()=>{
  for(const table of ['services','team_members','projects'])assert.ok(source.includes("table:'"+table+"'"));
  assert.match(source,/buildView=async function\(root\)/);
  assert.match(source,/imageEditor\(form,fields\.img,config\.table\)/);
  assert.match(source,/contentPreview\(config\.table/);
});
test('reviews, audit and settings continue through original renderer',()=>{
  for(const key of ['reviewView','auditView','settingsView'])assert.ok(source.includes(key));
  assert.match(source,/await __kfpOriginalBuildView\(root\)/);
});
test('mobile and desktop content layouts exist',()=>{
  for(const selector of ['.kfp-enquiries-mobile','.kfp-enquiries-desktop','.kfp-modern-card','.kfp-editor-dialog','.kfp-review-card'])assert.ok(styles.includes(selector));
  assert.match(styles,/@media\(max-width:767px\)/);
});
