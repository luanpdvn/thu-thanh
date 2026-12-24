// Năm màn hình của game: trang chính, trinh sát, trận đánh, kết quả, đội quân.
import { NHOM, TU, TIM_TU } from './tu-vung.js';
import * as L from './luat.js';
import { hinh, veQuai, veThanh, veTruSo, QUAI, TRUM, SO_CONG_TRINH } from './hinh.js';
import { doc, docSau, ngungDoc, giuLoa, keuCham, keuDung, keuSai, nhacChucMung, ngungNhac } from './am-thanh.js';

const KHOA = 'thu-thanh-tu-vung';
const $ = s => document.querySelector(s);
const man = $('#man'), hop = $('#hop');
const nay = () => L.ngayCua();
const nghia = id => TIM_TU.get(id).nghia;
const cho = ms => new Promise(r => setTimeout(r, ms));

/* ---------- Lưu trong máy ---------- */
let td = L.tienDoMoi();
try { td = L.chuan(JSON.parse(localStorage.getItem(KHOA))) ?? td; } catch { /* dữ liệu hỏng thì bắt đầu lại */ }
let daBaoLoiLuu = false;
function luu() {
  try { localStorage.setItem(KHOA, JSON.stringify(td)); }
  catch { if (!daBaoLoiLuu) bao('Máy không cho lưu tiến độ. Hãy tắt chế độ duyệt web riêng tư.'); daBaoLoiLuu = true; }
}
navigator.storage?.persist?.().catch(() => {});

let henBao;
function bao(chu) {
  const o = $('#bao');
  o.textContent = chu; o.classList.add('hien');
  clearTimeout(henBao); henBao = setTimeout(() => o.classList.remove('hien'), 3500);
}

/* ---------- Tiếng ---------- */
const noi = (id, cham = false) => { if (!td.yenLang) doc(id, cham ? .55 : .9); };
const keu = (f, ...a) => { if (!td.yenLang) f(...a); };

/* ---------- Mẩu dùng chung ---------- */
const LOA = '<svg viewBox="0 0 24 24" class="bt" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8.5q3 3.5 0 7M18.5 6q5 6 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const TIM = co => `<svg viewBox="0 0 24 24" class="tim${co ? '' : ' mat'}" aria-hidden="true"><path d="M12 21C3 14 2 10 3 7c1-4 7-4 9 0 2-4 8-4 9 0 1 3 0 7-9 14z"/></svg>`;
const SAO = co => `<svg viewBox="0 0 24 24" class="sao${co ? '' : ' mat'}" aria-hidden="true"><path d="M12 2l3 6.6 7.2.8-5.3 4.9 1.4 7.1L12 17.8l-6.3 3.6 1.4-7.1L1.8 9.4 9 8.600z"/></svg>`;
const nutNghe = () => td.yenLang ? '' : `<div class="nghe"><button class="nut-loa" data-v="nghe">${LOA}Nghe lại</button><button class="nut-loa nhat" data-v="nghe-cham">Nghe chậm</button></div>`;
const THU = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
const TEN_BAC = ['Tân binh', 'Bậc 1', 'Bậc 2', 'Bậc 3', 'Nhớ chắc', 'Tinh nhuệ'];
const vach = bac => `<span class="vach" aria-hidden="true">${[1, 2, 3, 4, 5].map(i => `<i${i <= bac ? ' class="co"' : ''}></i>`).join('')}</span>`;

let manNay = '', tuNghe = null, dangCho = false, banMoi = null;
function ve(ten, html) {
  manNay = ten;
  document.body.dataset.man = ten;
  man.innerHTML = html;
  scrollTo(0, 0);
  man.focus({ preventScroll: true });
}

