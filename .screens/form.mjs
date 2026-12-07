import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await b.newPage({ viewport:{width:1440,height:900} });
await p.goto('http://localhost:3000/kontakt',{waitUntil:'networkidle'});

// submit empty -> expect error summary + field errors
await p.getByRole('button',{name:/Skicka meddelande/}).click();
await p.waitForTimeout(600);
const alertTxt = await p.locator('[role="alert"]').innerText().catch(()=>'(none)');
console.log('--- EMPTY SUBMIT ALERT ---\n'+alertTxt);
console.log('focused after submit:', await p.evaluate(()=>document.activeElement?.getAttribute('role')||document.activeElement?.tagName));
await p.screenshot({path:'.screens/form-fel.png'});

// fill correctly
await p.fill('#f-namn','Amina Hassan');
await p.fill('#f-epost','amina@exempel.se');
await p.fill('#f-telefon','070-123 45 67');
await p.selectOption('#f-amne','Bli medlem');
await p.fill('#f-meddelande','Hej! Min son är 11 år och vill börja spela fotboll. När tränar ni och hur gör vi för att komma igång?');
await p.check('#f-samtycke');
await p.waitForTimeout(400);
const kvar = await p.locator('[role="alert"]').count();
console.log('alerts remaining after valid fill:', kvar);
await p.screenshot({path:'.screens/form-ifylld.png'});
await b.close();
