// Text for the dashboard-light pages. Used by build-codes.mjs, which holds the page layout.
// Every statement needs a source listed on its page. Where manuals disagree, say so.
export const sources = {
  hyLights: ["Hyundai owner's manual: warning lights", 'https://ownersmanual.hyundai.com/full_webhelp/NX4a/2026/en_US/warning_indicator_lights.html'],
  hoOil: ["Honda owner's manual: oil, charging and brake warnings", 'https://techinfo.honda.com/rjanisis/pubs/OM/AH/AT402525IOM/enu/details/131271047-15984.html'],
  hoInd: ["Honda owner's manual: indicators", 'https://techinfo.honda.com/rjanisis/pubs/OM/AH/A3BM2626IOM/enu/details/66163613790984-14215833.html'],
  hoHeat: ["Honda owner's manual: overheating", 'https://techinfo.honda.com/rjanisis/pubs/OM/AH/A3BM2626IOM/enu/details/6616365d8a0bc2-77025122.html'],
  hoHeat2: ["Honda owner's manual: overheating, with restart steps", 'https://techinfo.honda.com/rjanisis/pubs/OM/AH/AT402525IOM/enu/details/131271047-15886.html'],
  kiaHeat: ["Kia owner's manual: if the engine overheats", 'https://ownersmanual.kia.com/full_webhelp/DL3/2025/en_US/topics/chapter7_5.html'],
  accord: ["Honda Accord owner's manual: charging system light", 'https://www.manualslib.com/manual/1009717/Honda-Accord.html?page=378'],
  mzCharge: ["Mazda owner's manual: charging system light", 'https://owners-manual.mazda.com/gen/en/cx-5/cx-5_8dw2eo14k/contents/05020408.html'],
  mzAbs: ["Mazda owner's manual: ABS light", 'https://owners-manual.mazda.com/gen/en/cx-30/cx-30_8hq1ee19i/contents/08070311.html'],
  cars: ['Cars.com: why is the battery light on?', 'https://www.cars.com/articles/why-is-the-battery-light-on-1420663031640/'],
  aaaAlt: ['AAA Club Alliance: alternator or battery?', 'https://cluballiance.aaa.com/the-extra-mile/advice/car/bad-alternator-vs-bad-battery'],
  rpAbs: ['RepairPal: ABS light', 'https://repairpal.com/symptoms/abs-warning-light'],
  mzTire: ["Mazda owner's manual: tire pressure monitoring", 'https://www.mazdausa.com/static/manuals/2025/cx-50/contents/65270200.html'],
  kiaTire: ["Kia owner's manual: low tire pressure light", 'https://ownersmanual.kia.com/full_webhelp/CD/2027/en_GB/topics/t00605.html'],
  hoTire: ["Honda owner's manual: tire pressure monitoring", 'https://www.honda.ca/Content/ownermanuals/htmlPublication/a7354496a48d4610286a7a2f261086de020a____/20180926/GUID-4166867B-A50D-4D9D-BE05-A2B288C6593D.html'],
  fmvss: ['NHTSA final rule on tire pressure monitoring', 'https://www.federalregister.gov/documents/2005/04/08/05-6741/federal-motor-vehicle-safety-standards-tire-pressure-monitoring-systems-controls-and-displays'],
  conti: ['Continental Tire: TPMS light', 'https://continentaltire.com/learn/tpms-warning-light-what-it-means-and-what-do'],
  edTire: ['Edmunds: tire pressure monitoring systems', 'https://www.edmunds.com/car-safety/tire-pressure-monitors-can-you-rely-on-them.html'],
  cfTire: ['Carfax: tire pressure light', 'https://www.carfax.com/maintenance/tire-pressure-light-tpms'],
  orHeat: ["O'Reilly Auto Parts: overheating", 'https://www.oreillyauto.com/how-to-hub/overheating-issues'],
  aaaHeat: ['AAA Club Alliance: signs of overheating', 'https://cluballiance.aaa.com/the-extra-mile/advice/car/signs-your-engine-is-overheating'],
  acgHeat: ['AAA Auto Club Group: why is my car overheating?', 'https://www.acg.aaa.com/connect/blogs/5c/auto/why-is-my-car-overheating'],
  haynes: ['Haynes: know your warning lights', 'https://us.haynes.com/blogs/tips-tutorials/know-your-cars-warning-lights'],
  carb: ['California Air Resources Board: OBD II fact sheet', 'https://ww2.arb.ca.gov/resources/fact-sheets/board-diagnostic-ii-obd-ii-systems-fact-sheet'],
  bar: ['California Bureau of Automotive Repair: OBD test reference', 'https://www.bar.ca.gov/Industry/PDTC'],
  barNews: ['California Bureau of Automotive Repair: readiness rules, fall 2025', 'https://www.bar.ca.gov/arsc/newsletters/newsletter/fall-2025/new-obd-readiness-monitor-regulations-explained'],
  ny: ["New York DMV: what do you mean my car's not ready?", 'https://dmv.ny.gov/brochure/what-do-you-mean-my-cars-not-ready'],
  az: ['Arizona emissions program: check engine light', 'https://myazcar.com/obd'],
};