/* ---------- 1. Trang chính ---------- */
function moTaTran() {
  if (td.tran) return 'Trận đang dở, chạm để chơi tiếp';
  const { loai, moi, on } = L.xepTran(td, nay());
  if (loai === 'luyen') return 'Hôm nay đã xong, đánh thêm cho nhớ';
  return [moi.length && `${moi.length} từ mới`, on.length && `${on.length} từ ôn`].filter(Boolean).join(', ');
}
function trangChinh() {
  ngungDoc();
  const n = nay(), tuan = L.tuanNay(td, n), so = tuan.filter(x => x.choi).length;
  const choOn = L.choOn(td, n).length, deDanh = L.choNghe(td, n).length, daCo = Object.keys(td.tu).length, trum = L.trumMo(td, n);
  ve('chinh', `
    <section class="bau-troi">
      <header><h1>Thủ Thành Từ Vựng</h1><span class="xu">${td.xu} xu</span></header>
      ${veThanh(td.trum.thang)}
    </section>
    <section class="duoi">
      ${banMoi ? '<button class="ban-moi" data-v="cap-nhat">Có bản mới. Chạm để cập nhật</button>' : ''}
      <button class="nut lon" data-v="danh"><b>${td.tran ? 'Đánh tiếp' : 'Đánh ngay'}</b><span>${moTaTran()}</span></button>
      ${trum && !td.tran ? `<button class="nut-trum" data-v="danh-trum">${veQuai(-1)}<span><b>Trùm “${TRUM[0]}” đang tới</b>8 từ bạn hay sai nhất</span></button>` : ''}
      ${deDanh ? `<p class="ghi-chu">${deDanh} từ cần nghe đang chờ. Bật tiếng trong Đội quân để ôn.</p>` : ''}
      <div class="tuan">
        <p><b>Tuần này: ${so} trên ${L.MUC_TIEU_TUAN} ngày</b>${so >= L.MUC_TIEU_TUAN ? ' Đạt mục tiêu!' : ''}</p>
        <ol>${tuan.map((x, i) => `<li class="${x.choi ? 'co' : ''}${x.nay ? ' nay' : ''}"><i>${x.choi ? '✓' : ''}</i>${THU[i]}<span class="an">${x.choi ? ' đã chơi' : ' chưa chơi'}</span></li>`).join('')}</ol>
      </div>
      <button class="hang-quan" data-v="doi-quan"><span><b>Đội quân ${daCo}/${TU.length} từ</b>${L.nhoChac(td)} từ nhớ chắc, ${choOn} từ cần ôn</span><i aria-hidden="true">›</i></button>
      ${caiDuoc() ? '<p class="ghi-chu">Để cài lên iPhone: mở bằng Safari, chạm nút Chia sẻ rồi chọn “Thêm vào MH chính”.</p>' : ''}
    </section>`);
}
const caiDuoc = () => /iPhone|iPad|iPod/.test(navigator.userAgent) && navigator.standalone !== true;

/* ---------- 2. Trinh sát ---------- */
function vaoTran() {
  if (td.tran.xem !== null) trinhSat(); else tranDanh();
}
function trinhSat() {
  const { moi, xem } = td.tran, id = tuNghe = moi[xem], t = TIM_TU.get(id);
  ve('trinh-sat', `
    <header class="dau"><button class="lui" data-v="ve-nha" aria-label="Về trang chính">‹</button><h1>Trinh sát</h1><span>${xem + 1}/${moi.length}</span></header>
    <section class="the-moi">
      <div class="khung-hinh">${hinh(id, t.nghia)}</div>
      <p class="chu-anh" lang="en">${id}</p>
      <p class="chu-viet">${t.nghia}</p>
      ${td.yenLang ? '<p class="ghi-chu">Đang yên lặng nên không có tiếng đọc.</p>' : nutNghe()}
    </section>
    <footer class="chan"><button class="nut" data-v="xem-tiep">${xem + 1 < moi.length ? 'Từ tiếp theo' : 'Vào trận'}</button></footer>`);
  noi(id);
  docSau2(id);
}
// Đọc lần hai sau một quãng nghỉ, nếu vẫn đang ở đúng từ đó.
let henDoc;
function docSau2(id) {
  clearTimeout(henDoc);
  henDoc = setTimeout(() => { if (manNay === 'trinh-sat' && tuNghe === id) noi(id); }, 1900);
}

