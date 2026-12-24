// Toàn bộ hình được vẽ bằng SVG ngay trong app: 60 từ, quái và thành. Không dùng ảnh của bên nào.
const DEN = '#22313F', TRANG = '#FFFFFF', DO = '#E5533D', CAM = '#F2913D', VANG = '#FFC93C', XANH = '#3F8FD2', NHAT = '#BFE3F7',
  LA = '#4FA66A', NGOC = '#2FA39A', NAU = '#A86B3C', BE = '#E2B27C', XAM = '#A9B7C2', KEM = '#FFF0D2';

const R = (x, y, w, h, r, f, them = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${them}/>`;
const C = (x, y, r, f, them = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${them}/>`;
const E = (x, y, a, b, f, them = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${them}/>`;
const P = (d, f, them = '') => `<path d="${d}" fill="${f}" ${them}/>`;
const L = (d, mau = DEN, day = 2.5, them = '') => `<path d="${d}" fill="none" stroke="${mau}" stroke-width="${day}" ${them}/>`;
const G = (bien, ...h) => `<g transform="${bien}">${h.join('')}</g>`;
const TRON = 'stroke="none"';
const SAO = (x, y, r, f = VANG) => P('M' + Array.from({ length: 10 }, (_, i) => {
  const k = i % 2 ? r * .45 : r, g = -Math.PI / 2 + i * Math.PI / 5;
  return (x + k * Math.cos(g)).toFixed(1) + ' ' + (y + k * Math.sin(g)).toFixed(1);
}).join('L') + 'z', f, TRON);
const xe = mau => P('M4 46V34l7-5 8-1 8-12h17l9 12 7 3v15z', mau) + P('M24 28l6-8h5v8zM39 20h4l6 8H39z', NHAT)
  + C(17, 46, 7, DEN) + C(17, 46, 2.5, XAM) + C(47, 46, 7, DEN) + C(47, 46, 2.5, XAM);

const HINH = {
  phone: R(18, 4, 28, 56, 6, DEN) + R(22, 10, 20, 42, 2, NHAT, TRON) + R(25, 14, 6, 6, 1.5, DO, TRON) + R(33, 14, 6, 6, 1.5, LA, TRON) + R(25, 23, 6, 6, 1.5, VANG, TRON) + R(33, 23, 6, 6, 1.5, XANH, TRON) + C(32, 56, 1.6, TRANG, TRON),
  pen: G('rotate(40 32 32)', R(26, 3, 12, 40, 4, XANH), P('M26 43h12l-6 15z', KEM), P('M30 53h4l-2 5z', DEN), L('M26 14h12'), L('M38 8h4v16')),
  book: P('M4 14h56v44H4z', DO) + P('M32 14C25 8 15 8 7 11v41c8-3 18-3 25 3 7-6 17-6 25-3V11c-8-3-18-3-25 3z', TRANG) + L('M32 14v41') + L('M13 21q7-2 13 1M13 29q7-2 13 1M13 37q7-2 13 1M51 21q-7-2-13 1M51 29q-7-2-13 1M51 37q-7-2-13 1', XAM, 2),
  chair: L('M32 28v24M32 52l-15 6M32 52l15 6M32 52v7') + R(19, 4, 26, 24, 6, XANH) + R(15, 33, 34, 9, 4, XANH) + L('M13 24v9h5M51 24v9h-5') + C(16, 59, 2.5, DEN) + C(48, 59, 2.5, DEN),
  door: R(12, 3, 40, 57, 1, KEM) + R(17, 8, 30, 52, 1, NAU) + R(22, 13, 20, 16, 1, BE) + R(22, 38, 20, 16, 1, BE) + C(42, 34, 2.5, VANG),
  computer: R(6, 5, 52, 35, 3, DEN) + R(10, 9, 44, 27, 1, NHAT, TRON) + P('M10 36l14-13 9 8 7-6 14 11z', LA, TRON) + C(45, 16, 4, VANG, TRON) + P('M27 40h10v7H27z', XAM) + R(9, 49, 46, 10, 2, TRANG) + L('M14 54h3M21 54h3M28 54h8M40 54h3M47 54h3'),
  clock: C(32, 32, 28, DO) + C(32, 32, 22, TRANG) + L('M32 13v4M32 47v4M13 32h4M47 32h4') + L('M32 32V20M32 32l9 6', DEN, 3.5) + C(32, 32, 2, DEN),
  box: P('M10 27h44v31H10z', BE) + P('M10 27L2 15h24l6 12z', NAU) + P('M54 27l8-12H38l-6 12z', NAU) + R(28, 27, 8, 12, 0, KEM),
  desk: R(3, 18, 58, 8, 1, NAU) + R(36, 26, 20, 32, 1, BE) + L('M36 37h20M36 47h20M44 32h4M44 42h4M44 52h4') + R(8, 26, 6, 32, 0, NAU),
  window: R(8, 5, 48, 50, 2, TRANG) + R(13, 10, 38, 40, 0, NHAT) + C(42, 20, 5, VANG, TRON) + P('M16 43q0-6 6-6 3-6 8-2 6 0 6 8z', TRANG, TRON) + L('M32 10v40M13 30h38', DEN, 3) + R(4, 54, 56, 6, 1, TRANG),
  paper: G('rotate(9 40 32)', R(20, 5, 34, 46, 1, TRANG)) + G('rotate(4 36 34)', R(16, 8, 34, 46, 1, TRANG)) + P('M10 12h25l10 10v38H10z', TRANG) + P('M35 12v10h10z', NHAT) + L('M17 31h21M17 39h21M17 47h13', XAM),
  lamp: P('M34 30l22-7 5 33H28z', '#FFE68F', TRON) + L('M22 54L12 33l20-15', DEN, 4) + C(12, 33, 3, XAM) + P('M27 15l16-9q12 6 13 18L33 32q-7-7-6-17z', DO) + R(8, 54, 30, 6, 3, DEN),
  glasses: C(17, 36, 13, NHAT) + C(47, 36, 13, NHAT) + L('M30 34q2-4 4 0M4 34L8 18M60 34l-4-16', DEN, 5) + L('M30 34q2-4 4 0', DEN, 5) + C(17, 36, 13, 'none', 'stroke-width="5"') + C(47, 36, 13, 'none', 'stroke-width="5"') + L('M11 33l5-5M41 33l5-5', TRANG),
  camera: P('M20 18l5-9h14l5 9z', XAM) + R(4, 17, 56, 38, 6, DEN) + R(4, 25, 56, 20, 0, DO, TRON) + C(32, 35, 15, TRANG) + C(32, 35, 10, XANH) + C(28, 31, 3, TRANG, TRON) + C(52, 22, 2, VANG, TRON),
  mouse: L('M32 14C32 5 47 10 46 2', DEN, 3) + R(17, 13, 30, 47, 15, TRANG) + L('M17 33h30M32 13v20') + R(29, 19, 6, 10, 3, XANH),
  card: L('M17 1l15 16L47 1', XANH, 5) + R(12, 16, 40, 45, 4, TRANG) + P('M12 25v-5q0-4 4-4h32q4 0 4 4v5z', XANH) + C(32, 35, 6, BE) + P('M21 50q0-9 11-9t11 9z', NGOC) + L('M22 55h20', XAM),
  calendar: R(6, 10, 52, 49, 4, TRANG) + P('M6 24V14q0-4 4-4h44q4 0 4 4v10z', DO) + L('M19 5v10M45 5v10', DEN, 4) + [16, 27, 38, 49].flatMap(x => [32, 41, 50].map(y => R(x - 2.5, y - 2.5, 5, 5, 1, XAM, TRON))).join('') + C(38, 41, 7, 'none', `stroke="${DO}" stroke-width="3"`),
  printer: R(16, 4, 32, 20, 1, TRANG) + R(4, 21, 56, 27, 5, XAM) + R(12, 37, 40, 5, 2, DEN) + R(16, 39, 32, 21, 0, TRANG) + L('M21 47h22M21 53h15', XANH) + C(51, 29, 2.5, LA),
  folder: P('M4 16q0-3 3-3h16l6 7h28q3 0 3 3v33H4z', CAM) + R(12, 8, 38, 34, 1, TRANG) + L('M18 16h26M18 23h26', XAM) + P('M4 30h56l-3 28H7z', VANG),
  battery: R(25, 2, 14, 9, 2, XAM) + R(16, 9, 32, 52, 5, DEN) + P('M16 28V14q0-5 5-5h22q5 0 5 5v14z', VANG) + L('M32 13v10M27 18h10', DEN, 3.5) + L('M27 49h10', TRANG, 3.5),

  taxi: R(27, 7, 16, 9, 2, TRANG) + R(31, 10, 8, 3, 0, DEN, TRON) + xe(VANG) + [8, 16, 24, 32, 40, 48].map(x => R(x, 33, 4, 4, 0, DEN, TRON)).join(''),
  bus: R(2, 12, 60, 38, 6, LA) + [7, 18, 29].map(x => R(x, 18, 9, 12, 1, NHAT)).join('') + R(42, 18, 13, 30, 1, NHAT) + L('M48.5 18v30M5 37h34') + C(16, 50, 7, DEN) + C(16, 50, 2.5, XAM) + C(37, 50, 7, DEN) + C(37, 50, 2.5, XAM),
  bag: L('M20 28V17a12 12 0 0124 0v11', NAU, 5) + P('M9 25h46l5 34H4z', NGOC) + L('M7 36h50') + R(27, 32, 10, 9, 2, VANG),
  key: G('rotate(-40 32 32)', R(26, 28, 36, 8, 2, VANG), R(46, 35, 5, 9, 1, VANG), R(55, 35, 5, 7, 1, VANG), C(16, 32, 14, VANG), C(12, 32, 4.5, TRANG)),
  bed: R(3, 12, 7, 47, 2, NAU) + R(54, 30, 7, 29, 2, NAU) + R(10, 40, 44, 11, 1, TRANG) + R(11, 29, 17, 11, 5, TRANG) + P('M25 40q4-8 12-8h17v14H25z', XANH),
  car: xe(DO) + C(57, 37, 2, VANG, TRON),
  hotel: R(12, 17, 40, 43, 1, KEM) + [20, 32, 44].flatMap(x => [23, 33].map(y => R(x - 3.5, y, 7, 6, 0, XANH))).join('') + R(16, 45, 9, 8, 0, XANH) + R(39, 45, 9, 8, 0, XANH) + R(27, 46, 10, 14, 0, NAU) + P('M23 46h18l-3-5H26z', DO) + [10, 21, 32, 43, 54].map(x => SAO(x, 9, 6, CAM)).join(''),
  ticket: G('rotate(-14 32 32)', P('M3 17h58v10a5 5 0 000 10v10H3V37a5 5 0 000-10z', CAM), L('M43 18v28', DEN, 2.5, 'stroke-dasharray="3 5"'), SAO(24, 32, 9, TRANG), L('M50 26v12', TRANG, 3)),
  money: R(9, 8, 50, 27, 2, LA) + R(3, 16, 50, 27, 2, '#7CC48F') + C(28, 29, 8, TRANG) + L('M9 22h4M43 36h4') + C(43, 48, 11, VANG) + C(43, 48, 6, CAM) + C(23, 52, 8, VANG),
  room: R(3, 3, 58, 58, 1, KEM, 'stroke-width="4"') + R(8, 8, 21, 29, 2, TRANG) + R(11, 11, 15, 7, 2, NHAT) + R(8, 22, 21, 15, 2, XANH) + R(40, 8, 16, 10, 1, NAU) + C(47, 25, 4, CAM) + C(42, 44, 8, NGOC) + P('M8 61V47a14 14 0 0114 14z', TRANG),
  plane: P('M3 52q0-7 7-6 3-7 10-3 7 0 7 9z', TRANG, TRON) + G('rotate(42 32 32)', P('M32 2c5 0 6 7 6 13v8l23 15v7l-23-7v12l8 6v5l-14-4-14 4v-5l8-6V38L3 45v-7l23-15v-8c0-6 1-13 6-13z', TRANG), P('M28 12q4-4 8 0', XANH), L('M32 21v24', XANH, 3)),
  map: P('M4 17l18-7v43L4 60z', '#9AD3A5') + P('M22 10l20 7v43l-20-7z', KEM) + P('M42 17l18-7v43l-18 7z', '#9AD3A5') + L('M10 48q9-12 17-4t14-9', XANH, 3, 'stroke-dasharray="4 5"') + P('M43 35q-10-12-10-19a10 10 0 0120 0q0 7-10 19z', DO) + C(43, 16, 3.5, TRANG),
  train: L('M20 49L9 62M44 49l11 13M15 56h34') + P('M12 14Q14 3 32 3t20 11v30q0 7-7 7H19q-7 0-7-7z', XANH) + R(18, 12, 28, 16, 3, NHAT) + L('M32 12v16') + C(20, 40, 3.5, VANG) + C(44, 40, 3.5, VANG) + L('M28 40h8', TRANG, 3),
  toilet: R(38, 5, 18, 29, 3, TRANG) + L('M43 12h7', XANH, 3.5) + P('M8 35h46v4q0 10-10 13v8H22v-7Q9 48 8 35z', TRANG) + R(5, 29, 40, 7, 3.5, XANH),
  passport: R(11, 3, 42, 58, 4, '#7A2E3A') + C(32, 27, 13, 'none', `stroke="${VANG}"`) + L('M19 27h26M32 14v26M32 14q-12 13 0 26M32 14q12 13 0 26', VANG, 2) + L('M22 49h20M26 54h12', VANG, 2.5),
  bike: C(15, 43, 12, TRANG, 'stroke-width="3.5"') + C(49, 43, 12, TRANG, 'stroke-width="3.5"') + L('M15 43l9-20h17l8 20M24 23l8 20H15M32 43l9-20M24 23l-2-5M41 23l-3-9h9', DO, 4) + L('M17 18h10', DEN, 5) + C(32, 43, 3, DEN),
  towel: L('M4 10h56', XAM, 6) + C(4, 10, 3, DEN) + C(60, 10, 3, DEN) + P('M15 7h34v50H15z', '#F4A6A0') + L('M15 41h34M15 47h34', TRANG, 3) + L('M18 57v4M25 57v4M32 57v4M39 57v4M46 57v4'),
  road: R(2, 6, 60, 52, 4, LA) + P('M2 24V10q0-4 4-4h52q4 0 4 4v14z', NHAT) + P('M27 24h10l18 34H9z', '#5E6B77') + L('M32 28v4M32 38v6M32 50v8', TRANG, 3.5),
  shower: L('M10 61V16Q10 5 22 5h10q9 0 9 9v5', XAM, 6) + P('M25 30q0-12 16-12t16 12z', XANH) + L('M30 36l-2 5M41 36v5M52 36l2 5M27 47l-2 5M41 47v5M55 47l2 5M41 57v4', XANH, 3.5),
  elevator: R(4, 3, 42, 58, 2, XAM) + R(10, 11, 15, 50, 0, TRANG) + R(25, 11, 15, 50, 0, TRANG) + R(18, 5, 14, 4, 1, DEN, TRON) + L('M20 34h-5l3-3M15 34l3 3M30 34h5l-3-3M35 34l-3 3', XAM, 2) + R(49, 21, 13, 26, 3, DEN) + P('M55.5 25l4 6h-8z', VANG, TRON) + P('M55.5 43l4-6h-8z', VANG, TRON),

  coffee: L('M20 14q-4-4 0-7M29 14q-4-4 0-7', XAM, 3) + L('M43 28q12-2 11 7t-13 8', DEN, 5) + P('M8 24h36v13q0 14-13 14H21Q8 51 8 37z', TRANG) + E(26, 24, 18, 5.5, '#5B3420') + E(26, 55, 23, 4, TRANG) + G('rotate(-30 54 54)', E(54, 54, 6, 4.5, NAU), L('M49 54h10', DEN, 1.8)),
  menu: P('M4 7l28 4 28-4v48l-28 5-28-5z', '#7A2E3A') + P('M8 11l24 4v40L8 51zM56 11l-24 4v40l24-4z', KEM) + C(20, 25, 7, TRANG) + C(20, 25, 3, CAM, TRON) + C(44, 25, 7, TRANG) + P('M39 26q5-7 10 0z', LA, TRON) + L('M13 38l13 2M13 45l9 1.5M51 38l-13 2M51 45l-9 1.5', NAU),
  egg: P('M32 4c13 0 21 20 21 34a21 21 0 01-42 0C11 24 19 4 32 4z', '#F6CFA4') + P('M23 18q-6 8-6 17', 'none', `stroke="${TRANG}" stroke-width="4"`),
  water: R(25, 2, 14, 8, 2, XANH) + P('M26 10h12q0 6 5 9t4 9v28q0 5-5 5H22q-5 0-5-5V28q-1-6 4-9t5-9z', NHAT) + R(17, 31, 30, 16, 0, XANH) + P('M32 33q6 7 0 11-6-4 0-11z', TRANG, TRON),
  fish: P('M42 32L61 17v30z', CAM) + P('M22 20q8-12 18-8l-3 10z', CAM) + E(27, 33, 24, 15, '#F7B05B') + L('M20 21q7 12 0 24', DEN, 2) + C(12, 30, 2.8, DEN) + L('M30 28q4 4 0 8M38 28q4 4 0 8', TRANG),
  banana: P('M23 7q18 12 33 27l3 6q-8 6-20 0Q24 32 17 11z', '#FFD95E') + P('M13 9q2 28 40 35l3 6q-10 10-28 5Q5 46 7 11z', VANG) + P('M7 12l3-8h9l5 5-7 4z', NAU),
  tea: P('M45 34q9-1 10-13l6 1q-1 18-14 23z', LA) + L('M14 27Q2 26 3 38t14 9', DEN, 5) + E(30, 40, 20, 18, LA) + E(30, 24, 11, 4, '#7CC48F') + C(30, 17, 3.5, VANG) + P('M22 43q1-11 16-11 0 13-16 11z', '#CDEBB0') + L('M22 43l9-6', DEN, 1.8) + L('M52 14q-3-4 0-7', XAM, 3),
  rice: P('M9 34q1-24 23-24t23 24z', TRANG) + L('M22 24l3-2M31 17l3 1M40 24l-3-2M27 30l3-1M37 30l4 1M17 31l2-3M47 30l-1-3M33 24h3', XAM, 2) + P('M4 33h56q-1 20-18 24v3H22v-3Q5 53 4 33z', XANH) + L('M9 41q23 6 46 0', TRANG),
  milk: P('M5 23l6-11h18l6 11v37H5z', TRANG) + R(11, 5, 18, 7, 0, XANH) + P('M5 34q8-6 15 0t15 0v16H5z', XANH) + L('M5 23h30') + P('M39 27h21l-3 33H42z', NHAT) + P('M39.7 35h19.6L57 60H42z', TRANG),
  apple: L('M32 18q0-9 5-13', NAU, 4) + P('M36 13q4-9 15-7-2 10-15 7z', LA) + P('M32 18q-10-6-18 0-10 8-5 26 5 16 14 16 5 0 9-2 4 2 9 2 9 0 14-16 5-18-5-26-8-6-18 0z', DO) + L('M17 27q-4 5-2 12', '#FFC1B5', 4),
  cup: L('M46 27q15-3 14 9T44 47', NGOC, 6) + P('M6 20h41v19q0 18-16 18H22Q6 57 6 39z', '#6FD0C6') + E(26.5, 20, 20.5, 7, TRANG) + E(26.5, 21, 15, 4, '#DDE6EA', TRON),
  chicken: C(57, 50, 5, TRANG) + C(50, 57, 5, TRANG) + L('M40 40l13 13', DEN, 11) + L('M40 40l14 14', TRANG, 6) + P('M9 11Q22-1 38 11t11 26q-3 10-13 11Q20 48 9 36T9 11z', '#C9762F') + L('M16 18q6-7 14-3', '#F0B271', 4),
  bread: P('M5 26Q4 13 19 13h31q12 0 11 11 0 5-5 7v22H10V32q-5-1-5-6z', '#D99A55') + P('M5 26Q4 13 17 13t13 12q0 5-4 7v21H9V32q-4-1-4-6z', KEM) + L('M39 18q4 6 1 13v17M50 18q4 6 1 13v17', NAU),
  spoon: G('rotate(35 32 32)', R(29, 24, 6, 38, 3, XAM), E(32, 15, 10, 14, XAM), E(31, 14, 5, 8, '#DDE6EA', TRON)),
  soup: P('M4 27h56q0 26-18 29v3H22v-3Q4 53 4 27z', TRANG) + E(32, 27, 28, 11, TRANG) + E(32, 28, 23, 8, CAM) + C(22, 27, 3.5, LA) + C(40, 30, 3.5, DO) + P('M30 24q6-4 9 0-4 4-9 0z', LA) + C(29, 32, 2.5, VANG) + L('M22 11q-4-4 0-8M32 11q-4-4 0-8M42 11q-4-4 0-8', XAM, 3),
  juice: L('M34 30L42 3h9', DO, 4) + P('M12 14h34l-4 46H16z', NHAT) + P('M13 24h32l-3 36H16z', CAM) + C(47, 19, 11, VANG) + C(47, 19, 7.5, CAM, TRON) + L('M47 12v14M40 19h14M42 14l10 10M52 14L42 24', KEM, 1.5),
  plate: C(32, 32, 29, TRANG) + C(32, 32, 20, '#EDF3F6') + L('M20 26q4-7 11-8', TRANG, 3),
  noodles: L('M15 30q3-6 6 0t6 0 6 0 6 0 6 0 5 0', VANG, 5) + L('M28 32V13M34 32V13M40 32V13', DEN, 6) + L('M28 32V13M34 32V13M40 32V13', VANG, 3.5) + L('M22 16L61 5M22 11L58 1', NAU, 3.5) + P('M5 32h54q0 22-17 25v3H22v-3Q5 54 5 32z', DO) + L('M12 42q5-5 10 0t10 0 10 0 10 0', KEM),
  meat: P('M10 20Q20 3 40 8t20 24q0 20-18 26-14 4-20-6-5-8-12-11-9-6 0-21z', TRANG) + P('M15 23q8-12 23-9t17 19q0 14-14 19-9 3-14-5-4-8-10-11-6-4-2-13z', DO) + C(41, 26, 6, KEM) + L('M24 24q5-4 8 0M31 40q6 3 13-1', '#FFB4A6', 3),
  fork: G('rotate(35 32 32)', R(29, 28, 6, 34, 3, XAM), P('M22 3h4v14h4V3h4v14h4V3h4v17q0 11-10 11T22 20z', XAM)),
};

const goi = (trong, khung, lop, mo) => `<svg class="${lop}" viewBox="${khung}" ${mo ? `role="img" aria-label="${mo}"` : 'aria-hidden="true"'}><g stroke="${DEN}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${trong}</g></svg>`;
export const hinh = (id, mo = '') => goi(HINH[id], '-1 -1 66 66', 'hinh', mo);
export const coHinh = id => id in HINH;

/* ---------- Quái ---------- */
const mat = (x, y, d = 9) => C(x - d, y, 5, TRANG) + C(x + d, y, 5, TRANG) + C(x - d + 1, y + 1, 2, DEN) + C(x + d - 1, y + 1, 2, DEN) + L(`M${x - d - 6} ${y - 8}l9 4M${x + d + 6} ${y - 8}l-9 4`, DEN, 3.5);
const chan = L('M28 62v11h-6M52 62v11h6', DEN, 4);
export const QUAI = [
  ['Email khẩn', chan + R(8, 18, 64, 46, 5, TRANG) + P('M8 23l32 24 32-24', '#FFD9D2') + mat(40, 34) + L('M33 54q7-6 14 0', DEN, 3) + C(68, 17, 9, DO) + L('M68 12v5M68 21v.5', TRANG, 3)],
  ['Khách khó tính', L('M34 64l-6 12M46 64l6 12', DEN, 4) + P('M40 8c22 0 32 12 32 28S62 64 40 64 8 52 8 36 18 8 40 8z', '#9B7BC4') + mat(40, 31) + L('M29 51q11-10 22 0', DEN, 3.5) + P('M40 64l-8 6V60zM40 64l8 6V60z', DO)],
  ['Lỡ chuyến bay', chan + P('M12 38L0 24l2 24zM68 38l12-14-2 24z', NHAT) + L('M30 18V6h20v12', DEN, 4) + R(12, 17, 56, 47, 7, CAM) + L('M22 17v47M58 17v47', NAU, 4) + mat(40, 35) + L('M32 52h16', DEN, 3.5)],
  ['Họp kéo dài', chan + L('M16 14l8 8M64 14l-8 8', DEN, 6) + C(40, 40, 27, NGOC) + C(40, 40, 21, KEM) + mat(40, 35, 8) + L('M40 44v9l7 3', DO, 3.5)],
];
export const TRUM = ['Hạn chót', L('M26 66v10h-7M54 66v10h7', DEN, 5) + P('M14 20Q6 14 8 2q10 4 14 14zM66 20q8-6 6-18-10 4-14 14z', VANG) + R(8, 14, 64, 54, 6, TRANG) + P('M8 28v-8q0-6 6-6h52q6 0 6 6v8z', DO) + mat(40, 41, 11) + P('M26 56h28l-4 7-5-5-5 5-5-5-5 5z', DEN)];
export const veQuai = so => goi(so < 0 ? TRUM[1] : QUAI[so][1], '-2 -2 84 82', 've-quai');

/* ---------- Thành: trụ sở ở giữa, mỗi lần hạ trùm thêm một công trình ---------- */
const dem = (x, y, cot, hang) => Array.from({ length: cot * hang }, (_, i) => R(x + (i % cot) * 9, y + Math.floor(i / cot) * 10, 5, 6, .5, VANG, TRON)).join('');
export const TRU_SO = R(40, 34, 40, 66, 1, TRANG) + P('M36 34v-9h9v5h7v-5h16v5h7v-5h9v9z', NGOC) + dem(44, 42, 4, 4) + P('M52 100V88q8-9 16 0v12z', NAU) + L('M60 25V4', DEN, 3) + P('M60 5h19l-5 6 5 6H60z', DO);
const CONG_TRINH = [
  R(86, 66, 32, 34, 1, KEM) + P('M83 66l4-9h30l4 9z', DO) + R(91, 74, 10, 9, 0, NHAT) + R(105, 78, 8, 22, 0, NAU),
  R(4, 58, 30, 42, 1, NHAT) + P('M1 58h36L19 44z', XANH) + C(19, 68, 6, TRANG) + L('M19 64v4h3', DEN, 2) + R(13, 84, 12, 16, 0, NAU),
  R(124, 40, 28, 60, 1, '#F4A6A0') + dem(129, 47, 2, 4) + R(142, 47, 5, 6, .5, VANG, TRON) + SAO(138, 31, 7),
  R(-32, 74, 30, 26, 1, KEM) + P('M-36 74l19-15 19 15z', CAM) + R(-22, 84, 10, 16, 0, NAU),
  P('M158 100l5-62h12l5 62z', XAM) + L('M169 38V20', DEN, 3) + E(169, 44, 14, 6, NGOC) + C(169, 18, 3, DO),
];
export const SO_CONG_TRINH = CONG_TRINH.length;
export const veThanh = thang => goi(CONG_TRINH.slice(0, thang).join('') + TRU_SO, '-38 0 224 102', 've-thanh');
export const veTruSo = () => goi(TRU_SO, '32 0 56 102', 've-tru-so');