const icon = (d) => `<svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I = {
  oil: icon('<path d="M10 20h16l5 5 9-6-10 15H10zM6 18l4 4M18 20v-5M14 15h8"/><path d="M42 25c2 3 2 5 0 5s-2-2 0-5z"/>'),
  temp: icon('<path d="M24 8v20M24 12h6M24 18h6M24 24h6"/><circle cx="24" cy="32" r="4"/><path d="M6 36q4-4 8 0M34 36q4-4 8 0M6 42q4.500-4 9 0t9 0 9 0 9 0"/>'),
  brake: icon('<circle cx="24" cy="24" r="13"/><path d="M24 16v10M24 31v.5M8 12q-7 12 0 24M40 12q7 12 0 24"/>'),
  batt: icon('<rect x="6" y="15" width="36" height="23" rx="2"/><path d="M12 15v-4h6v4M30 15v-4h6v4M12 26h7M29 26h7M32.500 22.500v7"/>'),
  cel: icon('<path d="M13 18h5v-4h13v4h5l3 4v3h3v11h-5l-4 3H19l-6-6h-3M7 21v14M19 10h11M24.500 10v4"/>'),
  tire: icon('<path d="M13 8c-7 9-7 18-1 27h24c6-9 6-18-1-27M12 35l1 5M18 35v5M24 35v5M30 35v5M36 35l-1 5M24 14v11M24 30v.5"/>'),
  abs: icon('<circle cx="24" cy="24" r="14"/><path d="M8 11q-7 13 0 26M40 11q7 13 0 26"/><text x="24" y="28.500" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none" font-family="Archivo,Arial,sans-serif">ABS</text>'),
  steer: icon('<circle cx="20" cy="24" r="14"/><circle cx="20" cy="24" r="3.500"/><path d="M6.500 22l10 1M33.500 22l-10 1M20 28v10M42 14v14M42 34v.5"/>'),
};
const light = (id, ic, name, what, act, link) => `<li id="${id}">${I[ic]}<div><b>${name}</b><span>${what}</span><span class="act">${act}${link ? ` <a href="${link[0]}">${link[1]}</a>` : ''}</span></div></li>`;

const crumb = ['dashboard-warning-lights.html', 'Warning lights'];
const checked = 'December 30, 2026';
export const pages = [
{ file: 'dashboard-warning-lights.html', nav: 'Warning lights', checked, title: 'Dashboard warning lights: which ones mean stop now | Car Dx',
  desc: 'Match the symbol on your dashboard to what it means and what to do. Oil, temperature, brake, battery, engine, tire, ABS and steering lights, from owner\'s manuals.',
  h1: 'Dashboard warning lights: which ones mean stop now',
  lead: 'Match the symbol, then see whether to stop, get home gently or book a visit.',
  now: ['The short answer', 'Stop as soon as it\'s safe for oil pressure, engine temperature, a red brake light or a blinking check-engine light. Those can wreck the engine or leave you without full braking.'],
  body: `