/* ---------- 3. Trận đánh ---------- */
const HOI = {
  'nghe-hinh': 'Nghe rồi chọn hình đúng', 'tu-hinh': 'Chọn hình của từ này', 'hinh-tu': 'Hình này là từ nào?',
  'nghe-tu': 'Nghe rồi chọn từ đúng', dien: 'Chọn chữ còn thiếu',
};
function deBai(c) {
  if (c.kieu.startsWith('nghe')) return `<div class="de-nghe"><button class="loa-lon" data-v="nghe" aria-label="Nghe lại">${LOA}</button><div class="nghe"><button class="nut-loa nhat" data-v="nghe-cham">Nghe chậm</button><button class="nut-loa nhat" data-v="yen-lang">Không nghe được?</button></div></div>`;
  if (c.kieu === 'tu-hinh') return `<p class="chu-anh" lang="en">${c.id}</p>`;
  const o = `<div class="khung-hinh nho">${hinh(c.id, nghia(c.id))}</div>`;
  if (c.kieu === 'hinh-tu') return o;
  return `${o}<p class="chu-anh thieu" lang="en">${c.id.slice(0, c.vt)}<u>${'&nbsp;'.repeat(c.dap.length * 2)}</u>${c.id.slice(c.vt + c.dap.length)}</p>`;
}
const hangTim = tran => `<span class="tim-hang" role="img" aria-label="Thành còn ${tran.tim} tim">${tran.vienBinh ? '<b class="vien">Viện binh</b>' : Array.from({ length: L.SO_TIM }, (_, i) => TIM(i < tran.tim)).join('')}</span>`;
function tranDanh() {
  const { tran } = td, q = tran.quai[tran.q], c = L.cauTiep(td);
  luu();
  dangCho = false;
  tuNghe = c.id;
  const laHinh = c.kieu.endsWith('-hinh');
  ve('tran', `
    <section class="chien-truong" style="--buoc:${tran.buoc}">
      <header><button class="lui" data-v="ve-nha" aria-label="Tạm dừng, về trang chính">‹</button>
        ${hangTim(tran)}
        <span>${q.hinh < 0 ? 'Trùm' : `Quái ${tran.q + 1}/${tran.quai.length}`}</span></header>
      <div class="san">
        <div class="thanh">${veTruSo()}</div>
        <div class="vet" aria-hidden="true"><i></i><i></i><i></i></div>
        <div class="dan" aria-hidden="true"></div>
        <div class="quai"><p>${q.hinh < 0 ? TRUM[0] : QUAI[q.hinh][0]}</p><div class="mau" role="img" aria-label="Quái còn ${q.mau} máu">${Array.from({ length: q.day }, (_, i) => `<i${i < q.mau ? ' class="co"' : ''}></i>`).join('')}</div>${veQuai(q.hinh)}</div>
      </div>
    </section>
    <section class="cau-hoi">
      <h1>${HOI[c.kieu]}</h1>
      <div class="de">${deBai(c)}</div>
      <div class="dap-an ${laHinh ? 'o-hinh' : 'o-chu'} so-${c.ds.length}">
        ${c.ds.map(x => `<button data-v="chon" data-x="${x}"${laHinh ? '' : ' lang="en"'}>${laHinh ? hinh(x, nghia(x)) : x}</button>`).join('')}
      </div>
    </section>
    <section class="bao-kq" aria-live="assertive"></section>`);
  if (c.kieu.startsWith('nghe')) noi(c.id);
}

