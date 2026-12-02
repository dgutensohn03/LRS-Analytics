import { chromium, webkit } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
const base=process.env.AUDIT_URL || 'http://127.0.0.1:4173/LRS-Analytics/';
await mkdir('audit-results',{recursive:true});
for(const [engine,name,viewport] of [[chromium,'desktop',{width:1440,height:1000}],[chromium,'tablet',{width:820,height:1180}],[webkit,'mobile',{width:390,height:844}]]){
 const browser=await engine.launch();
 try{
  const page=await browser.newPage({viewport,acceptDownloads:true,reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')console.error(name,m.text())});
  page.on('response',r=>{if(r.status()>=400)console.error(name,r.status(),r.url())});
  try {
   const response=await page.goto(base);
   assert.ok(response?.ok(),'HTML response failed');
  await page.getByRole('heading',{name:'Overview',exact:true}).waitFor();
  const mobile=viewport.width<=750;
  const go=async(label,heading)=>{
   if(mobile)await page.getByRole('button',{name:'Open navigation'}).click();
   await page.getByRole('navigation',{name:'Main navigation'}).getByRole('button',{name:label,exact:true}).click();
   await page.getByRole('heading',{name:heading,exact:true}).waitFor();
   if(mobile)assert.equal(await page.getByRole('button',{name:'Open navigation'}).getAttribute('aria-expanded'),'false');
  };
  const capture=async(label)=>{
   await page.waitForTimeout(300);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),name+' '+label+' overflow');
   await page.screenshot({path:'audit-results/'+name+'-'+label+'.png',fullPage:true});
  };
  await capture('overview');
  await page.getByLabel('Date range').selectOption('all');
  await page.getByLabel('Training program').selectOption('safety');
  await go('Performance','Performance analytics');
  assert.equal(await page.getByLabel('Date range').inputValue(),'all');
  assert.equal(await page.getByLabel('Training program').inputValue(),'safety');
  await capture('performance');
  await go('Learners','Learners');
  await page.getByLabel('Search learners').fill('no-such-learner-999');
  await page.getByText('No learners match the filters.').waitFor();
  await page.getByLabel('Search learners').clear();
  await capture('learners');
  await go('Data Explorer','Data explorer');
  const row=page.locator('tbody tr').first();
  await row.waitFor();await row.focus();await page.keyboard.press('Enter');
  const dialog=page.getByRole('dialog',{name:'Statement details'});
  await dialog.waitFor();
  assert.equal(await page.evaluate(()=>document.body.style.overflow),'hidden');
  assert.ok(await dialog.getByRole('button',{name:'Close statement details'}).evaluate(el=>el===document.activeElement));
  await page.keyboard.press('Escape');await dialog.waitFor({state:'hidden'});
  assert.ok(await row.evaluate(el=>el===document.activeElement));
  await page.getByLabel('Search statements').fill('no-such-statement-999');
  await page.getByText('No statements match these filters.',{exact:false}).waitFor();
  await page.getByLabel('Search statements').clear();
  await page.getByRole('button',{name:'Next page'}).click();
  await page.getByText(/Page 2 of/).waitFor();
  const [download]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:'Export CSV'}).click()]);
  assert.equal(download.suggestedFilename(),'lrs-synthetic-statements.csv');
  await capture('explorer');
  await go('Components','Component library');await capture('components');
  await go('Case Study','Making learning data understandable.');await capture('case-study');
  assert.deepEqual(errors,[],name+' uncaught page errors');
  console.log(name+' browser workflow passed');
  }catch(e){await page.screenshot({path:'audit-results/'+name+'-failure.png',fullPage:true}).catch(()=>{});console.error(name,errors,await page.title());throw e;}
 }finally{await browser.close();}
}
