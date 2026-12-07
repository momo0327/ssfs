import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await b.newPage({ viewport:{width:390,height:844} });
p.on('pageerror', e=>console.log('PAGEERROR:', e.message));
p.on('console', m=>{ if(m.type()==='error') console.log('CONSOLE ERR:', m.text()); });
await p.goto('http://localhost:3000/',{waitUntil:'networkidle'});

const knapp = p.locator('button[aria-controls="mobilmeny"]');
console.log('button count     :', await knapp.count());
console.log('before expanded  :', await knapp.getAttribute('aria-expanded'));
await knapp.click();
await p.waitForTimeout(800);
console.log('after  expanded  :', await knapp.getAttribute('aria-expanded'));

const panel = p.locator('#mobilmeny');
console.log('hidden attr      :', await panel.getAttribute('hidden'));
console.log('isVisible        :', await panel.isVisible());
console.log('boundingBox      :', JSON.stringify(await panel.boundingBox()));
const cs = await panel.evaluate(el=>{const s=getComputedStyle(el);return{display:s.display,visibility:s.visibility,opacity:s.opacity,position:s.position,zIndex:s.zIndex,top:s.top,height:s.height,bg:s.backgroundColor};});
console.log('computed         :', JSON.stringify(cs));
console.log('link count       :', await panel.locator('a').count());
await p.screenshot({path:'.screens/meny-oppen.png'});
await b.close();