async function chon(nut) {
  if (dangCho) return;
  dangCho = true;
  ngungDoc();
  const c = td.tran.cau, x = nut.dataset.x, { tran } = td, loai = L.DO_KHO[c.kieu];
  const kq = L.traLoi(td, x, nay());
  const cuoi = kq.xong ? L.ketThuc(td, nay()) : null;   // chốt sổ ngay, phòng khi app bị tắt giữa hoạt cảnh
  luu();
  for (const b of man.querySelectorAll('[data-v=chon]')) {
    b.disabled = true;
    if (b.dataset.x === c.dap) b.classList.add('dung');
    else b.classList.add(b === nut ? 'sai' : 'mo');
  }
  const truong = man.querySelector('.chien-truong');
  const sang = () => {
    if (!man.contains(truong)) return;                  // người chơi đã thoát ra
    if (cuoi) ketQua(cuoi); else tranDanh();
  };
  if (kq.dung) {
    truong.classList.add('ban', 'don-' + loai);
    keu(keuDung, loai * 2);
    man.querySelector('.cau-hoi h1').outerHTML = `<p class="bao-dung" role="status"><b>✓ <span lang="en">${c.id}</span></b> ${nghia(c.id)}<em>+${kq.xu} xu</em></p>`;
    if (c.kieu === 'dien') man.querySelector('.thieu').innerHTML = `${c.id.slice(0, c.vt)}<u class="day">${c.dap}</u>${c.id.slice(c.vt + c.dap.length)}`;
    if (!td.yenLang) docSau(() => noi(c.id), 350);
    await cho(420);
    truong.classList.add(kq.haQuai ? 'ha' : 'trung');
    truong.querySelector('.mau .co:last-of-type, .mau .co')?.classList.add('roi');
    await cho(kq.haQuai ? 1150 : 900);
    return sang();
  }
  // Sai: dừng lại cho người chơi xem từ đúng, tự bấm mới đi tiếp.
  truong.style.setProperty('--buoc', kq.matTim ? 3 : tran.buoc);
  if (kq.matTim) { truong.classList.add('mat-tim'); truong.querySelector('.tim-hang').outerHTML = hangTim(tran); }
  keu(keuSai);
  const them = kq.goiVien ? 'Thành hết tim, viện binh đã tới! Bạn cứ đánh nốt.' : kq.choQua ? 'Cho qua từ này, mai ôn lại.' : kq.matTim ? 'Quái chạm thành, mất 1 tim.' : 'Từ này sẽ quay lại sau vài câu.';
  man.querySelector('.bao-kq').innerHTML = `<div class="sai"><div class="khung-hinh nho">${hinh(c.id)}</div>
    <div><p class="nhan">✗ Đáp án đúng</p><p class="chu-anh" lang="en">${c.id}</p><p>${nghia(c.id)}</p></div>
    ${nutNghe()}<p class="ghi-chu">${them}</p><button class="nut" data-v="tiep">Tiếp tục</button></div>`;
  tiepTuc = sang;
  man.querySelector('[data-v=tiep]').focus({ preventScroll: true });
  if (!td.yenLang) docSau(() => noi(c.id), 850);
}
let tiepTuc = null;

/* ---------- 4. Kết quả ---------- */
function ketQua(k) {
  const o = (ten, ds, lop) => ds.length ? `<h2>${ten}</h2><ul class="ds-tu ${lop}">${ds.map(id => `<li><button data-v="xem-tu" data-x="${id}">${hinh(id)}<span><b lang="en">${id}</b>${nghia(id)}</span></button></li>`).join('')}</ul>` : '';
  const ten = k.loai === 'trum' ? (k.thangTrum ? 'Đã hạ trùm!' : 'Trùm đã rút lui') : k.sao === 3 ? 'Giữ thành xuất sắc!' : k.sao === 2 ? 'Giữ được thành!' : 'Viện binh cứu thành!';
  const phu = k.loai !== 'trum' ? (k.vienBinh ? 'Không sao, các từ khó sẽ quay lại để bạn ôn.' : `Thành còn ${k.tim} trên ${L.SO_TIM} tim.`)
    : k.thangTrum ? (td.trum.thang <= SO_CONG_TRINH ? 'Thành của bạn có thêm một công trình mới.' : 'Thành của bạn vẫn vững vàng.') : 'Bạn có thể đánh lại bất cứ lúc nào.';
  ve('ket-qua', `
    <section class="tong-ket">
      <div class="ba-sao" role="img" aria-label="${k.sao} trên 3 sao">${[1, 2, 3].map(i => SAO(i <= k.sao)).join('')}</div>
      <h1>${ten}</h1><p>${phu}</p><p class="xu">+${k.xu} xu</p>
      ${k.thangTrum ? veThanh(td.trum.thang) : ''}
    </section>
    <section class="duoi">
      ${o('Từ vừa lên bậc', k.len, 'len')}${o('Từ cần xem lại', k.canOn, 'can')}
      ${!k.len.length && !k.canOn.length ? '<p class="ghi-chu">Bạn trả lời đúng hết. Lịch ôn giữ nguyên vì các từ này chưa tới hạn.</p>' : ''}
    </section>
    <footer class="chan"><button class="nut" data-v="ve-nha">Về thành</button></footer>`);
  if (k.sao > 1) keu(nhacChucMung, k.sao === 3);
}