<p>The symbols below are drawn to show the general shape. Yours may look a little different, and your owner's manual has the final word.</p>
<h2>Stop as soon as it's safe</h2>
<ul class="lights stop">
${light('oil', 'oil', 'Oil pressure', 'An oil can, often with a drip.', 'Stop and switch the engine off. Hyundai warns that driving on may cause engine failure.', ['oil-pressure-light.html', 'Oil light steps'])}
${light('temperature', 'temp', 'Engine temperature', 'A thermometer in waves, or a gauge at H.', 'Park. If there\'s steam, switch off and keep the hood shut.', ['car-overheating.html', 'Overheating steps'])}
${light('brake', 'brake', 'Brake system, in red', 'A circle with an exclamation mark, or the word BRAKE.', 'First check that the parking brake is fully off. If the pedal feels wrong, stop right away. More on this below.')}
${light('blinking', 'cel', 'Check engine, blinking', 'An engine outline, flashing.', 'Ease off, stop and switch off.', ['check-engine-light-blinking.html', 'Blinking light steps'])}
</ul>
<h2>Act today</h2>
<ul class="lights">
${light('battery', 'batt', 'Battery or charging', 'A battery with plus and minus signs.', 'The car may be running on its battery alone, and it can stall when that runs out.', ['battery-light.html', 'Battery light steps'])}
${light('tire', 'tire', 'Tire pressure', 'A tire cross-section with an exclamation mark.', 'Slow down, avoid hard cornering and check all the tires as soon as you can.', ['tire-pressure-light.html', 'Tire light steps'])}
${light('steering', 'steer', 'Power steering', 'A steering wheel, often with an exclamation mark.', 'Honda says to stop somewhere safe and restart the engine. If the light stays on, have it inspected right away. Expect the wheel to feel heavier.')}
</ul>
<h2>Have it checked soon</h2>
<ul class="lights">
${light('engine', 'cel', 'Check engine, steady', 'An engine outline that stays lit.', 'Look at the gas cap, then read the code.', ['codes.html', 'Look up your code'])}
${light('abs', 'abs', 'ABS', 'The letters ABS in a circle.', 'You still have normal brakes, but not anti-lock braking. Leave more room and avoid hard braking until it\'s fixed.')}
</ul>
<h2>Red brake light: how to tell if it's safe to move</h2>
<ol class="howto">
<li><b>Release the parking brake fully.</b> If the light goes out, that was it.</li>
<li><b>Press the brake pedal lightly.</b> If there is no resistance, stop at once in a safe place and don't drive on.</li>
<li><b>If the pedal feels normal,</b> stop somewhere safe and check the brake fluid with the engine off. If it's low, have the cause found soon. Topping it up isn't the repair.</li>
<li><b>If the light stays on, or the brakes don't feel right,</b> don't drive. Have the car towed.</li>
</ol>
<div class="callout"><p><b>Red brake light and ABS light together: don't drive.</b> Honda says braking may be less effective than usual, and to stop and contact a dealer. RepairPal says to have it towed.</p></div>
<h2>Lights that come on when you start the car</h2>
<p>Many warning lights come on with the ignition as a bulb check, then go out once the engine is running. One that stays on, or comes on while you drive, is the one to act on. For a light not listed here, such as the airbag light, look up its symbol in your owner's manual.</p>`,
  checks: ['Before you call a shop', ['Take a photo of the dashboard with the light on', 'Note what the car was doing: speed, cold or warm engine, rain, a recent bump or repair', 'Note anything else that changed: pedal feel, noise, smell, steam or dim lights', 'If it\'s the check-engine light, get the code read and write it down before anything is cleared']],
  related: ['oil-pressure-light', 'car-overheating', 'battery-light', 'tire-pressure-light', 'clear-check-engine-light'], src: ['hyLights', 'hoOil', 'hoInd', 'hoHeat', 'kiaHeat', 'kiaTire', 'mzAbs', 'rpAbs', 'epa'] },

