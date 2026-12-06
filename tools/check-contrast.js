function hexToRgb(hex) {
  const value = hex.replace('#', '');
  return [0, 2, 4].map(index => parseInt(value.slice(index, index + 2), 16));
}

function luminance(hex) {
  const rgb = hexToRgb(hex).map(value => {
    const channel = value / 255;
    return channel <= 0.03928 ? channel / 12.92 : Math.pow((channel + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

function ratio(foreground, background) {
  const light = Math.max(luminance(foreground), luminance(background));
  const dark = Math.min(luminance(foreground), luminance(background));
  return (light + 0.05) / (dark + 0.05);
}

const dark = {
  surface0: '#0f1923',
  surface1: '#1b2733',
  surface2: '#263746',
  textStrong: '#ffffff',
  text: '#ece8e1',
  textMuted: '#b2bdc7',
  accentStrong: '#ff9da6',
  onAccent: '#0f1923',
  border: '#687b8a',
  accent: '#ff4655'
};

const light = {
  surface0: '#f2f4f5',
  surface1: '#ffffff',
  surface2: '#e5eaee',
  textStrong: '#17212b',
  text: '#26343f',
  textMuted: '#52616d',
  accentStrong: '#a81927',
  onAccent: '#ffffff',
  border: '#7b8791',
  accent: '#b91c2b'
};

const pairs = [
  ['dark text-strong/surface-0', dark.textStrong, dark.surface0, 4.5],
  ['dark text/surface-0', dark.text, dark.surface0, 4.5],
  ['dark muted/surface-0', dark.textMuted, dark.surface0, 4.5],
  ['dark muted/surface-1', dark.textMuted, dark.surface1, 4.5],
  ['dark accent-text/surface-0', dark.accentStrong, dark.surface0, 4.5],
  ['dark on-accent/accent', dark.onAccent, dark.accent, 4.5],
  ['dark border/surface-0', dark.border, dark.surface0, 3],
  ['light text-strong/surface-0', light.textStrong, light.surface0, 4.5],
  ['light text/surface-0', light.text, light.surface0, 4.5],
  ['light muted/surface-0', light.textMuted, light.surface0, 4.5],
  ['light muted/surface-1', light.textMuted, light.surface1, 4.5],
  ['light accent-text/surface-1', light.accentStrong, light.surface1, 4.5],
  ['light on-accent/accent', light.onAccent, light.accent, 4.5],
  ['light border/surface-0', light.border, light.surface0, 3],
  ['dark eyebrow-chip/text', '#ffffff', '#2d2936', 4.5],
  ['dark cube-face/text', '#ffffff', '#362b37', 4.5],
  ['light eyebrow-chip/text', '#17212b', '#fcf3f3', 4.5],
  ['light cube-face/text', '#17212b', '#fbeeee', 4.5]
];

console.log('Contrast audit');
console.log('Pair                               Ratio  Required  Result');
let failed = false;
for (const [name, foreground, background, minimum] of pairs) {
  const value = ratio(foreground, background);
  const pass = value >= minimum;
  if (!pass) failed = true;
  console.log(`${name.padEnd(35)} ${value.toFixed(2).padStart(5)}  ${minimum.toFixed(1).padStart(8)}  ${pass ? 'PASS' : 'FAIL'}`);
}

process.exit(failed ? 1 : 0);