/* ---------- 5. Đội quân ---------- */
function doiQuan() {
  const n = nay();
  ve('doi-quan', `
    <header class="dau"><button class="lui" data-v="ve-nha" aria-label="Về trang chính">‹</button><h1>Đội quân</h1><span>${Object.keys(td.tu).length}/${TU.length}</span></header>
    <section class="duoi">
      ${NHOM.map(g => `<h2>${g.ten}</h2><ul class="linh">${g.tu.map(t => {
        const w = td.tu[t.id];
        return w ? `<li><button data-v="xem-tu" data-x="${t.id}" class="${w.den <= n ? 'met' : ''}">${hinh(t.id)}<b lang="en">${t.id}</b>${vach(w.bac)}${w.den <= n ? '<em>Cần ôn</em>' : ''}<span class="an">${TEN_BAC[w.bac]}</span></button></li>`
          : `<li class="chua"><span aria-hidden="true">?</span><small>Ngày ${t.ngay}</small></li>`;
      }).join('')}</ul>`).join('')}
      <h2>Âm thanh</h2>
      <label class="gat"><span><b>Yên lặng</b>Tắt tiếng, chỉ hỏi bằng hình và chữ. Từ cần nghe để dành cho lần sau.</span><input type="checkbox" role="switch" data-doi="yen-lang"${td.yenLang ? ' checked' : ''}></label>
      <h2>Sao lưu</h2>
      <p class="ghi-chu">Tiến độ chỉ nằm trong máy này. Xóa app là mất, nên thỉnh thoảng hãy lưu một bản.</p>
      <div class="hai-nut"><button class="nut phu" data-v="sao-luu">Lưu bản sao</button><button class="nut phu" data-v="khoi-phuc">Khôi phục</button></div>
    </section>`);
}
function xemTu(id) {
  tuNghe = id;
  const t = TIM_TU.get(id), w = td.tu[id], con = L.cachNgay(nay(), w.den);
  moHop(`<div class="khung-hinh">${hinh(id, t.nghia)}</div><p class="chu-anh" lang="en">${id}</p><p class="chu-viet">${t.nghia}</p>
    ${nutNghe()}<details><summary>Xem phiên âm</summary><p lang="en">/${t.am}/</p></details>
    <p class="ghi-chu">${vach(w.bac)} ${TEN_BAC[w.bac]}. ${con <= 0 ? 'Cần ôn hôm nay' : con === 1 ? 'Ôn lại vào ngày mai' : `Ôn lại sau ${con} ngày`}. Đã gặp ${w.gap} lần, sai ${w.sai} lần.</p>
    <button class="nut" data-v="dong">Đóng</button>`);
  noi(id);
}
function moHop(html) { hop.innerHTML = html; if (!hop.open) hop.showModal(); }

