/*
 * Path builders for Scratch-style puzzle blocks, mirrored for RTL
 * (the notch sits near the right edge, as in Scratch's Arabic UI).
 */
const R = 8; // corner radius
const NOTCH_FROM_EDGE = 18;
const NOTCH_W = 26;
const NOTCH_D = 6;

function notchTop(right: number) {
  const start = right - NOTCH_FROM_EDGE - NOTCH_W;
  return `H ${start} l ${NOTCH_D} ${NOTCH_D} h ${NOTCH_W - NOTCH_D * 2} l ${NOTCH_D} ${-NOTCH_D}`;
}

function tabBottom(right: number) {
  const start = right - NOTCH_FROM_EDGE;
  return `H ${start} l ${-NOTCH_D} ${NOTCH_D} h ${-(NOTCH_W - NOTCH_D * 2)} l ${-NOTCH_D} ${-NOTCH_D}`;
}

/** A stack block: notch on top, tab below. */
export function stackBlock(x: number, y: number, w: number, h: number): string {
  const right = x + w;
  return [
    `M ${x + R} ${y}`,
    notchTop(right),
    `H ${right - R} a ${R} ${R} 0 0 1 ${R} ${R}`,
    `V ${y + h - R} a ${R} ${R} 0 0 1 ${-R} ${R}`,
    tabBottom(right),
    `H ${x + R} a ${R} ${R} 0 0 1 ${-R} ${-R}`,
    `V ${y + R} a ${R} ${R} 0 0 1 ${R} ${-R} Z`,
  ].join(" ");
}

/** A hat block (event): rounded hump on top, tab below. `y` is the top of the body, the hump rises above it. */
export function hatBlock(x: number, y: number, w: number, h: number): string {
  const right = x + w;
  const humpW = 92;
  return [
    `M ${x + R} ${y}`,
    `H ${right - humpW} c 18 -22 ${humpW - 18} -22 ${humpW} 0`,
    `V ${y + h - R} a ${R} ${R} 0 0 1 ${-R} ${R}`,
    tabBottom(right),
    `H ${x + R} a ${R} ${R} 0 0 1 ${-R} ${-R}`,
    `V ${y + R} a ${R} ${R} 0 0 1 ${R} ${-R} Z`,
  ].join(" ");
}
