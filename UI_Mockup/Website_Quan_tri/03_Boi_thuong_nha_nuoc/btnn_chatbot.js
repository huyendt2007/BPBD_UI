/*
 * btnn_chatbot.js — Khung chat «Hỏi đáp tự động» ở góc phải dưới Website Quản trị (thay mục menu Hỏi đáp tự động).
 * Nạp ở khung ngoài HomePageAdmin.html, HomePageBTNN.html, sau btnn_hoi_dap_tu_dong.js (thư viện câu hỏi, cách tìm câu trả lời, lịch sử).
 * Khung chat nằm ngoài iframe nội dung nên hội thoại giữ nguyên khi người dùng chuyển chức năng.
 * SRS: Tai_lieu_SRS/03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_HoiDap_TuDong.md
 * Mở sẵn khung chat: thêm tham số ?hoidap=1 vào địa chỉ trang chủ.
 */
(function () {
    'use strict';
    if (!window.HDTD || document.getElementById('cbtNut')) return;
    const NGUON = document.currentScript.src;

    const TEN = 'Hỏi đáp tự động', MOI_LAN = 20, SO_THUONG_GAP = 3;
    const MSG = {
        batBuoc: 'Đây là trường bắt buộc', saoChep: 'Đã sao chép nội dung vào bộ nhớ tạm.', danhGia: 'Gửi đánh giá thành công.',
        chuaThay: 'Chưa tìm thấy câu trả lời phù hợp. Vui lòng nhập câu hỏi chi tiết hơn.',
        rong: 'Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.', ngay: 'Từ ngày không được lớn hơn Đến ngày'
    };

    const CSS = `
.cbt-nut{position:fixed;right:24px;bottom:24px;z-index:900;width:48px;height:48px;border:0;border-radius:50%;background:#2563EB;color:#fff;font-size:20px;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 16px rgba(0,0,0,.2);transition:background-color .2s,bottom .2s}
.cbt-nut:hover{background:#1D4ED8}
.cbt-nut[hidden],.cbt [hidden]{display:none!important}
.cbt-nut:focus-visible,.cbt button:focus-visible,.cbt a:focus-visible{outline:2px solid #2563EB;outline-offset:2px}
.cbt{position:fixed;right:24px;bottom:24px;z-index:901;width:420px;max-width:calc(100vw - 32px);height:640px;max-height:calc(100vh - 48px);background:#fff;border:1px solid #D9D9D9;border-radius:8px;box-shadow:0 6px 16px rgba(0,0,0,.08),0 9px 28px 8px rgba(0,0,0,.05);display:flex;flex-direction:column;overflow:hidden;color:#1F1F1F;font-size:14px;line-height:1.5714;text-align:left}
.cbt[hidden]{display:none}
.cbt button,.cbt input,.cbt select,.cbt textarea{font:inherit;color:inherit}
.cbt-dau{display:flex;align-items:center;gap:8px;padding:12px 12px 12px 16px;background:#2563EB;color:#fff;flex:none}
.cbt-dau h2{flex:1;margin:0;font-size:16px;font-weight:600;line-height:24px;color:#fff}
.cbt-dau button{width:32px;height:32px;border:0;border-radius:6px;background:transparent;color:#fff;font-size:16px;cursor:pointer;flex:none}
.cbt-dau button:hover{background:rgba(255,255,255,.18)}
.cbt-dau button:focus-visible{outline-color:#fff;outline-offset:-2px}
.cbt-man{flex:1;min-height:0;display:flex;flex-direction:column}
.cbt-cuon{flex:1;min-height:0;overflow-y:auto;padding:16px;background:#F5F5F5}
.cbt-log{display:flex;flex-direction:column;gap:12px}
.cbt-tin{max-width:92%;padding:8px 12px;border-radius:8px;overflow-wrap:anywhere}
.cbt-tin.hoi{align-self:flex-end;background:#2563EB;color:#fff;border-bottom-right-radius:2px;white-space:pre-wrap}
.cbt-tin.dap{align-self:flex-start;background:#fff;border:1px solid #F0F0F0;border-bottom-left-radius:2px}
.cbt-tin.dap.rong{width:92%}
.cbt-cho{display:flex;gap:4px;align-items:center;height:22px}
.cbt-cho i{width:6px;height:6px;border-radius:50%;background:#8C8C8C;animation:cbtCho 1.2s infinite ease-in-out}
.cbt-cho i:nth-child(2){animation-delay:.15s}.cbt-cho i:nth-child(3){animation-delay:.3s}
@keyframes cbtCho{0%,80%,100%{opacity:.25}40%{opacity:1}}
@media (prefers-reduced-motion:reduce){.cbt-cho i{animation:none}}
.cbt-nhan{display:block;color:#595959}
.cbt-phan{margin-top:8px;padding-top:8px;border-top:1px solid #F0F0F0}
.cbt-canh-bao{display:flex;gap:8px;align-items:flex-start}
.cbt-canh-bao>i{color:#FAAD14;line-height:22px}
.cbt-goi-y{display:flex;flex-direction:column;gap:8px;margin-top:8px}
.cbt-goi-y button{padding:4px 12px;border:1px solid #91CAFF;border-radius:6px;background:#F0F7FF;color:#1D4ED8;text-align:left;cursor:pointer}
.cbt-goi-y button:hover{border-color:#2563EB;background:#E0EFFF}
.cbt-tep{display:flex;flex-direction:column;gap:4px;align-items:flex-start}
.cbt-tep a{color:#1D4ED8;text-decoration:none}.cbt-tep a:hover{text-decoration:underline}
.cbt-tep i{margin-right:8px;color:#DC2626}
.cbt-hang{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.cbt-hang.cuoi{justify-content:flex-end}
.cbt-btn{height:32px;padding:0 12px;border:1px solid #D9D9D9;border-radius:6px;background:#fff;cursor:pointer;display:inline-flex;align-items:center;gap:8px;white-space:nowrap}
.cbt-btn:hover{border-color:#2563EB;color:#2563EB}
.cbt-btn.chinh{background:#2563EB;border-color:#2563EB;color:#fff}.cbt-btn.chinh:hover{background:#1D4ED8;border-color:#1D4ED8;color:#fff}
.cbt-btn.vuong{width:32px;padding:0;justify-content:center;flex:none}
.cbt-btn[aria-expanded=true]{border-color:#2563EB;color:#2563EB}
.cbt-diem-da-cham{margin-left:auto;display:inline-flex;gap:8px;align-items:center}
.cbt-diem-da-cham i,.cbt-sao .on{color:#FAAD14}
.cbt-form>div+div{margin-top:8px}
.cbt-sao{display:flex;align-items:center;gap:4px}
.cbt-sao button{width:32px;height:32px;border:0;background:none;font-size:20px;color:#BFBFBF;cursor:pointer}
.cbt-sao span{margin-left:4px}
.cbt-chon{display:flex;gap:16px;min-height:32px;align-items:center}
.cbt-chon label{display:inline-flex;gap:8px;align-items:center;cursor:pointer}
.cbt-bb{color:#DC2626;margin-left:4px}
.cbt-o{width:100%;height:32px;padding:4px 11px;border:1px solid #D9D9D9;border-radius:6px;background:#fff;outline:0}
textarea.cbt-o{height:auto;resize:none;display:block}
.cbt-o:focus{border-color:#2563EB;box-shadow:0 0 0 2px rgba(37,99,235,.12)}
.cbt-o.sai{border-color:#DC2626}
.cbt-o::placeholder{color:#8C8C8C}
.cbt-loi{color:#DC2626}
.cbt-dem{margin-left:auto;color:#8C8C8C}
.cbt-duoi{display:flex;gap:8px;min-height:22px;margin-top:4px}
.cbt-nhap{flex:none;padding:12px 16px 8px;border-top:1px solid #F0F0F0;background:#fff}
.cbt-nhap .cbt-hang{align-items:flex-end;flex-wrap:nowrap}
.cbt-nhap textarea{max-height:110px;overflow-y:auto}
.cbt-loc{flex:none;padding:12px 16px;border-bottom:1px solid #F0F0F0;background:#fff}
.cbt-loc>.cbt-hang{flex-wrap:nowrap}
.cbt-luoi{display:grid;grid-template-columns:1fr 1fr;gap:8px 12px;margin:8px 0 12px}
.cbt-luoi label{display:block;margin-bottom:4px}
.cbt-luoi>div{min-width:0}
.cbt-the{display:block;width:100%;padding:12px;border:1px solid #F0F0F0;border-radius:8px;background:#fff;text-align:left;cursor:pointer}
.cbt-the+.cbt-the{margin-top:8px}
.cbt-the:hover{border-color:#2563EB}
.cbt-the>.cbt-hang{justify-content:space-between}
.cbt-the .cbt-hang span:first-child{color:#595959}
.cbt-2dong{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-top:4px}
.cbt-2dong.phu{color:#595959}
.cbt-tag{display:inline-block;padding:0 8px;border:1px solid;border-radius:4px;font-size:12px;line-height:20px;white-space:nowrap}
.cbt-tag.xanh{color:#15803D;background:#F0FDF4;border-color:#BBF7D0}
.cbt-tag.vang{color:#B45309;background:#FFFBEB;border-color:#FDE68A}
.cbt-tag.do{color:#B91C1C;background:#FEF2F2;border-color:#FECACA}
.cbt-trong{padding:24px 0;text-align:center;font-style:italic;color:#595959}
.cbt-xem-them{text-align:center;margin-top:12px}
.cbt-khoi{padding:12px;border:1px solid #F0F0F0;border-radius:8px;background:#fff}
.cbt-khoi+.cbt-khoi{margin-top:12px}
.cbt-khoi h3{margin:0 0 8px;font-size:16px;font-weight:600;line-height:24px}
.cbt-khoi .cbt-hang h3{flex:1;margin:0}
.cbt-khoi .cbt-hang:first-child{margin-bottom:8px}
.cbt-khoi .cbt-muc+.cbt-muc{margin-top:8px}
.cbt-bao{position:absolute;left:16px;right:16px;top:64px;padding:8px 12px;border-radius:6px;background:#fff;box-shadow:0 6px 16px rgba(0,0,0,.16);display:flex;gap:8px;align-items:center;opacity:0;visibility:hidden;transition:opacity .2s}
.cbt-bao.hien{opacity:1;visibility:visible}
.cbt-bao i{color:#16A34A}
@media (max-width:480px){.cbt{right:0;bottom:0;width:100vw;max-width:none;height:100vh;max-height:none;border-radius:0;border:0}}
`;

    const e = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const the = (ten, css) => `<span class="cbt-tag ${css}">${ten}</span>`;
    const theKq = r => the(r.ketQua, r.ketQua === HDTD.DA_TL ? 'xanh' : 'vang');
    const theDg = d => the(d, d === 'Hữu ích' ? 'xanh' : 'do');
    const diem = r => `${r.diem}/5 <i class="fa-solid fa-star" aria-hidden="true"></i>`;
    const tenTep = f => typeof f === 'string' ? f : (f.name || (f.file && f.file.name) || '');
    const tep = r => `<div class="cbt-tep">${r.files.map(f => `<a href="#" data-tep="${e(tenTep(f))}"><i class="fa-solid ${/\.docx?$/i.test(tenTep(f)) ? 'fa-file-word' : 'fa-file-pdf'}" aria-hidden="true"></i>${e(tenTep(f))}</a>`).join('')}</div>`;
    const chon = (id, nhan, ds) => `<div><label for="${id}">${nhan}</label><select id="${id}" class="cbt-o">${ds.map(([v, t]) => `<option value="${e(v)}">${e(t)}</option>`).join('')}</select></div>`;
    const oNgay = (id, nhan) => `<div><label for="${id}">${nhan}</label><input id="${id}" class="cbt-o" placeholder="dd/mm/yyyy" autocomplete="off"></div>`;

    document.head.insertAdjacentHTML('beforeend', `<style id="cbtCss">${CSS}</style>`);
    document.body.insertAdjacentHTML('beforeend', `
<button type="button" class="cbt-nut" id="cbtNut" title="${TEN}" aria-label="${TEN}" aria-controls="cbtKhung" aria-expanded="false"><i class="fa-solid fa-robot" aria-hidden="true"></i></button>
<section class="cbt" id="cbtKhung" role="dialog" aria-labelledby="cbtTen" hidden>
    <header class="cbt-dau">
        <button type="button" id="cbtLui" title="Quay lại" aria-label="Quay lại" hidden><i class="fa-solid fa-arrow-left" aria-hidden="true"></i></button>
        <h2 id="cbtTen">${TEN}</h2>
        <button type="button" id="cbtLs" title="Lịch sử hỏi đáp" aria-label="Lịch sử hỏi đáp"><i class="fa-solid fa-clock-rotate-left" aria-hidden="true"></i></button>
        <button type="button" id="cbtDong" title="Đóng" aria-label="Đóng"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>
    </header>
    <div class="cbt-man" data-man="chat">
        <div class="cbt-cuon" id="cbtCuon"><div class="cbt-log" id="cbtLog" role="log" aria-live="polite"></div></div>
        <form class="cbt-nhap" id="cbtNhap" novalidate>
            <div class="cbt-hang">
                <textarea id="cbtHoi" class="cbt-o" rows="1" maxlength="1000" aria-label="Câu hỏi" placeholder="Nhập câu hỏi về lĩnh vực bồi thường nhà nước..."></textarea>
                <button type="submit" class="cbt-btn chinh vuong" title="Gửi câu hỏi" aria-label="Gửi câu hỏi"><i class="fa-solid fa-paper-plane" aria-hidden="true"></i></button>
            </div>
            <div class="cbt-duoi"><span class="cbt-loi" id="cbtLoiHoi" role="alert"></span><span class="cbt-dem" id="cbtDem">0/1000</span></div>
        </form>
    </div>
    <div class="cbt-man" data-man="ls" hidden>
        <div class="cbt-loc" id="cbtLoc" role="search">
            <div class="cbt-hang">
                <input id="cbtLocHoi" class="cbt-o" maxlength="500" aria-label="Câu hỏi" placeholder="Nhập câu hỏi..." autocomplete="off">
                <button type="button" class="cbt-btn chinh vuong" id="cbtTimNhanh" data-tim title="Tìm kiếm" aria-label="Tìm kiếm"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i></button>
                <button type="button" class="cbt-btn vuong" id="cbtMoLoc" title="Mở rộng" aria-label="Bộ lọc" aria-expanded="false" aria-controls="cbtLocThem"><i class="fa-solid fa-filter" aria-hidden="true"></i></button>
            </div>
            <div id="cbtLocThem" hidden>
                <div class="cbt-luoi">
                    <div><label for="cbtLocTl">Câu trả lời</label><input id="cbtLocTl" class="cbt-o" maxlength="500" placeholder="Nhập câu trả lời..." autocomplete="off"></div>
                    ${chon('cbtLocKq', 'Kết quả trả lời', [['', 'Tất cả'], [HDTD.DA_TL, HDTD.DA_TL], [HDTD.CHUA_TL, HDTD.CHUA_TL]])}
                    ${chon('cbtLocDiem', 'Điểm', [['', 'Tất cả'], ...[5, 4, 3, 2, 1].map(n => [n, n + ' sao']), ['0', 'Chưa chấm điểm']])}
                    ${chon('cbtLocDg', 'Đánh giá', [['', 'Tất cả'], ['Hữu ích', 'Hữu ích'], ['Chưa hữu ích', 'Chưa hữu ích'], ['Chưa đánh giá', 'Chưa đánh giá']])}
                    ${oNgay('cbtLocTu', 'Từ ngày')}${oNgay('cbtLocDen', 'Đến ngày')}
                </div>
                <div class="cbt-loi" id="cbtLoiTu" role="alert" hidden>${MSG.ngay}</div>
                <div class="cbt-hang cuoi">
                    <button type="button" class="cbt-btn" id="cbtXoaLoc"><i class="fa-solid fa-filter-circle-xmark" aria-hidden="true"></i>Xóa bộ lọc</button>
                    <button type="button" class="cbt-btn chinh" data-tim><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>Tìm kiếm</button>
                </div>
            </div>
        </div>
        <div class="cbt-cuon" id="cbtDs"></div>
    </div>
    <div class="cbt-man" data-man="ct" hidden><div class="cbt-cuon" id="cbtCt"></div></div>
    <div class="cbt-bao" id="cbtBao" role="status"><i class="fa-solid fa-circle-check" aria-hidden="true"></i><span></span></div>
</section>`);

    const $ = id => document.getElementById(id);
    const khung = $('cbtKhung'), nut = $('cbtNut'), log = $('cbtLog'), cuon = $('cbtCuon'), oHoi = $('cbtHoi');
    const phien = new Map();    // câu hỏi trong hội thoại đang mở: mã lịch sử -> bản ghi

    function bao(chu) {
        const b = $('cbtBao'); b.lastElementChild.textContent = chu; b.classList.add('hien');
        clearTimeout(bao.hen); bao.hen = setTimeout(() => b.classList.remove('hien'), 3000);
    }
    async function saoChep(html) {
        const t = HDTD.chu(html);
        try { await navigator.clipboard.writeText(t); }
        catch (x) { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); }
        bao(MSG.saoChep);
    }

    /* ---------- Mở, đóng, chuyển màn trong khung chat ---------- */
    let man = 'chat';
    const TIEU_DE = { chat: TEN, ls: 'Lịch sử hỏi đáp', ct: 'Chi tiết hỏi đáp' };
    function chuyen(m) {
        man = m;
        khung.querySelectorAll('.cbt-man').forEach(x => { x.hidden = x.dataset.man !== m; });
        $('cbtTen').textContent = TIEU_DE[m];
        $('cbtLui').hidden = m === 'chat'; $('cbtLs').hidden = m !== 'chat';
        if (m === 'chat') { cuon.scrollTop = cuon.scrollHeight; oHoi.focus(); } else $('cbtLui').focus();
    }
    function mo() { khung.hidden = false; nut.hidden = true; nut.setAttribute('aria-expanded', 'true'); if (man === 'chat') chuyen('chat'); else $('cbtLui').focus(); }
    function dong() { khung.hidden = true; nut.hidden = false; nut.setAttribute('aria-expanded', 'false'); datNut(); nut.focus(); }
    nut.onclick = mo; $('cbtDong').onclick = dong;
    $('cbtLs').onclick = () => { napLich(); xoaLoc(); chuyen('ls'); };
    $('cbtLui').onclick = () => chuyen(man === 'ct' ? 'ls' : 'chat');
    khung.addEventListener('keydown', x => { if (x.key === 'Escape') { x.stopPropagation(); dong(); } });

    /* ---------- Nút không che thanh nút chức năng, phân trang của màn hình đang mở ----------
       Mặc định sát góc phải dưới; vị trí đó đang có thanh nút, phân trang hoặc nút khác (trừ nút trong dòng bảng) thì nút chat dịch lên phía trên. */
    const LE = 24, CO = 48, CAO_NHAT = 200, trangCon = $('mainContentIframe');
    function vatCan(d, w, day, moi) {       // mép trên của vật bị nút chat che khi nút cách đáy «day» px; không che gì thì null
        const H = w.innerHeight, W = w.innerWidth; let dinh = null;
        for (const x of [W - LE - 2, W - LE - CO / 2, W - LE - CO + 2]) for (const y of [H - day - 2, H - day - CO / 2, H - day - CO + 2]) {
            for (let n = d.elementFromPoint(x, y); n && n !== d.body && n !== d.documentElement; n = n.parentElement) {
                const o = n.getBoundingClientRect(), thanh = /sticky|fixed/.test(w.getComputedStyle(n).position) && o.height < 140 && !n.matches('td,th,tr,thead') && !/toast/.test(n.className);   // cột ghim của bảng không phải thanh nút
                if (thanh || /paginat|phan-trang/i.test(n.className) || (moi && n.matches('button,a,select,input,textarea,.btn') && !n.closest('td'))) { dinh = Math.min(dinh === null ? H : dinh, o.top); break; }
            }
        }
        return dinh;
    }
    function tinhDay() {
        const d = trangCon.contentDocument, w = trangCon.contentWindow, H = w.innerHeight, len = (tu, moi) => {
            for (let day = tu, i = 0; i < 5; i++) { const t = vatCan(d, w, day, moi); if (t === null) return day; day = H - t + 8; if (day > CAO_NHAT) break; }
            return tu;
        };
        return len(len(LE, false), true);
    }
    function datNut() {
        if (nut.hidden || document.hidden || !trangCon) return;
        let day; try { day = tinhDay(); } catch (x) { day = 80; }      // mở bằng tệp trên máy: không đọc được trang con, để cao hơn thanh nút
        nut.style.bottom = day + 'px';
    }
    setInterval(datNut, 300);

    /* ---------- Hội thoại ---------- */
    const nutGoiY = ds => `<div class="cbt-goi-y">${ds.map(q => `<button type="button" data-hoi="${e(q)}">${e(q)}</button>`).join('')}</div>`;
    function them(html, css) {
        const d = document.createElement('div'); d.className = 'cbt-tin ' + css; d.innerHTML = html; log.appendChild(d); cuon.scrollTop = cuon.scrollHeight; return d;
    }
    const daCham = r => r.diem ? `<span class="cbt-diem-da-cham"><span>${diem(r)}</span>${theDg(r.danhGia)}</span>` : '';
    const dap = r => r.ketQua === HDTD.DA_TL
        ? `<div>${r.traLoi}</div>
           <div class="cbt-phan"><span class="cbt-nhan">Câu hỏi trong thư viện</span>${e(r.cauHoiTv)}</div>
           ${r.files.length ? `<div class="cbt-phan"><span class="cbt-nhan">Tài liệu đính kèm</span>${tep(r)}</div>` : ''}
           <div class="cbt-phan cbt-hang"><button type="button" class="cbt-btn" data-sao-chep><i class="fa-solid fa-copy" aria-hidden="true"></i>Sao chép</button>
             <button type="button" class="cbt-btn" data-mo-dg aria-expanded="false"><i class="fa-solid fa-star" aria-hidden="true"></i>Đánh giá</button><span data-da-cham>${daCham(r)}</span></div>
           <div data-form hidden></div>`
        : `<div class="cbt-canh-bao"><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i><span>${MSG.chuaThay}</span></div>`
          + (r.goiY.length ? `<div class="cbt-phan"><span class="cbt-nhan">Câu hỏi gần nhất trong thư viện</span>${nutGoiY(r.goiY.map(g => g.cauHoi))}</div>` : '');

    function chao() {
        const ds = HDTD.thuVien().filter(d => HDTD.trangThaiTv(d) === 'Hoạt động').sort((a, b) => (a.thuTuHienThi || 1e9) - (b.thuTuHienThi || 1e9)).slice(0, SO_THUONG_GAP);
        them(`Xin chào! Vui lòng nhập câu hỏi về lĩnh vực bồi thường nhà nước.`
            + (ds.length ? `<div class="cbt-phan"><span class="cbt-nhan">Câu hỏi thường gặp</span>${nutGoiY(ds.map(d => d.cauHoi))}</div>` : ''), 'dap');
    }
    function gui(q) {
        them(e(q), 'hoi');
        const cho = them('<div class="cbt-cho" aria-label="Đang tìm câu trả lời"><i></i><i></i><i></i></div>', 'dap');
        const r = HDTD.lichSu.them(Object.assign({ id: HDTD.ma('LS'), thoiDiem: HDTD.gio(new Date()), nguoi: HDTD.NGUOI_DUNG, cauHoi: q, diem: 0, danhGia: '', nhanXet: '' }, HDTD.traLoi(q)));
        phien.set(r.id, r);
        setTimeout(() => {
            cho.remove();
            const t = them(dap(r), 'dap rong'); t.dataset.ma = r.id;
            cuon.scrollTop = t.offsetTop - log.offsetTop - 60;      // câu trả lời dài: hiện từ câu hỏi, không cuộn xuống cuối
        }, 500);
    }
    function dem() { $('cbtDem').textContent = `${oHoi.value.length}/1000`; oHoi.style.height = 'auto'; oHoi.style.height = oHoi.scrollHeight + 2 + 'px'; }
    const loiHoi = co => { oHoi.classList.toggle('sai', co); $('cbtLoiHoi').textContent = co ? MSG.batBuoc : ''; };
    oHoi.addEventListener('input', () => { dem(); if (oHoi.value.trim()) loiHoi(false); });
    oHoi.addEventListener('keydown', x => { if (x.key === 'Enter' && !x.shiftKey && !x.isComposing) { x.preventDefault(); $('cbtNhap').requestSubmit(); } });
    $('cbtNhap').addEventListener('submit', x => {
        x.preventDefault(); const q = oHoi.value.trim(); loiHoi(!q);
        if (q) { oHoi.value = ''; dem(); gui(q); }
        oHoi.focus();
    });

    /* Đánh giá câu trả lời ngay dưới câu trả lời */
    function moDanhGia(tin, r) {
        const f = tin.querySelector('[data-form]'), b = tin.querySelector('[data-mo-dg]'), mo = f.hidden;
        f.hidden = !mo; b.setAttribute('aria-expanded', String(mo));
        if (!mo) return;
        let n = r.diem || 0;
        f.innerHTML = `<div class="cbt-phan cbt-form">
            <div><span class="cbt-nhan">Điểm<span class="cbt-bb">*</span></span><div class="cbt-sao" role="radiogroup" aria-label="Điểm">${[1, 2, 3, 4, 5].map(i => `<button type="button" role="radio" data-n="${i}" aria-label="${i} sao"><i class="fa-regular fa-star"></i></button>`).join('')}<span></span></div><div class="cbt-loi" data-loi="diem" role="alert"></div></div>
            <div><span class="cbt-nhan">Đánh giá<span class="cbt-bb">*</span></span><div class="cbt-chon">${['Hữu ích', 'Chưa hữu ích'].map(v => `<label><input type="radio" name="dg${r.id}" value="${v}"${r.danhGia === v ? ' checked' : ''}>${v}</label>`).join('')}</div><div class="cbt-loi" data-loi="dg" role="alert"></div></div>
            <div><label class="cbt-nhan" for="nx${r.id}">Nhận xét</label><textarea id="nx${r.id}" class="cbt-o" rows="2" maxlength="500" placeholder="Nhập nhận xét về câu trả lời...">${e(r.nhanXet)}</textarea><div class="cbt-duoi"><span class="cbt-dem">${(r.nhanXet || '').length}/500</span></div></div>
            <div class="cbt-hang cuoi"><button type="button" class="cbt-btn chinh" data-gui-dg><i class="fa-solid fa-clipboard-check" aria-hidden="true"></i>Gửi đánh giá</button></div></div>`;
        const loi = (k, co) => { f.querySelector(`[data-loi=${k}]`).textContent = co ? MSG.batBuoc : ''; };
        const veSao = () => {
            f.querySelectorAll('.cbt-sao button').forEach(s => { const co = +s.dataset.n <= n; s.classList.toggle('on', co); s.firstChild.className = `fa-${co ? 'solid' : 'regular'} fa-star`; s.setAttribute('aria-checked', String(+s.dataset.n === n)); });
            f.querySelector('.cbt-sao span').textContent = n ? `${n}/5` : '';
        };
        veSao();
        f.querySelector('.cbt-sao').onclick = x => { const s = x.target.closest('button'); if (s) { n = +s.dataset.n; veSao(); loi('diem', false); } };
        f.querySelector('.cbt-chon').onchange = () => loi('dg', false);
        const nx = f.querySelector('textarea'); nx.oninput = () => { f.querySelector('.cbt-dem').textContent = `${nx.value.length}/500`; };
        f.querySelector('[data-gui-dg]').onclick = () => {
            const dg = (f.querySelector('.cbt-chon :checked') || {}).value || '';
            loi('diem', !n); loi('dg', !dg);
            if (!n) return f.querySelector('.cbt-sao button').focus();
            if (!dg) return f.querySelector('.cbt-chon input').focus();
            HDTD.lichSu.sua(r.id, { diem: n, danhGia: dg, nhanXet: nx.value.trim() });
            tin.querySelector('[data-da-cham]').innerHTML = daCham(r);
            f.hidden = true; b.setAttribute('aria-expanded', 'false'); b.focus(); bao(MSG.danhGia);
        };
        f.scrollIntoView({ block: 'nearest' });
    }
    khung.addEventListener('click', x => {
        const t = x.target.closest('[data-tep]'); if (t) { x.preventDefault(); return bao('Mở tệp ' + t.dataset.tep); }
        const g = x.target.closest('[data-hoi]'); if (g) { gui(g.dataset.hoi); return oHoi.focus(); }
        const tin = x.target.closest('[data-ma]'); if (!tin) return;
        const r = phien.get(tin.dataset.ma) || HDTD.lichSu.ds().find(d => d.id === tin.dataset.ma);
        if (x.target.closest('[data-sao-chep]')) saoChep(r.traLoi);
        else if (x.target.closest('[data-mo-dg]')) moDanhGia(tin, r);
        else if (tin.matches('.cbt-the')) xemChiTiet(r);
    });

    /* ---------- Lịch sử hỏi đáp ---------- */
    let loc = {}, soHien = MOI_LAN;
    const NGAY = ['cbtLocTu', 'cbtLocDen'], LOC = ['cbtLocHoi', 'cbtLocTl', 'cbtLocKq', 'cbtLocDiem', 'cbtLocDg'];
    const datNgay = (id, v) => { const i = $(id); if (i._flatpickr) i._flatpickr.setDate(v, false, 'd/m/Y'); i.value = v; };
    function veDs() {
        const ds = HDTD.lichSu.ds().filter(d => {
            const n = HDTD.soNgay(d.thoiDiem);
            return HDTD.chua(d.cauHoi, loc.hoi) && HDTD.chua(HDTD.chu(d.traLoi), loc.tl) && (!loc.kq || d.ketQua === loc.kq) && (loc.diem === '' || d.diem === +loc.diem)
                && (!loc.dg || (d.danhGia || 'Chưa đánh giá') === loc.dg) && (!loc.tu || n >= loc.tu) && (!loc.den || n <= loc.den);
        });
        $('cbtDs').innerHTML = ds.length ? ds.slice(0, soHien).map(d => `<button type="button" class="cbt-the" data-ma="${e(d.id)}">
            <span class="cbt-hang"><span>${d.thoiDiem}</span>${theKq(d)}</span>
            <span class="cbt-2dong">${e(d.cauHoi)}</span>
            ${d.traLoi ? `<span class="cbt-2dong phu">${e(HDTD.chu(d.traLoi))}</span>` : ''}
            ${d.diem ? `<span class="cbt-hang" style="justify-content:flex-start;margin-top:4px"><span class="cbt-diem-da-cham" style="margin:0">${diem(d)}</span>${theDg(d.danhGia)}</span>` : ''}</button>`).join('')
            + (ds.length > soHien ? '<div class="cbt-xem-them"><button type="button" class="cbt-btn" id="cbtXemThem">Xem thêm</button></div>' : '')
            : `<div class="cbt-trong">${MSG.rong}</div>`;
        const b = $('cbtXemThem'); if (b) b.onclick = () => { soHien += MOI_LAN; veDs(); };
    }
    function tim() {
        const tu = HDTD.soNgay($('cbtLocTu').value), den = HDTD.soNgay($('cbtLocDen').value), sai = !!(tu && den && tu > den);
        $('cbtLocTu').classList.toggle('sai', sai); $('cbtLoiTu').hidden = !sai;
        if (sai) return moLoc(true);
        loc = { hoi: $('cbtLocHoi').value.trim(), tl: $('cbtLocTl').value.trim(), kq: $('cbtLocKq').value, diem: $('cbtLocDiem').value, dg: $('cbtLocDg').value, tu, den };
        soHien = MOI_LAN; veDs(); $('cbtDs').scrollTop = 0;
    }
    function xoaLoc() { LOC.forEach(i => { $(i).value = ''; }); datNgay(NGAY[0], ''); datNgay(NGAY[1], HDTD.ngay(new Date())); tim(); }
    function moLoc(m) { $('cbtLocThem').hidden = !m; $('cbtTimNhanh').hidden = m; const b = $('cbtMoLoc'); b.setAttribute('aria-expanded', String(m)); b.title = m ? 'Thu gọn' : 'Mở rộng'; }
    $('cbtMoLoc').onclick = () => moLoc($('cbtLocThem').hidden);
    $('cbtXoaLoc').onclick = xoaLoc;
    $('cbtLoc').addEventListener('click', x => { if (x.target.closest('[data-tim]')) tim(); });
    $('cbtLoc').addEventListener('keydown', x => { if (x.key === 'Enter' && x.target.matches('input')) { x.preventDefault(); tim(); } });
    /* Lịch chọn ngày chuẩn, nạp khi mở Lịch sử lần đầu. Khung ngoài chỉ có bản flatpickr tối giản của btnn_luong_xu_ly.js nên nạp bản đầy đủ trước. */
    const nap = (the, tt) => new Promise((xong, loi) => { const j = Object.assign(document.createElement(the), tt); j.onload = xong; j.onerror = loi; document.head.appendChild(j); });
    const FP = 'https://cdn.jsdelivr.net/npm/flatpickr@4.6.13/dist/flatpickr.min.';
    let daNapLich = false;
    async function napLich() {
        if (daNapLich) return; daNapLich = true;
        try {
            if (!window.flatpickr || window.flatpickr.isStub) { await nap('link', { rel: 'stylesheet', href: FP + 'css' }); await nap('script', { src: FP + 'js' }); NGAY.forEach(i => { delete $(i)._flatpickr; }); }
            await nap('script', { src: new URL('../../Common/o_ngay_chuan.js?v=20261210n4', NGUON).href });
        } catch (x) { daNapLich = false; /* mất mạng: ô ngày vẫn nhập tay được */ }
    }

    /* ---------- Chi tiết hỏi đáp ---------- */
    function xemChiTiet(r) {
        const co = r.ketQua === HDTD.DA_TL, m = (nhan, gt) => `<div class="cbt-muc"><span class="cbt-nhan">${nhan}</span><div>${gt}</div></div>`;
        $('cbtCt').innerHTML = `<div data-ma="${e(r.id)}">
            <div class="cbt-khoi"><h3>Thông tin câu hỏi</h3>${m('Thời điểm hỏi', r.thoiDiem)}${m('Kết quả trả lời', theKq(r))}${m('Câu hỏi', e(r.cauHoi))}</div>
            <div class="cbt-khoi"><div class="cbt-hang"><h3>Câu trả lời</h3>${co ? '<button type="button" class="cbt-btn" data-sao-chep><i class="fa-solid fa-copy" aria-hidden="true"></i>Sao chép</button>' : ''}</div>`
            + (co ? `<div class="cbt-muc">${r.traLoi}</div>${m('Câu hỏi trong thư viện', e(r.cauHoiTv))}${m('Tài liệu đính kèm', r.files.length ? tep(r) : '--')}` : '<div class="cbt-muc">Chưa tìm thấy câu trả lời phù hợp.</div>') + '</div>'
            + (co ? `<div class="cbt-khoi"><h3>Đánh giá câu trả lời</h3>${m('Điểm', r.diem ? `<span class="cbt-diem-da-cham" style="margin:0">${diem(r)}</span>` : '--')}${m('Đánh giá', r.danhGia ? theDg(r.danhGia) : '--')}${m('Nhận xét', e(r.nhanXet) || '--')}</div>` : '') + '</div>';
        chuyen('ct'); $('cbtCt').scrollTop = 0;
    }

    chao();
    if (new URLSearchParams(location.search).get('hoidap') === '1') mo();
})();
