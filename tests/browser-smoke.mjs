import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {readFile} from 'node:fs/promises';
import {chromium} from 'playwright';
import {validateDocument} from '../src/ecosystem.mjs';
const server=spawn(process.execPath,['scripts/serve.mjs'],{stdio:'inherit'});
let browser;
try{
 for(let i=0;i<50;i++){try{if((await fetch('http://127.0.0.1:8080')).ok)break;}catch{}await new Promise(r=>setTimeout(r,100));}
 browser=await chromium.launch({headless:true});const page=await browser.newPage({acceptDownloads:true,viewport:{width:1440,height:900}}),errors=[];
 page.on('pageerror',e=>{errors.push(e.message);console.error('Page error:',e.message);});page.on('dialog',d=>d.accept());
 await page.goto('http://127.0.0.1:8080');await page.waitForFunction(()=>document.querySelector('#status').textContent.includes('Hazır'));
 assert.equal(await page.locator('#graphSelect option').count(),2);
 await page.selectOption('#graphSelect','combat-detail');
 await page.waitForFunction(()=>document.querySelector('#graphSelect').value==='combat-detail');
 const download=async()=>{const [d]=await Promise.all([page.waitForEvent('download'),page.click('#export')]);return JSON.parse(await readFile(await d.path(),'utf8'));};
 const initial=await download();assert.equal(initial.graphs.length,2);assert.equal(initial.crossEdges.length,1);assert.deepEqual(validateDocument(initial).errors,[]);
 for(const value of ['shelter','craft','explore-business','autobattler','extraction','roguelike','tactical','dam-example']){
  await page.selectOption('#profileSelect',value);await page.waitForFunction(()=>document.querySelector('#profileSelect').value==='');
  const g=await download();assert.deepEqual(validateDocument(g).errors,[]);assert.ok(g.graphs[0].edges.length>0);
 }
 await page.locator('#file').setInputFiles({name:'restored.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(initial))});
 await page.waitForFunction(()=>document.querySelector('#status').textContent.includes('içe aktarıldı'));
 const restored=await download();assert.deepEqual(restored,initial);
 await page.click('#new');await page.locator('#palette button').first().click();await page.waitForFunction(()=>document.querySelector('#counts').textContent.includes('1 düğüm'));const added=await download();assert.equal(added.graphs[0].nodes.length,1);
 assert.deepEqual(errors,[]);console.log('Browser smoke checks passed.');
}catch(err){if(browser){const p=browser.contexts()[0]?.pages()[0];if(p)console.error('Editor status:',await p.locator('#status').textContent().catch(()=>''),await p.locator('#issues').textContent().catch(()=>''));}throw err;}finally{await browser?.close();server.kill();}