async function saoLuu() {
  const ten = `thu-thanh-${nay()}.json`, chu = JSON.stringify({ ...td, tran: null });
  const f = new File([chu], ten, { type: 'application/json' });
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [f] })) {
    try { await navigator.share({ files: [f] }); bao('Đã lưu bản sao.'); } catch (e) { if (e.name !== 'AbortError') bao('Chưa lưu được, hãy thử lại.'); }
    return;
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(f); a.download = ten; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1e4);
  bao('Đã lưu bản sao vào mục Tải về.');
}
let choNhap = null;
$('#chon-tep').addEventListener('change', async e => {
  const [f] = e.target.files;
  e.target.value = '';
  if (!f) return;
  try { choNhap = L.chuan(JSON.parse(await f.text()), false); } catch { choNhap = null; }
  if (!choNhap) return bao('Tệp này không phải bản sao của game.');
  moHop(`<h2>Khôi phục bản sao?</h2><p>Bản sao có ${Object.keys(choNhap.tu).length} từ và ${choNhap.xu} xu. Tiến độ hiện tại (${Object.keys(td.tu).length} từ, ${td.xu} xu) sẽ bị thay thế.</p>
    <div class="hai-nut"><button class="nut phu" data-v="dong">Không</button><button class="nut" data-v="nhan-ban-sao">Thay thế</button></div>`);
});

/* ---------- Chạm ---------- */
const VIEC = {
  danh() { if (!td.tran) L.taoTran(td, nay()); luu(); vaoTran(); },
  'danh-trum'() { L.taoTran(td, nay(), { trum: true }); luu(); vaoTran(); },
  've-nha'() { ngungNhac(); trangChinh(); },
  'xem-tiep'() { td.tran.xem = td.tran.xem + 1 < td.tran.moi.length ? td.tran.xem + 1 : null; luu(); vaoTran(); },
  nghe() { clearTimeout(henDoc); noi(tuNghe); },
  'nghe-cham'() { clearTimeout(henDoc); noi(tuNghe, true); },
  'yen-lang'() { if (dangCho) return; ngungDoc(); L.batYenLang(td); bao('Đã chuyển sang yên lặng. Bật lại tiếng trong Đội quân.'); tranDanh(); },
  chon,
  tiep() { const f = tiepTuc; tiepTuc = null; ngungDoc(); f?.(); },
  'doi-quan': doiQuan,
  'xem-tu': nut => xemTu(nut.dataset.x),
  dong() { hop.close(); },
  'sao-luu': saoLuu,
  'khoi-phuc'() { $('#chon-tep').click(); },
  'nhan-ban-sao'() { td = choNhap; choNhap = null; luu(); hop.close(); doiQuan(); bao('Đã khôi phục tiến độ.'); },
  'cap-nhat'() { banMoi?.postMessage('dung-ban-moi'); },
};
document.addEventListener('click', e => {
  if (e.target === hop) return hop.close();
  const nut = e.target.closest('[data-v]');
  if (!nut || nut.disabled) return;
  if (!td.yenLang) giuLoa();
  if (!['chon', 'nghe', 'nghe-cham', 'xem-tu'].includes(nut.dataset.v)) keu(keuCham);
  VIEC[nut.dataset.v](nut);
});
document.addEventListener('change', e => {
  if (e.target.dataset.doi !== 'yen-lang') return;
  if (e.target.checked) { ngungDoc(); L.batYenLang(td); } else td.yenLang = false;
  luu();
});
hop.addEventListener('close', ngungDoc);
// Mở lại app sang ngày khác thì số từ cần ôn phải tính lại.
document.addEventListener('visibilitychange', () => { if (document.hidden) ngungDoc(); else if (manNay === 'chinh') trangChinh(); });

/* ---------- Chạy không cần mạng ---------- */
const mayThu = ['localhost', '127.0.0.1'].includes(location.hostname) && !location.search.includes('sw');
if ('serviceWorker' in navigator && !mayThu) {
  const daCo = !!navigator.serviceWorker.controller;
  let nap = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (daCo && !nap) { nap = true; location.reload(); } });
  const coBan = sw => { banMoi = sw; if (manNay === 'chinh') trangChinh(); };
  navigator.serviceWorker.register('./sw.js').then(r => {
    if (r.waiting && daCo) coBan(r.waiting);
    r.addEventListener('updatefound', () => {
      const sw = r.installing;
      sw.addEventListener('statechange', () => { if (sw.state === 'installed' && navigator.serviceWorker.controller) coBan(sw); });
    });
  }).catch(() => {});
}
trangChinh();