{ file: 'tire-pressure-light.html', nav: 'Tire pressure light', crumb, checked, title: 'Tire pressure light on? What to do, and why cold sets it off | Car Dx',
  desc: 'What a steady or flashing tire pressure light means, how low the tire may be, and a calculator that shows how much pressure cold weather takes away.',
  h1: 'Tire pressure light: steady, flashing or on in the cold',
  lead: 'At least one tire is probably well below its proper pressure. Check them with a gauge, because a low tire can look fine.',
  now: ['The short answer', 'Slow down, avoid hard cornering and check all the tires as soon as you can. Fill them to the pressure on the driver\'s door sticker, not the number on the tire. If the light flashes for about a minute and then stays on, the monitor itself has a fault, so check by hand.'],
  body: `
<h2>Steady or flashing?</h2>
<div class="tablewrap"><table><thead><tr><th scope="col">What it does</th><th scope="col">What it means</th></tr></thead><tbody>
<tr><th scope="row">Comes on and stays on</th><td>One or more tires are significantly low</td></tr>
<tr><th scope="row">Flashes for 60 to 90 seconds after starting, then stays on</th><td>The monitoring system has a fault, or can't read a wheel such as a spare. It may not warn you about a low tire, so check by hand</td></tr>
</tbody></table></div>
<h2>How low is low?</h2>
<p>Federal rules require the light to come on by the time a tire is <b>25% below</b> the recommended cold pressure. On a car that calls for 35 psi, that's about 26 psi. The rule gives the system up to 20 minutes of driving to notice. So the light is a late warning, and a tire can be too low without it.</p>
<h2>Cold-weather calculator</h2>
<p>Tires lose about 1 psi for every 10°F drop in temperature. Enter the temperature when you last set the pressures, and the temperature now.</p>
<form class="lookup trim" id="psi" novalidate>
<label for="want">Pressure on the door sticker (psi)</label><input id="want" type="text" inputmode="decimal" autocomplete="off" maxlength="5" placeholder="35">
<label for="then">Temperature when you last filled them (°F)</label><input id="then" type="text" autocomplete="off" maxlength="5" placeholder="75">
<label for="nowt">Temperature now (°F)</label><input id="nowt" type="text" autocomplete="off" maxlength="5" placeholder="20">
<button class="btn" type="submit">Estimate my pressure</button>
<div class="result" id="psiout" role="status" aria-live="polite"></div>
</form>
<h2>How to fill them</h2>
<ol class="howto">
<li><b>Find the right pressure</b> on the sticker inside the driver's door or on the door pillar. Front and rear can differ. The number on the tire's sidewall is a maximum, not a target.</li>
<li><b>Check when the tires are cold,</b> before driving or after less than a mile. Driving warms the air and raises the reading.</li>
<li><b>Check every tire,</b> and the spare if it has air. Some cars monitor the spare too.</li>
<li><b>Add air, measure again</b> and put the valve caps back on.</li>
<li><b>Look for a nail, a cut or a bulge.</b> If one tire is much lower than the others, suspect a leak.</li>
</ol>
<h2>The light is still on after filling</h2>
<p>On most cars it goes out by itself after some driving. Edmunds says a few miles; Continental says 10 to 30 minutes. Some cars have a reset button or menu, so check the owner's manual. If it comes back, a tire is probably losing air.</p>
<h2>Can I keep driving?</h2>
<p>Only gently, to the nearest air. Kia's manual says not to drive on low tires. Continental suggests less than 5 miles at low speed. An underinflated tire overheats and can fail, above all at highway speed. If a tire looks flat, or the car pulls or thumps, stop and use the spare or call for help.</p>`,
  checks: ['Check in this order', ['Look at all four tires. If one is flat, don\'t drive on it', 'Read the pressure on the driver\'s door sticker', 'Measure every tire cold, with a gauge', 'Fill the low ones to the sticker pressure', 'Drive a few miles and see if the light goes out', 'Check again in a few days. A tire that has dropped has a leak', 'From now on, check by hand once a month. Mazda, Honda and Edmunds all advise it, monitor or not']],
  script: `
{
  const $ = (id) => document.getElementById(id);
  const num = (id) => { const t = $(id).value.replace(/[−–]/g, '-').replace(',', '.').replace(/[^0-9.+-]/g, ''); return /^[+-]?\\d+(\\.\\d+)?$/.test(t) ? parseFloat(t) : NaN; };
  const say = (a, c) => { const b = document.createElement('b'), p = document.createElement('p'); b.textContent = a; p.textContent = c; $('psiout').replaceChildren(b, p); };
  $('psi').addEventListener('submit', (e) => {
    e.preventDefault();
    const w = num('want'), a = num('then'), n = num('nowt');
    if (isNaN(w) || isNaN(a) || isNaN(n)) return say('Enter all three numbers.', 'For example 35 psi, filled at 75°F, now 20°F.');
    if (w < 15 || w > 120) return say('Check the pressure.', 'Most cars call for roughly 27 to 35 psi. The number should come from the door sticker.');
    if (Math.abs(a) > 130 || Math.abs(n) > 130) return say('Check the temperatures.', 'Use degrees Fahrenheit.');
    const d = (a - n) / 10, p = w - d, lim = w * 0.75;
    if (d <= 0) return say('Temperature isn\\'t the reason.', 'It is as warm as when you filled them, or warmer. If the light is on, a tire has probably lost air. Measure them all.');
    const pct = Math.round(d / w * 100);
    if (p <= lim) return say('About ' + p.toFixed(0) + ' psi, down ' + d.toFixed(1) + '.', 'That is about ' + pct + '% low. Cold alone could turn the light on, since it must come on by about ' + lim.toFixed(0) + ' psi. Measure the tires and fill them now.');
    say('About ' + p.toFixed(0) + ' psi, down ' + d.toFixed(1) + '.', 'That is about ' + pct + '% low. The light must come on by about ' + lim.toFixed(0) + ' psi, so cold alone may not explain it. If it is on, a tire may also be losing air. Top them up to ' + w + ' psi either way.');
  });
}`,
  note: 'The calculator assumes the tires were at the sticker pressure when last filled and have not leaked. Use a gauge for the real number.',
  related: ['dashboard-warning-lights', 'battery-light', 'car-overheating'], src: ['fmvss', 'mzTire', 'kiaTire', 'hoTire', 'conti', 'edTire', 'cfTire'] },

