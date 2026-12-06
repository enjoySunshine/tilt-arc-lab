const z = require('../dist/zrender.js');

function load(d) {
  const p = z.path.createFromString(d);
  p.attr({ style: { stroke: '#222', fill: null, lineWidth: 4 } });
  return p;
}

function arcOf(p) {
  p.getBoundingRect();
  const data = p.path.data;
  for (let i = 0; i < data.length; i++) {
    if (data[i] === 5) {
      return { psi: data[i + 7], kind: 'arc' };
    }
  }
  return { psi: NaN, kind: 'other' };
}

function line(key, value) {
  process.stdout.write(key + ' ' + value + '\n');
}

function box(name, p) {
  const r = p.getBoundingRect();
  line(name + '-x', r.x.toFixed(2));
  line(name + '-y', r.y.toFixed(2));
  line(name + '-w', r.width.toFixed(2));
  line(name + '-h', r.height.toFixed(2));
}

const tilt = load('M0 0 A 40 10 45 0 1 80 0');
const flat = load('M0 0 A 40 10 0 0 1 80 0');
const arc = arcOf(tilt);

box('tilt', tilt);
line('tilt-top', tilt.contain(-35, -85) ? '1' : '0');
line('tilt-off', tilt.contain(-73, -7) ? '1' : '0');
line('tilt-start', tilt.contain(0, 0) ? '1' : '0');
line('tilt-kind', arc.kind);
line('tilt-psi', arc.psi.toFixed(2));
box('flat', flat);
line('flat-top', flat.contain(40, -10) ? '1' : '0');
line('flat-far', flat.contain(40, -30) ? '1' : '0');
