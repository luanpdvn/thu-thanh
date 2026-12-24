// Toàn bộ luật chơi và lịch ôn. Không đụng tới màn hình nên kiểm thử được bằng máy.
import { TU, TIM_TU, NHAM_HINH, NHAM_AM } from './tu-vung.js';

export const NGAY_ON = [1, 3, 7, 16, 35];   // đúng ở bậc 0..4 thì ôn lại sau chừng này ngày
export const TU_MOI = 3, ON_TOI_DA = 6, CHO_TOI_DA = 12, SO_TIM = 5, SO_BUOC = 3, TU_TRUM = 8, BAC_CHAC = 4, BAC_CAO = 5, MUC_TIEU_TUAN = 4;
const SO_QUAI = 4;   // số loại quái có hình

/* ---------- Ngày, viết dạng 2026-12-24 ---------- */
const hai = n => String(n).padStart(2, '0');
export const ngayCua = (d = new Date()) => `${d.getFullYear()}-${hai(d.getMonth() + 1)}-${hai(d.getDate())}`;
export const congNgay = (ngay, n) => new Date(Date.parse(ngay + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10);
const thu = ngay => (new Date(ngay + 'T00:00:00Z').getUTCDay() + 6) % 7;   // 0 là thứ hai
export const cachNgay = (a, b) => Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 864e5);
export const tuanNay = (td, nay) => Array.from({ length: 7 }, (_, i) => {
  const ngay = congNgay(nay, i - thu(nay));
  return { ngay, choi: td.ngayChoi.includes(ngay), nay: ngay === nay };
});

/* ---------- Tiến độ ---------- */
export const tienDoMoi = () => ({ phienBan: 1, tu: {}, xu: 0, ngayChoi: [], ngayTuMoi: null, trum: { thang: 0, ngay: null }, yenLang: false, tran: null });
const laNgay = x => typeof x === 'string' && /^\d{4}-\d\d-\d\d$/.test(x) && !Number.isNaN(Date.parse(x));
const soNguyen = (x, tran = 1e9) => Number.isInteger(x) && x >= 0 ? Math.min(x, tran) : 0;
// Đọc dữ liệu đã lưu hoặc tệp sao lưu; phần nào hỏng thì bỏ phần đó.
export function chuan(o, giuTran = true) {
  if (!o || typeof o !== 'object' || o.phienBan !== 1 || !o.tu || typeof o.tu !== 'object') return null;
  const td = tienDoMoi();
  for (const [id, w] of Object.entries(o.tu)) {
    if (!TIM_TU.has(id) || !w || !laNgay(w.den)) continue;
    td.tu[id] = { bac: soNguyen(w.bac, BAC_CAO), den: w.den, traLoi: laNgay(w.traLoi) ? w.traLoi : null, gap: soNguyen(w.gap), sai: soNguyen(w.sai) };
  }
  td.xu = soNguyen(o.xu);
  td.ngayChoi = Array.isArray(o.ngayChoi) ? [...new Set(o.ngayChoi.filter(laNgay))].sort() : [];
  td.ngayTuMoi = laNgay(o.ngayTuMoi) ? o.ngayTuMoi : null;
  td.trum = { thang: soNguyen(o.trum?.thang), ngay: laNgay(o.trum?.ngay) ? o.trum.ngay : null };
  td.yenLang = o.yenLang === true;
  if (giuTran && Array.isArray(o.tran?.hang) && Array.isArray(o.tran?.quai)) td.tran = o.tran;
  return td;
}