{ file: 'battery-light.html', nav: 'Battery light', crumb, checked, title: 'Battery light on while driving? How far you can go | Car Dx',
  desc: 'The battery light usually means the car has stopped charging. Whether to switch off, how long the battery may last, and what to check first.',
  h1: 'Battery light on while driving',
  lead: 'The car has probably stopped charging its battery. It will run until the battery is drained, then it can stall.',
  now: ['The short answer', 'Check the temperature gauge first. If the engine is overheating, stop and switch off. If not, turn off everything electrical you can do without and head for the nearest safe place or shop. Don\'t switch off anywhere you can\'t stay, because it may not restart.'],
  body: `
<h2>In the next few minutes</h2>
<ol class="howto">
<li><b>Look at the temperature gauge.</b> On many cars one belt drives both the alternator and the water pump. If it breaks, the engine overheats too. If the gauge is high, see <a href="car-overheating.html">what to do when it overheats</a>.</li>
<li><b>Cut the electrical load:</b> A/C, fan, heated seats, rear defroster and radio. Leave the windows alone. Keep your headlights on if you need them to see or be seen.</li>
<li><b>Head for somewhere safe,</b> off the highway if you can.</li>
<li><b>Think before you switch off.</b> Restarting takes a lot out of a battery that isn't being charged.</li>
</ol>
<h2>Can I keep driving?</h2>
<p>The manuals don't agree, so here is what each one says. Yours decides.</p>
<div class="tablewrap"><table><thead><tr><th scope="col">Source</th><th scope="col">Advice</th></tr></thead><tbody>
<tr><th scope="row">Mazda</th><td>Park off the road. Don't continue, because the engine could stop unexpectedly.</td></tr>
<tr><th scope="row">Hyundai</th><td>Drive carefully to the nearest safe place, stop, switch off and check the alternator belt.</td></tr>
<tr><th scope="row">Honda</th><td>Switch off electrical items and keep the engine running. With the load cut, an Accord manual says you can go several miles to a garage.</td></tr>
<tr><th scope="row">Cars.com</th><td>A car can run on its battery for about 30 minutes to an hour.</td></tr>
</tbody></table></div>
<p>An older battery, headlights and a blower fan all shorten that. If the lights dim or the engine stumbles, pull over while you still can.</p>
<h2>What can set it</h2>
<ul>
<li><b>The alternator,</b> or the voltage regulator that controls it.</li>
<li><b>The drive belt:</b> loose, worn or broken.</li>
<li><b>Wiring, a fuse,</b> or loose or corroded battery terminals.</li>
<li><b>The battery itself,</b> if it is worn out.</li>
</ul>
<h2>Is it the battery or the alternator?</h2>
<div class="tablewrap"><table><thead><tr><th scope="col">What you see</th><th scope="col">Points toward</th></tr></thead><tbody>
<tr><td>Battery light on while driving, lights dimming, a squeal from the belt</td><td>Alternator or its belt</td></tr>
<tr><td>Starts with a jump, then dies soon after</td><td>Alternator</td></tr>
<tr><td>Slow cranking, corroded terminals, a bulging case, or a battery over about 3 to 5 years old</td><td>Battery</td></tr>
</tbody></table></div>
<p>These are clues, not proof. Have the battery and the charging system tested before you buy either one. <b>Don't jump-start or handle a battery that is bulging, cracked or leaking.</b> Get help.</p>
<h2>If there's a code too</h2>
<p><a href="codes.html#P0562">P0562</a> means the car's electrical supply is reading low. It fits a charging fault but doesn't say which part.</p>`,
  checks: ['Once you\'re stopped, engine off', ['Keep hands, hair and clothing clear of belts and fans, and let the engine cool', 'Is the drive belt there, and is it tight?', 'Are both battery terminals tight, and free of white or green crust?', 'How old is the battery? The date is often on a label', 'Have the battery and alternator tested', 'If the belt is broken, don\'t restart the engine. Have the car towed']],
  related: ['car-overheating', 'dashboard-warning-lights', 'oil-pressure-light'], src: ['hoOil', 'accord', 'hyLights', 'mzCharge', 'cars', 'aaaAlt'] },

