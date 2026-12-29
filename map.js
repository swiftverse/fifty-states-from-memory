// Shared by the recording page and the replay page: turns a model's answer into states on a map.
const STATES = [["AK","Alaska",3], ["AL","Alabama",0], ["AR","Arkansas",3], ["AZ","Arizona",0], ["CA","California",4], ["CO","Colorado",2], ["CT","Connecticut",0], ["DE","Delaware",1], ["FL","Florida",1], ["GA","Georgia",4], ["HI","Hawaii",0], ["IA","Iowa",2], ["ID","Idaho",2], ["IL","Illinois",3], ["IN","Indiana",4], ["KS","Kansas",3], ["KY","Kentucky",2], ["LA","Louisiana",0], ["MA","Massachusetts",4], ["MD","Maryland",4], ["ME","Maine",4], ["MI","Michigan",1], ["MN","Minnesota",1], ["MO","Missouri",0], ["MS","Mississippi",2], ["MT","Montana",3], ["NC","North Carolina",3], ["ND","North Dakota",2], ["NE","Nebraska",4], ["NH","New Hampshire",3], ["NJ","New Jersey",2], ["NM","New Mexico",1], ["NV","Nevada",1], ["NY","New York",3], ["OH","Ohio",3], ["OK","Oklahoma",4], ["OR","Oregon",3], ["PA","Pennsylvania",0], ["RI","Rhode Island",2], ["SC","South Carolina",0], ["SD","South Dakota",0], ["TN","Tennessee",1], ["TX","Texas",2], ["UT","Utah",4], ["VA","Virginia",0], ["VT","Vermont",1], ["WA","Washington",4], ["WI","Wisconsin",0], ["WV","West Virginia",1], ["WY","Wyoming",1]]; // [postal code, name, map colour]
const INFO = Object.fromEntries(STATES.map(s => [s[0], { name: s[1], col: s[2] }]));
const NS = 'http://www.w3.org/2000/svg';

// Reads finished lines, plus the state being written right now. Only path data is let through.
function readMap(text) {
  const out = [], re = /<path\b[^>]*?\bid="([A-Za-z]{2})"[^>]*?\bd="([^"]*)("?)/g;
  let m;
  while ((m = re.exec(text))) {
    const d = m[2].replace(/[^MmLlHhVvCcSsQqTtAaZz0-9eE.,\s-]/g, '');
    if (/^\s*[Mm]/.test(d)) out.push({ id: m[1].toUpperCase(), d: m[3] ? d : d.replace(/[\s,]*-?[\d.]*$/, ''), done: !!m[3] });
  }
  return out;
}
const countStates = list => new Set(list.filter(s => s.done && INFO[s.id]).map(s => s.id)).size;

// Adds or updates only what changed, so the map can grow many times a second.
function mapDrawer(svg, labels = true) {
  let shown = [];
  const land = svg.appendChild(document.createElementNS(NS, 'g')), names = svg.appendChild(document.createElementNS(NS, 'g'));
  land.setAttribute('class', 'land'); names.setAttribute('class', 'names');
  return {
    clear() { land.replaceChildren(); names.replaceChildren(); shown = []; },
    show(list) {
      if (list.length < shown.length) this.clear();
      list.forEach((s, i) => {
        const was = shown[i];
        if (was && was.d === s.d && was.done === s.done) return;
        let p = land.children[i];
        if (!p) { p = land.appendChild(document.createElementNS(NS, 'path')); names.appendChild(document.createElementNS(NS, 'text')); }
        p.setAttribute('d', s.d || 'M0 0');
        p.setAttribute('class', (INFO[s.id] ? 'c' + INFO[s.id].col : 'odd') + (s.done ? '' : ' now'));
        if (labels && s.done && !(was && was.done)) label(p, names.children[i], s.id);
        shown[i] = s;
      });
    }
  };
}
// Puts the two letters in the middle of the state's biggest piece.
function label(path, text, id) {
  try {
    let best = null, size = -1;
    const parts = path.getAttribute('d').split(/(?=[M])/).filter(x => x.trim()), probe = path.cloneNode();
    path.parentNode.appendChild(probe); probe.style.visibility = 'hidden';
    for (const d of parts) { probe.setAttribute('d', d); const b = probe.getBBox(); if (b.width * b.height > size) { size = b.width * b.height; best = b; } }
    probe.remove();
    if (!best || size < 260) return;
    text.setAttribute('x', best.x + best.width / 2); text.setAttribute('y', best.y + best.height / 2 + 4);
    text.textContent = id;
  } catch (e) {}
}