/* ---------- Chọn từ cho trận ---------- */
const tron = (ds, rnd) => {
  const a = [...ds];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
export const choOn = (td, nay) => Object.keys(td.tu).filter(id => td.tu[id].den <= nay)
  .sort((a, b) => td.tu[a].den.localeCompare(td.tu[b].den) || td.tu[a].bac - td.tu[b].bac);
// Bậc 2 bắt buộc phải nghe, nên khi tắt tiếng thì để dành cho trận sau.
export const choNghe = (td, nay) => td.yenLang ? choOn(td, nay).filter(id => td.tu[id].bac === 2) : [];
export const nhoChac = td => Object.values(td.tu).filter(w => w.bac >= BAC_CHAC).length;

export function xepTran(td, nay) {
  const cho = choOn(td, nay), deDanh = new Set(choNghe(td, nay));
  const on = cho.filter(id => !deDanh.has(id)).slice(0, ON_TOI_DA);
  const moi = td.ngayTuMoi === nay || cho.length > CHO_TOI_DA ? [] : TU.filter(t => !td.tu[t.id]).slice(0, TU_MOI).map(t => t.id);
  if (moi.length) return { loai: 'chinh', moi, on };
  if (on.length) return { loai: 'nhanh', moi, on };
  const yeu = Object.keys(td.tu).sort((a, b) => td.tu[b].sai - td.tu[a].sai || td.tu[a].bac - td.tu[b].bac);
  return { loai: 'luyen', moi, on: yeu.slice(0, ON_TOI_DA) };
}

const duTrum = td => Object.keys(td.tu).filter(id => td.tu[id].gap >= 3);
// Trùm mở từ thứ bảy. Chưa thắng thì vẫn mở sang tuần sau; thắng rồi thì chờ thứ bảy kế tiếp.
export function trumMo(td, nay) {
  if (duTrum(td).length < TU_TRUM || !td.ngayChoi.length) return false;
  const thuBay = congNgay(nay, -((thu(nay) + 2) % 7));
  return td.ngayChoi[0] <= congNgay(thuBay, 1) && (!td.trum.ngay || td.trum.ngay < thuBay);
}

/* ---------- Tạo trận ---------- */
const KIEU_BAC = ['nghe-hinh', 'hinh-tu', 'nghe-tu', 'dien'];
export const DO_KHO = { 'nghe-hinh': 1, 'tu-hinh': 1, 'hinh-tu': 2, 'nghe-tu': 3, dien: 4 };
const kieuCua = (bac, rnd) => KIEU_BAC[bac] ?? KIEU_BAC[Math.floor(rnd() * KIEU_BAC.length)];
const soDapAn = bac => [2, 3][bac] ?? 4;
const banNhamAm = (td, id) => [...TIM_TU.keys()].find(b => NHAM_AM.has(id + '-' + b) && td.tu[id]?.bac >= BAC_CHAC && td.tu[b]?.bac >= BAC_CHAC);

export function taoTran(td, nay, { trum = false, rnd = Math.random } = {}) {
  let loai, moi, on;
  if (trum) {
    loai = 'trum'; moi = [];
    on = duTrum(td).sort((a, b) => td.tu[b].sai - td.tu[a].sai || td.tu[a].bac - td.tu[b].bac).slice(0, TU_TRUM);
  } else ({ loai, moi, on } = xepTran(td, nay));

  const cauOn = tron(on, rnd).map(id => {
    const { bac } = td.tu[id], nham = trum && banNhamAm(td, id);
    return { id, kieu: nham ? 'nghe-tu' : kieuCua(bac, rnd), so: nham ? 4 : soDapAn(bac), ...(nham && { nham }) };
  });
  const cauMoi = so => moi.map(id => ({ id, kieu: 'nghe-hinh', so }));
  // Mỗi từ mới hỏi hai lần: một lần ở nửa đầu, một lần ở nửa sau.
  const nua = Math.floor(cauOn.length / 2);
  const hang = [...tron([...cauMoi(2), ...cauOn.slice(0, nua)], rnd), ...tron([...cauMoi(3), ...cauOn.slice(nua)], rnd)];

  const soQuai = trum ? 1 : Math.min(3, hang.length);
  const mat = tron(Array.from({ length: SO_QUAI }, (_, i) => i), rnd);
  const quai = Array.from({ length: soQuai }, (_, i) => {
    const mau = Math.floor(hang.length / soQuai) + (i < hang.length % soQuai ? 1 : 0);
    return { hinh: trum ? -1 : mat[i], mau, day: mau };
  });
  if (moi.length) td.ngayTuMoi = nay;
  return td.tran = { loai, moi, xem: moi.length ? 0 : null, hang, quai, q: 0, buoc: 0, tim: SO_TIM, vienBinh: false, xu: 0, saiTu: {}, len: [], cuoi: null, dang: null, cau: null };
}

/* ---------- Tạo câu hỏi ---------- */
const xung = (a, b) => NHAM_HINH.has(a + '-' + b) || NHAM_AM.has(a + '-' + b);
function dapAnSai(td, tran, id, n, rnd, nham) {
  const quen = t => td.tu[t] || tran.moi.includes(t);
  const ds = tron(TU.map(t => t.id), rnd).sort((a, b) => !!quen(b) - !!quen(a));
  const chon = nham ? [nham] : [];
  for (const t of ds) {
    if (chon.length >= n) break;
    if (t !== id && !chon.includes(t) && ![id, ...chon].some(c => xung(t, c))) chon.push(t);
  }
  return chon.slice(0, n);
}
const NGUYEN_AM = 'aeiou', PHU_AM = 'bcdfghklmnprstvw';
export function cauDien(id, so, rnd) {
  const dai = id.length >= 6 ? 2 : 1, vt = 1 + Math.floor(rnd() * (id.length - dai)), dap = id.slice(vt, vt + dai);
  const ds = [dap];
  while (ds.length < so) {
    const x = [...dap].map(c => { const n = NGUYEN_AM.includes(c) ? NGUYEN_AM : PHU_AM; return n[Math.floor(rnd() * n.length)]; }).join('');
    if (!ds.includes(x)) ds.push(x);
  }
  return { vt, dap, ds: tron(ds, rnd) };
}
function datCau(td, tran, muc, rnd) {
  const so = (tran.saiTu[muc.id] ?? 0) >= 2 ? 2 : muc.so;
  let { kieu } = muc, khongTinh = false;
  if (td.yenLang && kieu === 'nghe-hinh') kieu = 'tu-hinh';
  if (td.yenLang && kieu === 'nghe-tu') { kieu = 'hinh-tu'; khongTinh = !muc.nham; }
  if (kieu === 'dien') return { id: muc.id, kieu, khongTinh, ...cauDien(muc.id, so, rnd) };
  return { id: muc.id, kieu, khongTinh, dap: muc.id, ds: tron([muc.id, ...dapAnSai(td, tran, muc.id, so - 1, rnd, muc.nham)], rnd) };
}
// Câu đang hỏi được lưu lại, nên thoát ra vào lại vẫn là câu đó.
export function cauTiep(td, rnd = Math.random) {
  const { tran } = td;
  if (tran.cau) return tran.cau;
  const i = Math.max(0, tran.hang.findIndex(m => m.id !== tran.cuoi));   // tránh hỏi một từ hai lần liền
  [tran.dang] = tran.hang.splice(i, 1);
  return tran.cau = datCau(td, tran, tran.dang, rnd);
}
// Đổi câu nghe đang hỏi sang câu nhìn khi người chơi bật yên lặng giữa trận.
export function batYenLang(td, rnd = Math.random) {
  td.yenLang = true;
  if (td.tran?.cau?.kieu.startsWith('nghe')) td.tran.cau = datCau(td, td.tran, td.tran.dang, rnd);
}

/* ---------- Trả lời ---------- */
function xepLich(w, dung, khongTinh, nay) {
  if (w.traLoi === nay || (dung && khongTinh)) return false;   // chỉ câu đầu tiên trong ngày được tính
  w.traLoi = nay;
  if (!dung) { w.bac = Math.max(0, w.bac - 1); w.den = congNgay(nay, 1); return false; }
  if (w.den > nay) return false;                               // chưa tới hạn: chỉ là luyện thêm
  w.den = congNgay(nay, NGAY_ON[Math.min(w.bac, NGAY_ON.length - 1)]);
  w.bac = Math.min(BAC_CAO, w.bac + 1);
  return true;
}
export function traLoi(td, chon, nay, rnd = Math.random) {
  const { tran } = td, { cau, dang } = tran, { id } = cau, dung = chon === cau.dap;
  const w = td.tu[id] ??= { bac: 0, den: nay, traLoi: null, gap: 0, sai: 0 };
  const kq = { dung, id, kieu: cau.kieu, choQua: false, matTim: false, haQuai: false, goiVien: false, xong: false, xu: 0 };
  w.gap++;
  if (xepLich(w, dung, cau.khongTinh, nay) && !tran.len.includes(id)) tran.len.push(id);

  if (dung) {
    kq.xu = tran.saiTu[id] ? 1 : DO_KHO[cau.kieu];
    tran.xu += kq.xu;
  } else {
    w.sai++;
    tran.saiTu[id] = (tran.saiTu[id] ?? 0) + 1;
    if (!tran.vienBinh && ++tran.buoc >= SO_BUOC) {
      tran.buoc = 0; tran.tim--; kq.matTim = true;
      if (!tran.tim) tran.vienBinh = kq.goiVien = true;
    }
    if (tran.saiTu[id] >= 3) {
      kq.choQua = true;
      if (w.den > congNgay(nay, 1)) w.den = congNgay(nay, 1);
    } else tran.hang.splice(Math.min(tran.hang.length, 2 + Math.floor(rnd() * 2)), 0, dang);
  }
  if (dung || kq.choQua) {
    const quai = tran.quai[tran.q];
    if (--quai.mau <= 0) { kq.haQuai = true; tran.q++; tran.buoc = 0; }
  }
  tran.cuoi = id; tran.cau = tran.dang = null;
  kq.xong = tran.q >= tran.quai.length;
  return kq;
}

export const soSao = tran => tran.vienBinh ? 1 : tran.tim >= 4 ? 3 : 2;
export function ketThuc(td, nay) {
  const { tran } = td, thangTrum = tran.loai === 'trum' && !tran.vienBinh;
  td.xu += tran.xu;
  if (!td.ngayChoi.includes(nay)) td.ngayChoi = [...td.ngayChoi, nay].sort();
  if (thangTrum) td.trum = { thang: td.trum.thang + 1, ngay: nay };
  td.tran = null;
  return { loai: tran.loai, sao: soSao(tran), tim: tran.tim, xu: tran.xu, len: tran.len, canOn: Object.keys(tran.saiTu), thangTrum, vienBinh: tran.vienBinh };
}