{ file: 'oil-pressure-light.html', nav: 'Oil pressure light', crumb, checked, title: 'Oil pressure light on? Stop, then check this | Car Dx',
  desc: 'An oil pressure light can mean the engine is about to be damaged. How to stop, check the oil and decide whether it is safe to restart.',
  h1: 'Oil pressure light: stop, then check the oil',
  lead: 'Oil may not be reaching the engine\'s moving parts. This is not a reminder to change the oil.',
  now: ['The short answer', 'Pull over as soon as it\'s safe and switch the engine off. Wait a few minutes, check the oil and top it up if it\'s low. If the light stays on after you restart, switch off again and have the car towed.'],
  body: `
<h2>What to do, step by step</h2>
<p>These steps follow Honda's manual. Hyundai's are much the same.</p>
<ol class="howto">
<li><b>Park on level ground</b> in a safe place, right away.</li>
<li><b>Switch the engine off</b> and leave it for about three minutes, so the oil drains back down.</li>
<li><b>Open the hood and check the oil.</b> Pull the dipstick, wipe it, push it fully in, then pull it out and read it. Parts near it can be hot.</li>
<li><b>If it's low, add oil</b> of the grade your owner's manual names, a little at a time.</li>
<li><b>Start the engine and watch the light.</b> If it hasn't gone out within 10 seconds, switch off immediately and call for repairs.</li>
</ol>
<div class="callout"><p><b>Oil level fine, light still on?</b> Don't drive it to find out. The level tells you how much oil there is, not whether it's being pumped. Hyundai warns that driving on may cause engine failure.</p></div>
<h2>Which oil light is it?</h2>
<div class="tablewrap"><table><thead><tr><th scope="col">Light or message</th><th scope="col">What to do</th></tr></thead><tbody>
<tr><th scope="row">Oil pressure: a red oil can</th><td>Stop now and follow the steps above</td></tr>
<tr><th scope="row">Low oil level, on cars that have a separate warning</th><td>Check and top up as soon as you can. Your manual shows which symbol is which</td></tr>
<tr><th scope="row">Oil change or oil life reminder</th><td>Book a service. It counts down to maintenance and isn't a pressure warning</td></tr>
</tbody></table></div>
<h2>If it goes out after you top up</h2>
<p>The oil went somewhere. Look under the car for drips, check the level again after a short drive, and have the leak or oil use looked into soon.</p>
<h2>Can I drive a short way home?</h2>
<p>Not with the light on. Honda and Haynes both say to stop right away, and Honda says to switch off again if it doesn't go out. Have it towed.</p>`,
  checks: ['Tell the mechanic', ['When it came on: idling, cornering, braking or at speed', 'What the dipstick showed, and how much oil you added', 'When the oil was last changed, and what went in', 'Any knocking or ticking, smoke or a burning smell', 'Whether the light went out, and how quickly']],
  related: ['dashboard-warning-lights', 'car-overheating', 'battery-light'], src: ['hoOil', 'hyLights', 'haynes'] },

