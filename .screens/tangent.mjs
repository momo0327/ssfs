import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await b.newPage({ viewport:{width:390,height:844} });
await p.goto('http://localhost:3000/',{waitUntil:'networkidle'});
const knapp = p.locator('button[aria-controls="mobilmeny"]');

await knapp.click(); await p.waitForTimeout(400);
console.log('focus moved into panel:', await p.evaluate(()=>!!document.getElementById('mobilmeny')?.contains(document.activeElement)));
console.log('body scroll locked    :', await p.evaluate(()=>getComputedStyle(document.body).overflow));

// Escape closes and returns focus to the button
await p.keyboard.press('Escape'); await p.waitForTimeout(400);
console.log('expanded after Esc    :', await knapp.getAttribute('aria-expanded'));
console.log('focus back on button  :', await p.evaluate(()=>document.activeElement?.getAttribute('aria-controls')==='mobilmeny'));
console.log('body scroll restored  :', await p.evaluate(()=>getComputedStyle(document.body).overflow));

// focus trap: tab past the last item wraps to the first
await knapp.click(); await p.waitForTimeout(400);
for(let i=0;i<9;i++) await p.keyboard.press('Tab');
console.log('focus still trapped   :', await p.evaluate(()=>!!document.getElementById('mobilmeny')?.contains(document.activeElement)));

// navigating closes the menu
await p.locator('#mobilmeny a',{hasText:'Om oss'}).first().click();
await p.waitForTimeout(1200);
console.log('url after nav         :', new URL(p.url()).pathname);
console.log('expanded after nav    :', await knapp.getAttribute('aria-expanded'));
await b.close();
