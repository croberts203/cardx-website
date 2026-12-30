// Builds the in-depth code pages (p0420.html and friends), check-engine-light-blinking.html and sitemap.xml.
// The dashboard-light pages have their text in tools/lights.mjs.
// Run: node tools/build-codes.mjs      Edit the text here, never in the generated pages.
import { writeFileSync } from 'node:fs';
import { pages as lightPages, sources as lightSources } from './lights.mjs';
import { page as shopPage, sources as shopSources, block as shopBlock, DISCLOSE } from './shop.mjs';
const BASE = 'https://croberts203.github.io/cardx-website/';
const S = {
  epa: ['EPA: On-board diagnostics fact sheet', 'https://19january2021snapshot.epa.gov/sites/static/files/2013-08/documents/420f02016.pdf'],
  epaw: ['EPA: Emissions warranties', 'https://19january2021snapshot.epa.gov/sites/static/files/2013-08/documents/420f09048.pdf'],
  carbw: ['California Air Resources Board: warranty periods', 'https://ww2.arb.ca.gov/resources/fact-sheets/california-vehicle-and-emissions-warranty-periods'],
  ore: ['Oregon DEQ', 'https://www.oregon.gov/deq/Vehicle-Inspection/Pages/OBD.aspx'],
  de: ['Delaware DMV trouble code list', 'https://www.dmv.de.gov/vehicleservices/inspections/pdfs/dtc_list.pdf'],
  vspReal: ['Vehicle Service Pros: The real cause of P0420/P0430', 'https://www.vehicleservicepros.com/service-repair/article/21249459/the-real-cause-of-p0420-p0430-dtcs'],
  vspCat: ['Vehicle Service Pros: Chasing down cat codes', 'https://www.vehicleservicepros.com/service-repair/the-garage/article/21182460/chasing-down-cat-codes'],
  motorCat: ['Motor: Spare the cat (PDF)', 'https://motor.com/magazine/pdfs/032011_02.pdf'],
  kbb420: ['Kelley Blue Book: P0420', 'https://www.kbb.com/obd-ii/p0420'],
  haynes: ['Haynes: P0420', 'https://haynes.com/en-gb/tips-tutorials/how-diagnose-and-repair-fault-code-p0420'],
  aaMis: ['AA1Car: Random misfires', 'https://www.aa1car.com/random-misfire/'],
  samMis: ['Samarins: P0300 to P0308', 'https://www.samarins.com/diagnose/p0301.html'],
  orMis: ["O'Reilly Auto Parts: P0300", 'https://www.oreillyauto.com/how-to-hub/check-engine-light-code-p0300-random-or-multiple-cylinder-misfire-detected'],
  kbb300: ['Kelley Blue Book: P0300', 'https://www.kbb.com/obd-ii/p0300'],
  aaLean: ['AA1Car: Lean codes (Ford)', 'https://www.aa1car.com/library/ford_lean_codes.htm'],
  samLean: ['Samarins: P0171', 'https://samarins.com/diagnose/p0171.html'],
  orLean: ["O'Reilly Auto Parts: P0171 and P0174", 'https://www.oreillyauto.com/how-to-hub/check-engine-light-code-p0171-and-p0174-fuel-trim-system-lean'],
  star: ['FCA service bulletin on EVAP leaks, via NHTSA (PDF)', 'https://static.nhtsa.gov/odi/tsbs/2020/MC-10175692-9999.pdf'],
  motorEvap: ['Motor: Vapor trails (PDF)', 'https://www.motor.com/wp-content/uploads/Vapor-Trails-Finding-Fixing-Evaporative-System-Faults-Feb-2006.pdf'],
  vspEvap: ['Vehicle Service Pros: Diagnosing P0455', 'https://www.vehicleservicepros.com/service-repair/diagnostics-and-drivability/article/10829043/real-world-evap-how-to-diagnose-a-p0455-code'],
  snap: ['Snap-on: EVAP system operation', 'https://www.snapon.com/EN/US/Diagnostics/News-Center/Technical-Focus-Archive/EVAP-system-operation'],
  aaa: ['AAA Club Alliance: topping off', 'https://cluballiance.aaa.com/the-extra-mile/advice/car/seo-should-you-really-top-off-your-gas-tank'],
  sam128: ['Samarins: P0128', 'https://www.samarins.com/diagnose/p0128.html'],
  or128: ["O'Reilly Auto Parts: P0128", 'https://www.oreillyauto.com/how-to-hub/check-engine-light-code-p0128-coolant-temperature-below-thermostat'],
  volvo: ['Volvo Trucks bulletin, via NHTSA (PDF)', 'https://static.nhtsa.gov/odi/tsbs/2018/MC-10142815-9999.pdf'],
  honda: ["Honda owner's manual", 'https://techinfo.honda.com/rjanisis/pubs/OM/AH/A3BM2626IOM/enu/details/6616365d8a0bc2-77025122.html'],
  kia: ["Kia owner's manual", 'https://ownersmanual.kia.com/full_webhelp/SK3/2024/en_US/topics/t00537.html'],
  orCel: ["O'Reilly Auto Parts: check engine light", 'https://www.oreillyauto.com/how-to-hub/engine/check-engine-light'],
  kbbCel: ['Kelley Blue Book: check engine light', 'https://www.kbb.com/car-advice/why-is-my-check-engine-light-on'],
};
const blink = '<a href="check-engine-light-blinking.html">what to do about a blinking light</a>';
const pages = [
{ file: 'check-engine-light-blinking.html', nav: 'Blinking light', title: 'Check engine light blinking? What to do now | Car Dx',
  desc: 'A blinking check engine light usually means a severe misfire that can ruin the catalytic converter. What to do in the next few minutes, and what to check after.',
  h1: 'Check engine light blinking? What to do now',
  lead: 'Ease off, get somewhere safe and switch off. A blinking light is the one check-engine warning not to put off.',
  now: ['The short answer', 'It usually means the engine is misfiring badly enough to damage the catalytic converter. Don\'t keep driving as normal. If you can, have the car towed or fixed where it is.'],
  body: `
<h2>In the next few minutes</h2>
<ol class="howto">
<li><b>Slow down gently.</b> No hard acceleration, high speed or towing. Those are what the EPA says to avoid.</li>
<li><b>Pull over when it's safe</b> and turn the engine off.</li>
<li><b>Look for other trouble.</b> If the temperature or oil-pressure light is on, or you smell fuel, don't restart it. Get help.</li>
<li><b>Get the code read</b> before anything is cleared. ${'<a href="p0300.html">P0300 to P0308</a>'} are the misfire codes.</li>
</ol>
<h2>Can I drive with it blinking?</h2>
<p>The sources don't fully agree, so here is what each one says. Three of the four say not to, or discourage it.</p>
<div class="tablewrap"><table><thead><tr><th scope="col">Source</th><th scope="col">Advice on a blinking light</th></tr></thead><tbody>
<tr><th scope="row">Kelley Blue Book</th><td>Don't drive. Turn the engine off as soon as it's safe to leave the road.</td></tr>
<tr><th scope="row">O'Reilly Auto Parts</th><td>Pull over safely and turn the engine off immediately.</td></tr>
<tr><th scope="row">Oregon DEQ</th><td>Driving is discouraged until it's repaired.</td></tr>
<tr><th scope="row">EPA</th><td>You can still drive safely, but keep it short, and avoid high speed and extra weight. Fix it as soon as possible.</td></tr>
</tbody></table></div>
<h2>Why it blinks</h2>
<p>In a misfire, a cylinder doesn't burn its fuel properly. The unburned gasoline goes down the exhaust, where it can overheat and melt the catalytic converter. The computer blinks the light when misfires are frequent enough to threaten that. If it stops blinking and stays on, have it checked soon: the misfire may come back under load.</p>
<h2>Blinking or steady?</h2>
<div class="tablewrap"><table><thead><tr><th scope="col">Light</th><th scope="col">What it means</th><th scope="col">What to do</th></tr></thead><tbody>
<tr><th scope="row">Blinking</th><td>A severe problem is happening now, usually a misfire</td><td>Stop when it's safe</td></tr>
<tr><th scope="row">Steady</th><td>The car has detected a fault, often in emissions or fuel use</td><td>Have it checked soon. Look at the gas cap first</td></tr>
</tbody></table></div>
<p>A loose gas cap can cause a steady light. It isn't an explanation for a blinking one.</p>`,
  checks: ['Tell the mechanic', ['When it started: idling, accelerating, cold start, rain, or just after a fill-up', 'Whether the engine shook, hesitated or lost power', 'Any smell of fuel or rotten eggs, and any other warning lights', 'The code, and its freeze-frame data if your reader shows it', 'Recent work, such as spark plugs, coils or anything that disturbed the intake hoses']],
  related: ['p0300', 'p0420', 'p0171'], src: ['epa', 'ore', 'kbbCel', 'orCel', 'samMis', 'aaMis'] },

{ file: 'p0420.html', code: 'P0420', nav: 'P0420 and P0430', title: 'P0420 code: what it means and what to check first | Car Dx',
  desc: 'P0420 and P0430 mean the catalytic converter tested below its limit. Often something else is to blame. What to check before you pay for a converter.',
  h1: 'P0420 and P0430: catalytic converter efficiency',
  lead: 'The converter tested below its limit. That isn\'t proof that the converter is what failed, so check the cheaper causes first.',
  now: ['The short answer', 'P0420 is bank 1, the side of the engine with cylinder 1. P0430 is the same fault on bank 2. Fix any other codes and any exhaust leak, let the car rerun its test, and only then think about a converter.'],
  body: `
<h2>What the car noticed</h2>
<p>The computer doesn't measure your exhaust gases. It compares two oxygen sensors, one before the converter and one after. When the converter works, the rear sensor stays fairly steady. When the rear sensor starts swinging like the front one, the computer judges the converter weak. On many cars it has to fail the test twice in a row before the light comes on.</p>
<p>So anything that upsets those sensors, or sends the converter a bad mixture, can set the code.</p>
<h2>What can set it</h2>
<ul>
<li><b>A misfire, or a rich or lean mixture.</b> These also kill good converters.</li>
<li><b>An exhaust leak</b> near the sensors, which skews their reading.</li>
<li><b>An oxygen sensor or its wiring.</b></li>
<li><b>Oil or coolant getting into the exhaust</b> and coating the converter.</li>
<li><b>A coolant temperature sensor</b> reading wrong, leaking injectors or high fuel pressure.</li>
<li><b>Outdated software.</b> Some cars are fixed by an update from the maker.</li>
<li><b>A converter that really is worn out,</b> melted or broken.</li>
</ul>
<p>Sources disagree on which is most common. Kelley Blue Book says the converter. Haynes says an oxygen sensor. Vehicle Service Pros, written for repair shops, says many of these codes are corrected without replacing the converter.</p>
<h2>Can I keep driving?</h2>
<p>If the light is blinking, no: see ${blink}. If it's steady, the car may feel normal, but Kelley Blue Book warns that driving on can damage the converter further. A loss of power, or a car that won't go above about 30 to 40 mph, can mean the exhaust is blocked. Have that looked at right away.</p>
<h2>Check your warranty before you pay</h2>
<p>Federal law covers the catalytic converter for the first <b>8 years or 80,000 miles</b>, whichever comes first, on 1995-and-newer cars. Coverage differs for heavier trucks, and it can be refused for misuse, tampering or poor maintenance. California requires longer cover on some low-emission models. Ask a dealer for your make.</p>`,
  checks: ['Check in this order', ['Read every code and write them down, with the freeze-frame data. Don\'t clear anything yet', 'Fix other codes first, above all misfires (P0300 to P0308) and lean or rich codes (P0171 to P0175)', 'Ask a dealer or shop whether there is a service bulletin or software update for this code on your car', 'Look and listen for exhaust leaks ahead of and around the sensors', 'Compare the front and rear oxygen sensors on live data at a steady engine speed. A rear sensor that copies the front points to the converter', 'Drive until the car has rerun its catalyst test, then see if the code is back', 'If the converter has failed, find out what killed it, or the new one may go the same way']],
  after: '<p>If you do need one, be careful with the cheapest replacements. Vehicle Service Pros calls them a common mistake, because the light can come back.</p>',
  related: ['p0300', 'p0171', 'check-engine-light-blinking'], src: ['de', 'vspReal', 'vspCat', 'motorCat', 'kbb420', 'haynes', 'epaw', 'carbw'] },

{ file: 'p0171.html', code: 'P0171', nav: 'P0171 and P0174', title: 'P0171 and P0174 codes: system too lean, causes and checks | Car Dx',
  desc: 'P0171 and P0174 mean too much air or too little fuel. Use two fuel-trim readings to tell a vacuum leak from a fuel or air-sensor problem.',
  h1: 'P0171 and P0174: system too lean',
  lead: 'The engine is getting too much air or too little fuel. Two readings from a cheap scan tool can narrow down which.',
  now: ['The short answer', 'P0171 is bank 1, the side with cylinder 1. P0174 is bank 2. Start with loose or cracked intake hoses, then the mass air flow sensor, then fuel pressure. Don\'t start by buying an oxygen sensor.'],
  body: `
<h2>What the car noticed</h2>
<p>The computer constantly adds or removes a little fuel to keep the mixture right. That correction is called fuel trim. When it has to keep adding fuel and runs out of room, typically at around +25%, it sets this code.</p>
<h2>Fuel-trim helper</h2>
<p>With the engine warm, read short-term and long-term fuel trim for the bank in question. Add the two together. Do it at idle, then again holding about 2,500 rpm in Park or Neutral, outdoors, with the parking brake on.</p>
<form class="lookup trim" id="trim" novalidate>
<label for="idle">Total trim at idle (%)</label><input id="idle" type="text" inputmode="text" autocomplete="off" maxlength="6" placeholder="+22">
<label for="rev">Total trim at 2,500 rpm (%)</label><input id="rev" type="text" inputmode="text" autocomplete="off" maxlength="6" placeholder="+5">
<button class="btn" type="submit">What does it suggest?</button>
<div class="result" id="trimout" role="status" aria-live="polite"></div>
</form>
<h2>What can set it</h2>
<ul>
<li><b>Air getting in after the air sensor:</b> a cracked intake boot, a split vacuum or PCV hose, or a leaking intake gasket. You may hear a hiss.</li>
<li><b>A dirty or faulty mass air flow sensor</b> that under-reports the air.</li>
<li><b>Not enough fuel:</b> a weak pump, a clogged filter or dirty injectors.</li>
<li><b>A purge valve or EGR valve</b> stuck open.</li>
<li><b>Less often:</b> a faulty oxygen sensor, a clogged converter or outdated software.</li>
</ul>
<h2>What you might feel</h2>
<p>Rough idle, stalling at stops, hesitation when you speed up, hard starting, or knocking under load. Or nothing at all.</p>
<h2>Can I keep driving?</h2>
<p>O'Reilly Auto Parts recommends not driving until it's diagnosed, and Samarins says a lean engine burns hotter and can be damaged over time. If the light is blinking, see ${blink}.</p>`,
  checks: ['Check in this order', ['Engine off: is the air filter box closed, and is the intake boot free of cracks?', 'Check that every vacuum and PCV hose is connected and not split', 'Engine warm: write down fuel trim at idle and at 2,500 rpm, and use the helper above', 'If it points to a leak, have the intake smoke-tested. Never spray anything flammable around a running engine', 'If it points to air measurement or fuel, check the mass air flow sensor, then have fuel pressure tested', 'If both P0171 and P0174 are set, look first at what both banks share: the air sensor, main intake hoses and fuel supply']],
  after: '', script: `
{
  const num = (id) => { const t = document.getElementById(id).value.replace(/[%\\s]/g, '').replace(/[−–]/g, '-').replace(',', '.'); return /^[+-]?\\d+(\\.\\d+)?$/.test(t) ? parseFloat(t) : NaN; };
  const out = document.getElementById('trimout');
  const say = (a, c) => { const b = document.createElement('b'), p = document.createElement('p'); b.textContent = a; p.textContent = c; out.replaceChildren(b, p); };
  document.getElementById('trim').addEventListener('submit', (e) => {
    e.preventDefault();
    const i = num('idle'), r = num('rev');
    if (isNaN(i) || isNaN(r) || Math.abs(i) > 100 || Math.abs(r) > 100) return say('Enter both readings as numbers.', 'For example +22 at idle and +5 at 2,500 rpm.');
    if (i < -10 || r < -10) return say('That is rich, not lean.', 'A trim well below zero means the computer is removing fuel. That goes with P0172 or P0175, not this code. Check you have the right bank.');
    if (i > 10 && r <= 10) return say('This pattern points to a vacuum leak.', 'High at idle and falling as the engine speeds up suggests air leaking in. Check the hoses, intake boot and gaskets first.');
    if (i <= 10 && r > 10) return say('This pattern points to air measurement or fuel supply.', 'Fine at idle but high at speed suggests the mass air flow sensor, low fuel pressure or a clogged catalytic converter.');
    if (i > 10 && r > 10) return say(i - r >= 5 ? 'High at both, but better at speed.' : 'High at both speeds.', i - r >= 5 ? 'The drop suggests a vacuum leak, but a second cause is possible. Check hoses first, then the mass air flow sensor and fuel pressure.' : 'This does not single out one cause. Check hoses, then the mass air flow sensor, then fuel pressure.');
    say('Neither reading is far off right now.', 'The fault may come and go, or the trims may have been reset when codes were cleared. Drive for a few days and read them again.');
  });
}`,
  note: 'The helper treats a total above 10% as high, the level Vehicle Service Pros uses as a sign of a problem. It gives a direction to look, not a diagnosis.',
  related: ['p0300', 'p0420', 'evap-leak-codes'], src: ['de', 'samLean', 'aaLean', 'orLean', 'vspCat'] },

{ file: 'p0300.html', code: 'P0300', nav: 'P0300 to P0308', title: 'P0300 code and P0301 to P0308: misfire causes and checks | Car Dx',
  desc: 'P0300 is a random misfire. P0301 to P0308 name the cylinder. How to find the cause, including the coil-swap test, before you buy parts.',
  h1: 'P0300 to P0308: engine misfire',
  lead: 'One or more cylinders aren\'t burning their fuel properly. Whether the code names a cylinder tells you where to start.',
  now: ['The short answer', 'If the light is blinking, stop when it\'s safe. If the code names one cylinder, suspect that cylinder\'s coil, plug or injector. If it\'s P0300, suspect something all the cylinders share, such as a vacuum leak or low fuel pressure.'],
  body: `
<h2>What the number tells you</h2>
<div class="tablewrap"><table><thead><tr><th scope="col">Code</th><th scope="col">Meaning</th><th scope="col">Look first at</th></tr></thead><tbody>
<tr><th scope="row">P0300</th><td>Misfires in more than one cylinder, or at random</td><td>Vacuum leaks, EGR valve, fuel quality and pressure</td></tr>
<tr><th scope="row">P0301</th><td>Cylinder 1 is misfiring</td><td rowspan="4">That cylinder's coil, spark plug and injector, then its compression</td></tr>
<tr><th scope="row">P0302</th><td>Cylinder 2 is misfiring</td></tr>
<tr><th scope="row">P0303</th><td>Cylinder 3 is misfiring</td></tr>
<tr><th scope="row">P0304</th><td>Cylinder 4 is misfiring</td></tr>
</tbody></table></div>
<p>The pattern carries on for engines with more cylinders. Cylinder numbering differs between engines, so look up yours before you take anything apart.</p>
<h2>What the car noticed</h2>
<p>The computer watches the crankshaft's speed. Each firing gives it a small push, so a missing push shows up as a stumble. AA1Car says the code usually isn't set until misfires pass about 2%, so an engine can feel rough before the light comes on.</p>
<h2>What can set it</h2>
<ul>
<li><b>Spark:</b> a failed ignition coil, or worn or fouled plugs. Samarins calls a failed coil the most common cause. Kelley Blue Book says plugs.</li>
<li><b>Air:</b> a vacuum leak, or an EGR or purge valve stuck open.</li>
<li><b>Fuel:</b> a bad injector, low fuel pressure or bad gasoline.</li>
<li><b>Mechanical:</b> low compression, a valve problem, a leaking head gasket or wrong timing.</li>
</ul>
<h2>The coil-swap test</h2>
<p>This works on engines with a separate coil for each cylinder. With the engine off and cool, swap the coil from the misfiring cylinder with one from a good cylinder. Drive gently and read the code again. If the misfire moves with the coil, the coil is bad. If it stays put, check that cylinder's plug and injector, then its compression. Follow the repair manual for your car. Ignition systems carry high voltage, so never pull a coil or plug wire with the engine running.</p>
<h2>Can I keep driving?</h2>
<p>With a blinking light, no: see ${blink}. With a steady light, O'Reilly Auto Parts still recommends not driving until it's diagnosed, and Kelley Blue Book says a tow may be the safest option. Unburned fuel can melt the catalytic converter, which costs far more than a coil.</p>`,
  checks: ['Check in this order', ['Write down every code and the freeze-frame data. Fix a lean code such as P0171 first, since it can cause misfires', 'Ask whether there is a service bulletin for your car', 'One cylinder named: swap the coil, then inspect that plug', 'Several cylinders: check intake hoses for leaks, then the EGR and purge valves', 'Have fuel pressure and the injectors tested', 'Have compression tested if the misfire remains', 'After the repair, check for P0420 or P0430, in case the converter was damaged']],
  related: ['check-engine-light-blinking', 'p0171', 'p0420'], src: ['de', 'samMis', 'aaMis', 'orMis', 'kbb300'] },

{ file: 'evap-leak-codes.html', code: 'P0455', nav: 'P0455, P0442, P0456 and P0457', title: 'P0455, P0442, P0456 and P0457: EVAP leak codes and the gas cap | Car Dx',
  desc: 'P0455, P0442, P0456 and P0457 mean fuel vapor may be leaking. Start with the gas cap. What each code means and what to check next.',
  h1: 'P0455, P0442, P0456 and P0457: fuel-vapor leaks',
  lead: 'The system that traps gasoline vapor failed its leak test. Start with the gas cap: it costs nothing to check.',
  now: ['The short answer', 'Tighten the gas cap until it clicks, look at its seal, and drive normally for a few trips. If the light stays on, the leak is somewhere else and usually needs a smoke test to find.'],
  body: `
<h2>What each code means</h2>
<div class="tablewrap"><table><thead><tr><th scope="col">Code</th><th scope="col">What it reports</th></tr></thead><tbody>
<tr><th scope="row">P0455</th><td>Large leak</td></tr>
<tr><th scope="row">P0442</th><td>Small leak</td></tr>
<tr><th scope="row">P0456</th><td>Very small leak</td></tr>
<tr><th scope="row">P0457</th><td>Fuel cap loose or missing</td></tr>
<tr><th scope="row">P0441</th><td>Vapor isn't flowing to the engine as expected. Not necessarily a leak</td></tr>
<tr><th scope="row">P0446</th><td>An electrical fault in the vent control. Not necessarily a leak</td></tr>
</tbody></table></div>
<p>"Large" and "small" are the computer's estimate. Vehicle Service Pros points out that P0455 really means the system couldn't reach the vacuum it wanted, and a vent valve or a pressure sensor can cause that too.</p>
<h2>How small is small?</h2>
<p>Too small to see. In a 2006 article, Motor magazine gave the federal standard as detecting holes over 0.040 inch, and California's as 0.020 inch.</p>
<h2>What can set it</h2>
<ul>
<li><b>The gas cap:</b> loose, missing, cracked, or with a worn seal.</li>
<li><b>The filler neck:</b> rust, gouges or chipped paint where the cap seals.</li>
<li><b>The purge or vent valve.</b> Snap-on lists leaking purge valves and contaminated vent valves as the most common causes.</li>
<li><b>Hoses, the charcoal canister, the tank</b> or the tank's pressure sensor.</li>
</ul>
<h2>Can I keep driving?</h2>
<p>With a steady light and no other symptoms, follow the EPA's general advice and have it serviced soon. <b>If you smell gasoline, treat it as a fuel leak:</b> park outside, away from flames and sparks, and get help.</p>
<h2>Don't top off the tank</h2>
<p>AAA Club Alliance says fuel added after the pump clicks off can flood the charcoal canister, which is meant to hold vapor, not liquid. That can lead to a check-engine light and a costly repair.</p>`,
  checks: ['Check in this order', ['Is the gas cap there, and tight? Many click when they\'re fully on', 'Look at the cap\'s rubber seal for cracks, and at the filler neck for rust or gouges', 'Replace a doubtful cap with one made for your car', 'Drive normally. The light can go off by itself after several trips', 'Still on? Ask for a smoke test, and for the purge and vent valves to be checked', 'Tell the shop that you tightened or changed the cap, and bring the old one. The original cap may have been the leak']],
  after: '<p>Mechanics are told the opposite about the cap: leave it alone until testing is done, so the evidence isn\'t lost. That\'s why it helps to tell them what you touched.</p>',
  related: ['p0171', 'p0420', 'p0128'], src: ['de', 'epa', 'ore', 'snap', 'vspEvap', 'motorEvap', 'star', 'aaa'] },

{ file: 'p0128.html', code: 'P0128', nav: 'P0128', title: 'P0128 code: thermostat or low coolant? What to check | Car Dx',
  desc: 'P0128 means the engine is warming up too slowly. Usually a thermostat stuck open, but check the coolant level first, with the engine cold.',
  h1: 'P0128: engine warming up too slowly',
  lead: 'The coolant isn\'t reaching its normal temperature. That often means a thermostat stuck open, but check the coolant level first.',
  now: ['The short answer', 'With the engine cold, check the coolant level. If it\'s low, find out why before you do anything else. If it\'s full, a thermostat that isn\'t closing is the likely cause.'],
  body: `
<h2>What the car noticed</h2>
<p>The full name is Coolant Temperature Below Thermostat Regulating Temperature. The thermostat stays shut while the engine is cold, so it warms up quickly. If it sticks open, coolant flows through the radiator too soon and the engine takes too long to warm up, or never gets there.</p>
<h2>What can set it</h2>
<ul>
<li><b>A thermostat</b> stuck open, or slow to close.</li>
<li><b>Low coolant.</b></li>
<li><b>The coolant temperature sensor</b> or its connector.</li>
<li><b>A radiator fan that never switches off.</b></li>
<li><b>The intake air temperature sensor.</b></li>
<li><b>Software.</b> Some makers have fixed false codes with an update. Volvo Trucks did for certain 2016 engines.</li>
</ul>
<h2>What you might feel</h2>
<p>A heater that blows lukewarm air, a temperature gauge that stays low or drops on the highway, and worse gas mileage. Some cars show nothing but the light, and it may come and go in cold weather.</p>
<h2>Can I keep driving?</h2>
<p>O'Reilly Auto Parts recommends not driving until it's diagnosed, though it says running cool isn't as critical as overheating. Samarins says that if the car runs well and the coolant is fine, it's not a huge problem, but still have it checked. <b>If the gauge climbs toward hot, stop and switch off.</b> Low coolant can turn into overheating.</p>
<div class="callout"><p><b>Never open the radiator cap on a hot engine.</b> Honda's manual warns that hot coolant can spray out and seriously scald you. Let the engine and radiator cool completely first.</p></div>`,
  checks: ['Check in this order', ['Engine cold: check the coolant level against the marks on the reservoir', 'If it\'s low, look for a leak. Top up only with the coolant your owner\'s manual names', 'Listen for a radiator fan that runs all the time, even with a cold engine', 'With a scan tool and a cold engine, coolant temperature should read close to the outside temperature', 'Drive for 10 minutes and read it again. Samarins gives 180 to 220°F (82 to 105°C) as normal', 'Ask about service bulletins and software updates for your car', 'If the level and the readings check out, the thermostat is usually replaced. It\'s hard to test in place']],
  related: ['evap-leak-codes', 'p0171', 'p0300'], src: ['or128', 'sam128', 'volvo', 'honda', 'kia'] },
];
pages.push(...lightPages, shopPage);
Object.assign(S, lightSources, shopSources);
const parent = (p) => p.crumb || ['codes.html', 'Code guide'];
const esc = (s) => s.replace(/&(?!\w+;)/g, '&amp;').replace(/"/g, '&quot;');
const by = Object.fromEntries(pages.map((p) => [p.file.replace('.html', ''), p]));
const page = (p) => `<!DOCTYPE html>
<!-- Generated by tools/build-codes.mjs. Edit that file, not this one. -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<link rel="canonical" href="${BASE}${p.file}">
<meta name="description" content="${esc(p.desc)}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Car Dx">
<meta property="og:title" content="${esc(p.h1)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${BASE}${p.file}">
<meta property="og:image" content="${BASE}share.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..800&display=swap" rel="stylesheet">
<link rel="icon" type="image/png" href="favicon.png">
<link rel="stylesheet" href="styles.css">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Car Dx', item: BASE }, { '@type': 'ListItem', position: 2, name: parent(p)[1], item: BASE + parent(p)[0] }, { '@type': 'ListItem', position: 3, name: p.nav, item: BASE + p.file }] })}</script>
</head>
<body>
<nav class="nav" aria-label="Main">
  <div class="wrap">
    <a class="brand" href="index.html" aria-label="Car Dx home">
      <svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#d7202f"/><path d="M4 18h4l2-7 3 12 2-8 2 4h2l1.5-2 1.5 2h7" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
      Car Dx
    </a>
    <a class="link hide-s" href="index.html#how">How it works</a>
    <a class="link" href="codes.html">Code guide</a>
    <a class="link hide-s" href="support.html">Support</a>
    <a class="btn" href="index.html#join">Join the beta</a>
  </div>
</nav>

<main class="band">
  <article class="wrap doc">
    <p class="crumb"><a href="${parent(p)[0]}">${parent(p)[1]}</a> / ${p.nav}</p>
    <h1>${p.h1}</h1>
    <p class="lead">${p.lead}</p>
    <div class="callout"><p><b>${p.now[0]}.</b> ${p.now[1]}</p></div>
${p.body.trim()}
    <h2>${p.checks[0]}</h2>
    <ul class="ticklist">
${p.checks[1].map((c) => `      <li><label><input type="checkbox"> <span>${c}</span></label></li>`).join('\n')}
    </ul>
    <p class="noprint"><button class="btn ghost" type="button" onclick="print()">Print this page</button></p>
${p.after || ''}
${shopBlock(p.file)}    <h2 class="noprint">Related</h2>
    <ul class="noprint">
${p.related.map((r) => `      <li><a href="${by[r].file}">${by[r].h1}</a></li>`).join('\n')}
      <li><a href="codes.html">All common codes, with a lookup</a></li>
    </ul>
    <div class="callout noprint"><p><b>About Car Dx.</b> It's an app that reads your codes, runs guided tests and ranks the likely causes. It's in testing on iPhone, and sign-ups aren't open yet. <a href="index.html">See how it works</a></p></div>
    <p class="meta">Sources: ${p.src.map((k) => `<a href="${S[k][1]}">${S[k][0]}</a>`).join(', ')}.${p.note ? ' ' + p.note : ''} General information, last checked ${p.checked || 'December 29, 2026'}. It isn't a diagnosis of your car, so follow the service information for your exact model.</p>
  </article>
</main>

<footer class="band" style="padding-block:28px">
  <div class="wrap">
    <span class="grow">© 2026 Car Dx · Not affiliated with any vehicle manufacturer.</span>
    <a href="codes.html">Code guide</a>
    <a href="car-diagnostic-tools.html">Tools</a>
    <a href="support.html">Support</a>
    <a href="privacy.html">Privacy</a>
    <span>support@cardxdiagnostics.com</span>
    <span class="assoc">${DISCLOSE}</span>
  </div>
</footer>${p.script ? `\n<script>${p.script}\n</script>` : ''}
</body>
</html>
`;
const root = new URL('../', import.meta.url);
for (const p of pages) writeFileSync(new URL(p.file, root), page(p));
const urls = ['', 'codes.html', ...pages.map((p) => p.file), 'support.html', 'privacy.html'];
writeFileSync(new URL('sitemap.xml', root), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${BASE}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`${pages.length} pages, ${urls.length} addresses in the sitemap`);