{ file: 'car-overheating.html', nav: 'Overheating', crumb, checked, title: 'Car overheating? What to do now, step by step | Car Dx',
  desc: 'Temperature gauge at H, or steam from the hood? When to switch off, when to let it idle, and how long to wait before opening anything.',
  h1: 'Car overheating: what to do now',
  lead: 'Pull over and park. What you do next depends on one thing: is there steam?',
  now: ['The short answer', 'Steam, or coolant running out: switch off and keep the hood shut. No steam: turn off the A/C and let it idle while you check the fan. If the fan isn\'t running, or you\'re not sure, switch off. Never open the radiator or reservoir cap while it\'s hot.'],
  body: `
<h2>Step by step</h2>
<ol class="howto">
<li><b>Pull off the road</b> as soon as it's safe. Put it in Park, set the parking brake and turn on the hazard lights.</li>
<li><b>Turn off the A/C</b> and other accessories.</li>
<li><b>Look for steam or coolant.</b> If you see either, switch the engine off and stay clear. Don't open the hood until it stops.</li>
<li><b>No steam or leak?</b> Leave the engine running, open the hood and see if the cooling fan is turning. If it isn't, switch off. Keep hands and clothing away from the fan: it can start without warning.</li>
<li><b>Look for a broken belt or a leak.</b> If you find one, switch off and call for a tow. Clear water dripping from the A/C is normal.</li>
<li><b>When the gauge comes down, switch off</b> and let everything cool completely.</li>
<li><b>Check the coolant.</b> If the reservoir is low, add the coolant your manual names, slowly and in small amounts. Kia warns that adding a lot suddenly can crack the engine.</li>
</ol>
<div class="callout"><p><b>Never open the cap on a hot engine.</b> Coolant can spray out and scald you badly. The Honda and Kia manuals don't give a time, only to wait until it's cool. AAA Club Alliance says that usually takes 40 to 60 minutes.</p></div>
<h2>Why let it idle at all?</h2>
<p>Honda and Kia say to, as long as there is no steam or leak and the fan is running, because the fan and the moving coolant carry heat away. AAA's advice is simpler: pull over and switch off, and wait at least 30 minutes before opening the hood. If you can't check the fan safely, do that.</p>
<h2>Can I drive it afterwards?</h2>
<p>Honda says to restart once it has cooled enough and watch the gauge. If it stays down, you can carry on. If it doesn't, call a dealer. Kia says to go on with caution, and to call a dealer if it happens again. Don't drive with the gauge at H: Honda warns that it may damage the engine.</p>
<p>If you lost coolant, there is a leak. Topping it up may get you to a garage, but it isn't the repair.</p>
<h2>Can I use water?</h2>
<p>Only in an emergency. Honda calls it a temporary measure, and says to have the system flushed and refilled with the proper coolant as soon as possible.</p>
<h2>Should I turn the heater on?</h2>
<p>You'll often hear this. None of the Honda, Kia, AAA or O'Reilly advice listed below asks for it. What it does ask for is stopping, with the A/C off.</p>
<h2>What can cause it</h2>
<ul>
<li><b>Low coolant,</b> usually from a leak. O'Reilly Auto Parts names this first.</li>
<li><b>A failed water pump</b> or a clogged radiator.</li>
<li><b>A cooling fan that isn't running,</b> so no air moves through the radiator when you slow down or stop.</li>
<li><b>A loose or broken drive belt</b> that no longer turns the water pump. The <a href="battery-light.html">battery light</a> may come on too.</li>
<li><b>A thermostat that won't open.</b> One stuck open does the opposite, and sets <a href="p0128.html">P0128</a>.</li>
</ul>`,
  checks: ['Tell the mechanic', ['Where it happened: slow traffic, highway, a hill or while towing', 'Whether you saw steam, and where from', 'Whether the fan was running', 'How much coolant you added, and whether it was water', 'Any puddle under the car, and its color', 'How long it was driven with the gauge high']],
  related: ['battery-light', 'p0128', 'oil-pressure-light', 'dashboard-warning-lights'], src: ['hoHeat', 'hoHeat2', 'kiaHeat', 'orHeat', 'aaaHeat', 'acgHeat', 'cars'] },

