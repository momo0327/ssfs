import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await b.newPage({ viewport:{width:390,height:844} });
await p.goto('http://localhost:3000/',{waitUntil:'networkidle'});
await p.locator('button[aria-controls="mobilmeny"]').click();
await p.waitForTimeout(500);
const info = await p.locator('#mobilmeny').evaluate(el=>{
  const s=getComputedStyle(el);
  return {
    cls: el.className,
    top:s.top, bottom:s.bottom, left:s.left, right:s.right,
    height:s.height, inset:s.inset,
    childH: el.firstElementChild ? getComputedStyle(el.firstElementChild).height : null,
    scrollH: el.scrollHeight,
    parentTag: el.parentElement?.tagName,
    parentPos: el.parentElement ? getComputedStyle(el.parentElement).position : null,
    parentH: el.parentElement ? getComputedStyle(el.parentElement).height : null,
  };
});
console.log(JSON.stringify(info,null,2));
await b.close();
