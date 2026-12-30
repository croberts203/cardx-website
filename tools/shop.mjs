// Amazon links for car-diagnostic-tools.html and the short "Useful for these checks" lists. Used by build-codes.mjs.
// Rules: no prices (they change), say what each tool can't do, and keep links off the stop-now pages
// (blinking light, oil pressure, overheating). `asin` is an exact product; `q` is an Amazon search.
const TAG = 'cdrstudios-20';
export const DISCLOSE = 'As an Amazon Associate I earn from qualifying purchases.';
const url = (t) => t.asin ? `https://www.amazon.com/dp/${t.asin}?tag=${TAG}` : `https://www.amazon.com/s?k=${encodeURIComponent(t.q).replace(/%20/g, '+')}&amp;tag=${TAG}`;
export const T = {
  veepeak: { asin: 'B073XKQQQW', name: 'Veepeak OBDCheck BLE adapter', what: 'Plugs into the port under the dash and sends codes and live readings to a phone app. It connects to an iPhone over Bluetooth LE, and to Android as well.', not: 'It does nothing without an app. Connect from inside the app, not in the phone\'s Bluetooth settings.' },
  cx: { asin: 'B08NFLL3NT', name: 'OBDLink CX adapter', what: 'A Bluetooth LE adapter for iPhone and Android with a sleep mode, so it can stay plugged in. It comes with OBDLink\'s own app for codes and live data.', not: 'The listing is written around coding BMW and Mini cars with a separate paid app. You don\'t need that app to read codes.' },
  ad410: { asin: 'B071FSNL73', name: 'ANCEL AD410 code reader', what: 'A handheld reader with its own screen, no phone needed. It reads and clears codes and shows live data, freeze-frame data and inspection readiness.', not: 'It covers engine and emissions codes. Don\'t expect it to read airbag or ABS faults.' },
  al319: { asin: 'B007XE8C74', name: 'Autel AutoLink AL319 code reader', what: 'Another handheld for 1996-and-newer cars. It reads live data and freeze frames, and has lights that show whether the car is ready for an emissions test.', not: 'Also engine and emissions only.' },
  meter: { asin: 'B0B57L9FNL', name: 'Klein Tools MM325 multimeter', what: 'Measures battery voltage, and checks fuses, wiring and connections for a break.', not: 'It shows voltage, not how strong the battery is under load. A battery tester does that.' },
  batt: { asin: 'B01M0ARG3X', name: 'ANCEL BA101 battery tester', what: 'Clips to a 12-volt battery and tests the battery, cranking and charging. That helps separate a tired battery from a failing alternator.', not: 'For 12-volt batteries only, never a hybrid or electric car\'s high-voltage battery.' },
  gauge: { q: 'JACO ElitePro tire pressure gauge 100 psi', name: 'Tire pressure gauge', what: 'A low tire can look fine, so measure it. Any gauge that covers your door-sticker pressure will do.' },
  pump: { q: 'portable tire inflator 12V car', name: 'Portable tire inflator', what: 'Tops up a low tire at home, so you can fill it while it\'s cold.', not: 'It can\'t fix a leak, and it shouldn\'t be used to keep driving on a damaged tire.' },
  maf: { asin: 'B0DM2JFBLP', name: 'CRC mass air flow sensor cleaner', what: 'Made for the sensor that measures air entering the engine, which can cause lean codes when it\'s dirty.', not: 'Use only a cleaner made for this sensor. Work with the engine off, don\'t touch the sensing element, and let it dry fully before you start the car.' },
  cap: { q: 'gas cap replacement', name: 'Gas cap', what: 'The cheapest fix for a fuel-vapor leak code, if the cap\'s seal is cracked or it no longer clicks.', not: 'It has to be made for your car. Set your year, make and model on Amazon first.' },
  lamp: { q: 'rechargeable magnetic LED work light mechanic', name: 'Work light', what: 'Helps you see split hoses, rust at the filler neck and leaks.' },
};
const link = (t) => `<a href="${url(t)}" rel="sponsored nofollow noopener" target="_blank" aria-label="${t.name} on Amazon, paid link, opens in a new tab">${t.asin ? 'See it on Amazon' : 'Search Amazon'}</a>`;
const item = (k) => { const t = T[k]; return `<li><b>${t.name}</b><span>${t.what}</span>${t.not ? `<span class="warn">${t.not}</span>` : ''}<span class="buy">${link(t)} <small>Paid link</small></span></li>`; };
export const list = (keys) => `<ul class="tools">\n${keys.map(item).join('\n')}\n</ul>`;
// Short lists shown after the checklist on these pages.
const ON = {
  'p0171.html': ['ad410', 'maf', 'lamp'], 'p0420.html': ['ad410'], 'p0300.html': ['ad410'], 'p0128.html': ['ad410'],
  'evap-leak-codes.html': ['cap', 'lamp'], 'battery-light.html': ['batt', 'meter'], 'tire-pressure-light.html': ['gauge', 'pump'],
  'clear-check-engine-light.html': ['ad410', 'veepeak'],
};
const FREE = { 'battery-light.html': 'Many parts stores will also test a battery for free, so ask before you buy.', 'tire-pressure-light.html': '', 'evap-leak-codes.html': '' };
export const block = (file) => !ON[file] ? '' : `    <h2 class="noprint">Useful for these checks</h2>
    <div class="noprint">
    <p class="meta">${DISCLOSE} You pay the same price. ${FREE[file] ?? 'Many parts stores will also read a code for free, so ask before you buy.'}</p>
${list(ON[file])}
    <p><a href="car-diagnostic-tools.html">All the tools, and what each one can't do</a></p>
    </div>
`;
export const page = {
  file: 'car-diagnostic-tools.html', nav: 'Tools', shop: true, checked: 'December 30, 2026',
  title: 'Car diagnostic tools: what to buy, and what each one can\'t do | Car Dx',
  desc: 'Bluetooth OBD2 adapters that work with an iPhone, code readers with a screen, battery testers and more. What each one tells you, and its limits.',
  h1: 'Car diagnostic tools worth having',
  lead: 'Start with something that reads codes. Add the rest only when a check calls for it.',
  now: ['The short answer', 'Want it on your phone? Get a Bluetooth LE adapter. Want a screen of its own? Get a handheld reader. You don\'t need both.'],
  body: `
<p><b>${DISCLOSE}</b> The links below are paid links, and you pay the same price. Prices change through the day, so they're shown on Amazon only.</p>
<p>We chose these from what the makers publish and haven't tested them ourselves. Car Dx isn't tied to any brand. Many parts stores will read a code for free, so ask before you buy.</p>
<h2>Adapters for your phone</h2>
<p>An iPhone needs an adapter with <b>Bluetooth LE</b> or Wi-Fi. The cheapest ones often have only classic Bluetooth, which iPhones can't use for this.</p>
${list(['veepeak', 'cx'])}
<h2>Code readers with their own screen</h2>
${list(['ad410', 'al319'])}
<h2>Battery and charging</h2>
${list(['batt', 'meter'])}
<h2>Tires</h2>
${list(['gauge', 'pump'])}
<h2>For lean and fuel-vapor codes</h2>
${list(['maf', 'cap', 'lamp'])}
<h2>What not to buy yet</h2>
<ul>
<li><b>A catalytic converter</b> because of a P0420 code. <a href="p0420.html">Check the cheaper causes first</a>, and check your warranty.</li>
<li><b>An oxygen sensor</b> because of a P0171 code. <a href="p0171.html">Look for an air leak first</a>.</li>
<li><b>Any part,</b> until a check points to it. A code says what the car noticed, not what broke.</li>
</ul>`,
  checks: ['Before you order', ['Is your car a 1996 or newer model sold in the US? Older cars don\'t have the standard port', 'Do you know where the port is? It\'s usually under the dashboard on the driver\'s side', 'For an adapter: does the listing say Bluetooth LE, BLE or Wi-Fi, if you have an iPhone?', 'For a part: have you entered your exact year, make, model and engine?']],
  related: ['p0171', 'evap-leak-codes', 'battery-light', 'tire-pressure-light', 'clear-check-engine-light'], src: ['tVee', 'tObd', 'tAutel', 'tFree'],
};
export const sources = {
  tFree: ["O'Reilly Auto Parts: free code reading", 'https://www.oreillyauto.com/store-services/free-check-engine-light-diagnostic-testing'],
  tVee: ['Veepeak: OBDCheck BLE', 'https://veepeak.com/products/obdcheck-ble'],
  tObd: ['OBD Auto Doctor: adapters that work with iPhone', 'https://www.obdautodoctor.com/obd-adapters/'],
  tAutel: ['Autel: AutoLink AL319', 'https://www.autel.com/mk1/3239.jhtml'],
};