{ file: 'clear-check-engine-light.html', nav: 'Clearing the light', checked, title: 'How to clear a check engine light, and when not to | Car Dx',
  desc: 'How to turn off a check engine light, why it comes back, and how long to drive before an emissions test. Includes the New York DMV drive cycle.',
  h1: 'How to clear a check engine light, and when not to',
  lead: 'Clearing takes a minute with a scan tool. It doesn\'t fix anything, and it can make you fail an inspection.',
  now: ['The short answer', 'Read the code, fix the cause, then clear it with a scan tool. Or just drive: once the car sees the fault is gone, it can turn the light off by itself. Don\'t clear it right before an emissions test.'],
  body: `
<h2>How to clear it</h2>
<ol class="howto">
<li><b>Don't clear a blinking light.</b> See ${'<a href="check-engine-light-blinking.html">what to do about it</a>'} first.</li>
<li><b>Write down every code,</b> and the freeze-frame data if your tool shows it. Clearing erases the clues a mechanic would use.</li>
<li><b>Find and fix the cause.</b> <a href="codes.html">Look up your code</a>. If it's a loose gas cap, tightening it may be all you need.</li>
<li><b>Use the erase or clear function</b> on an OBD-II scan tool, following its instructions.</li>
<li><b>Drive normally and check again.</b> If the light returns with the same code, the cause is still there.</li>
</ol>
<h2>Does disconnecting the battery work?</h2>
<p>It can turn the light off, but it's the worse way to do it. It resets the car's self-tests just as a scan tool does, and you may lose other settings. On 2010-and-newer cars it can't erase permanent codes. Neither can a scan tool.</p>
<h2>Why you may fail inspection after clearing</h2>
<p>The car checks its own emissions parts with self-tests called readiness monitors. Clearing codes wipes the results. Until they have run again, the car reports "not ready", and a station can turn you away. How many unfinished monitors are allowed depends on the state:</p>
<div class="tablewrap"><table><thead><tr><th scope="col">State</th><th scope="col">Gasoline cars</th></tr></thead><tbody>
<tr><th scope="row">Arizona</th><td>1996 to 2000: up to two. 2001 and newer: one</td></tr>
<tr><th scope="row">New York</th><td>2001 and newer: one</td></tr>
<tr><th scope="row">California</th><td>1996 to 1999: any one. 2000 and newer: only the evaporative system. The state has said it is phasing in stricter rules</td></tr>
</tbody></table></div>
<p>California also fails 2010-and-newer cars with a permanent code, even with the light off. It ignores the code once the car has done at least 15 warm-up cycles and 200 miles since codes were last cleared.</p>
<h2>How to get the car ready again</h2>
<p>The simplest way is to drive as you normally do. California's Air Resources Board says about a week or so. If you need it sooner, New York's DMV publishes this general pattern. It doesn't suit every car, and your maker may have its own.</p>
<ol class="howto">
<li>Start with a cold engine and a half to three-quarters of a tank.</li>
<li>Idle in Drive for 2½ minutes, foot on the brake, with the A/C and rear defroster on. Then turn them off.</li>
<li>Speed up to 55 mph and hold it for 3 minutes.</li>
<li>Coast down to 20 mph without braking.</li>
<li>Speed up to 55 to 60 mph and hold it for 5 minutes.</li>
<li>Coast to a stop without braking.</li>
</ol>
<p>It usually takes two rounds, with time to cool down between them. <b>Only do this where it's safe and legal.</b> Brake whenever you need to, and never idle in a closed garage. If traffic won't allow it, a week of ordinary driving is the better choice.</p>`,
  checks: ['Before an emissions test', ['The light is off, and comes on briefly when you turn the key', 'A scan tool shows no stored or pending codes', 'The readiness monitors show complete, or within your state\'s limit', 'The battery hasn\'t been disconnected or replaced in the past week or so', 'You have checked your own state\'s current rules']],
  related: ['check-engine-light-blinking', 'evap-leak-codes', 'dashboard-warning-lights'], src: ['epa', 'ore', 'carb', 'bar', 'barNews', 'ny', 'az'] },
];
