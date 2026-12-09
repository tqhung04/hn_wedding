import './style.css';
import { wedding as w } from './config.js';

const esc = (value) => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icons = {
 heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
 pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
 camera: '<path d="M3 7h4l2-3h6l2 3h4v13H3Z"/><circle cx="12" cy="13" r="4"/>',
 rings: '<circle cx="8" cy="14" r="6"/><circle cx="16" cy="14" r="6"/><path d="m12 6 3-4 3 4-3 3Z"/>',
 glass: '<path d="M4 3h6v5a3 3 0 0 1-6 0Zm10 0h6v5a3 3 0 0 1-6 0ZM7 11v10m10-10v10M4 21h6m4 0h6M12 2v4"/>',
 gift: '<path d="M3 8h18v5H3Zm2 5v9h14v-9M12 8v14"/><path d="M12 8S3 9 5 3c2-4 7 5 7 5Zm0 0s9 1 7-5c-2-4-7 5-7 5Z"/>',
 music: '<path d="M9 18V5l12-2v13M9 8l12-2"/><ellipse cx="6" cy="18" rx="3" ry="3"/><ellipse cx="18" cy="16" rx="3" ry="3"/>',
 close: '<path d="m6 6 12 12M6 18 18 6"/>',
 expand: '<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
};
const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.heart}</svg>`;
const flower = `<svg class="flower" viewBox="0 0 220 350" fill="none" aria-hidden="true"><defs><linearGradient id="petal" x2="1" y2="1"><stop stop-color="#a95167"/><stop offset=".5" stop-color="#6b1730"/><stop offset="1" stop-color="#390d1b"/></linearGradient></defs><path d="M125 100C114 195 90 250 45 340" stroke="#68704f" stroke-width="3"/><path d="M86 244c11-75 50-86 85-107-3 56-47 84-85 107" fill="#737957"/><path d="M78 270c-39-24-55-69-50-102 39 32 49 58 50 102" fill="#545d43"/><path d="M123 119c-46-7-68-56-51-91 6 22 35 23 48 24 23 2 49-15 66-35 11 45-9 95-63 102Z" fill="url(#petal)"/><path d="M123 119c-13-35-9-60 16-78-3 30-3 48-16 78Z" fill="#380b1a"/><path d="M119 94c-4-23-3-37 2-50" stroke="#bba17a" stroke-width="5" stroke-linecap="round"/><path d="M73 29c10 20 39 24 60 21 23-4 40-17 52-32" stroke="#be7a88"/></svg>`;
const flourish = '<div class="flourish" aria-hidden="true"><span></span>✧<span></span></div>';
const photo = (src, label, cls = '') => src
 ? `<div class="photo ${cls}"><img src="${esc(src)}" alt="${esc(label)}" loading="lazy" /></div>`
 : `<div class="photo placeholder ${cls}" role="img" aria-label="Khung ${esc(label)}"><div class="placeholder-art"><span class="photo-monogram">H<span>&</span>N</span><span class="photo-rule"></span><span class="photo-label">${esc(label)}</span></div></div>`;
const names = `${esc(w.groom.shortName)} <span>&</span> ${esc(w.bride.shortName)}`;
const date = new Date(w.date);
const day = new Intl.DateTimeFormat('vi-VN', {day: '2-digit', timeZone:'Asia/Ho_Chi_Minh'}).format(date);
const month = new Intl.DateTimeFormat('vi-VN', {month: '2-digit', timeZone:'Asia/Ho_Chi_Minh'}).format(date);
const year = new Intl.DateTimeFormat('vi-VN', {year: 'numeric', timeZone:'Asia/Ho_Chi_Minh'}).format(date);
const time = new Intl.DateTimeFormat('vi-VN', {hour:'2-digit', minute:'2-digit', hour12:false, timeZone:'Asia/Ho_Chi_Minh'}).format(date);
const weekday = new Intl.DateTimeFormat('vi-VN', {weekday:'long', timeZone:'Asia/Ho_Chi_Minh'}).format(date);
const dateLabel = `${day}.${month}.${year}`;
const calendarOffset = (new Date(Date.UTC(+year, +month-1, 1)).getUTCDay()+6)%7;
const daysInMonth = new Date(Date.UTC(+year, +month, 0)).getUTCDate();
const calendar = `${'<span></span>'.repeat(calendarOffset)}${Array.from({length:daysInMonth}, (_,i) => `<span class="${i+1===+day?'wedding-day':''}" ${i+1===+day?'aria-label="Ngày cưới, '+day+' tháng '+month+'"':''}>${i+1}${i+1===+day?icon('heart'):''}</span>`).join('')}`;

document.querySelector('#app').innerHTML = `
<header class="site-header"><a class="brand" href="#home" aria-label="Hưng và Ngân, trang đầu">H<span>&</span>N</a><nav aria-label="Điều hướng chính"><a href="#thiep-moi">Thiệp mời</a><a href="#chuyen-chung-minh">Chuyện chúng mình</a><a href="#album">Album</a></nav><a class="header-date" href="#lich-tiec">${dateLabel}</a></header>
<main>
<section class="hero" id="home"><div class="hero-copy"><p class="eyebrow">WE ARE GETTING MARRIED</p><h1>${names}</h1><p class="hero-tagline">Một lời hẹn, một đời thương.</p><div class="hero-date"><span>${day}</span><i></i><span>${month}</span><i></i><span>${year}</span></div><p class="hero-place">${esc(w.venue)} <span>·</span> ${time}</p><a class="envelope-link" href="#thiep-moi"><span class="envelope"><span class="envelope-fold"></span><span class="seal">HN</span></span><span>Mở thiệp mời</span></a><span class="hero-note">DÀNH CHO BẠN, VỚI TẤT CẢ YÊU THƯƠNG</span></div><div class="hero-visual">${photo(w.photos.cover,'Ảnh cưới của chúng mình','hero-photo')}<div class="hero-photo-caption">The beginning of forever</div>${flower}<span class="vertical-note">OUR WEDDING • ${year}</span></div></section>
<div class="date-ribbon"><span>SAVE THE DATE</span><span class="ribbon-star">✦</span><span>${day} THÁNG ${month}, ${year}</span><span class="ribbon-star">✦</span><span>HƯNG & NGÂN</span></div>
<section class="invitation section-pad" id="thiep-moi"><div class="section-heading reveal"><p class="eyebrow">YOU ARE INVITED</p><h2>Trân trọng kính mời</h2><p>Đến dự tiệc chung vui cùng gia đình chúng tôi</p></div><div class="invitation-card reveal"><div class="family-grid"><div><h3>NHÀ TRAI</h3><p>Ông ${esc(w.groom.father)}<br>Bà ${esc(w.groom.mother)}</p></div><span class="family-divider"></span><div><h3>NHÀ GÁI</h3><p>Ông ${esc(w.bride.father)}<br>Bà ${esc(w.bride.mother)}</p></div></div>${flourish}<p class="eyebrow">LỄ THÀNH HÔN CỦA</p><div class="invitation-names"><span>${esc(w.groom.name)}</span><i>&</i><span>${esc(w.bride.name)}</span></div><p class="invite-at">Được tổ chức vào lúc <strong>${time}</strong>, ${weekday}</p><div class="invitation-date"><span>THÁNG ${month}</span><strong>${day}</strong><span>NĂM ${year}</span></div><p class="venue">${esc(w.venue)}</p><p>Hà Nội, Việt Nam</p><a class="button button-outline" href="${esc(w.mapUrl)}" target="_blank" rel="noopener noreferrer">${icon('pin')} Xem chỉ đường</a><p class="script welcome">Hân hạnh được đón tiếp!</p></div></section>
<section class="countdown-section"><p class="eyebrow">THE WEDDING DAY</p><h2>Đếm từng khoảnh khắc bên nhau</h2><div class="countdown" role="timer" aria-label="Thời gian còn lại đến ngày cưới"><div><strong data-count="days">00</strong><span>NGÀY</span></div><b>:</b><div><strong data-count="hours">00</strong><span>GIỜ</span></div><b>:</b><div><strong data-count="minutes">00</strong><span>PHÚT</span></div><b>:</b><div><strong data-count="seconds">00</strong><span>GIÂY</span></div></div><p id="countdown-note">Và rồi, chúng mình sẽ cùng viết tiếp câu chuyện ấy.</p></section>
<section class="story section-pad" id="chuyen-chung-minh"><div class="story-visual reveal">${photo(w.photos.together,'Khoảnh khắc bên nhau','story-photo')}<span class="photo-stamp">with love,<br><span>Hưng & Ngân</span></span>${flower}</div><div class="story-copy reveal"><p class="eyebrow">OUR STORY</p><h2>Chuyện chúng mình</h2>${flourish}${w.story.map(p=>`<p>${esc(p)}</p>`).join('')}<p class="script story-sign">Cùng nhau, mãi về sau.</p></div></section>
<section class="couple-section section-pad"><div class="section-heading reveal"><p class="eyebrow">THIS DAY, OUR HEARTS BECOME ONE</p><h2>Chúng mình</h2></div><div class="couple-grid"><article class="person reveal">${photo(w.photos.groom,'Ảnh chú rể','portrait')}<p class="script">Chú rể</p><h3>${esc(w.groom.name)}</h3></article><span class="couple-amp" aria-hidden="true">&</span><article class="person reveal">${photo(w.photos.bride,'Ảnh cô dâu','portrait')}<p class="script">Cô dâu</p><h3>${esc(w.bride.name)}</h3></article></div></section>
<section class="schedule section-pad" id="lich-tiec"><div class="schedule-inner"><div class="timeline-wrap reveal"><p class="eyebrow">A DAY TO REMEMBER</p><h2>Ngày mình chung đôi</h2><div class="timeline">${w.timeline.map(item=>`<div class="timeline-item"><div class="timeline-icon">${icon(item.icon)}</div><div><time>${esc(item.time)}</time><h3>${esc(item.title)}</h3><p>${esc(item.note)}</p></div></div>`).join('')}</div></div><div class="calendar-card reveal"><p class="script">Save the date</p><h3>Tháng ${month} <span>/ ${year}</span></h3><div class="calendar-week">${['T2','T3','T4','T5','T6','T7','CN'].map(d=>`<span>${d}</span>`).join('')}</div><div class="calendar-days">${calendar}</div><p class="calendar-note">${icon('heart')} Một ngày đặc biệt. Một đời bên nhau.</p><button class="text-button" id="save-calendar">Lưu vào lịch của bạn</button></div></div></section>
<section class="album-section section-pad" id="album"><div class="album-heading reveal"><div><p class="eyebrow">THE GOLDEN HOUR OF LOVE</p><h2>Những mùa yêu thương</h2></div><p>${esc(w.albumDescription)}</p></div><div class="album-grid">${w.photos.album.map((src,i)=>`<button class="album-item reveal album-item-${i+1}" data-photo="${i}" aria-label="Mở ảnh cưới ${i+1}">${photo(src,`Ảnh kỷ niệm ${String(i+1).padStart(2,'0')}`)}<span class="album-expand">${icon('expand')}</span></button>`).join('')}</div><p class="album-hint">Chạm vào ảnh để xem trọn khoảnh khắc</p></section>
<section class="gift-section section-pad"><div class="gift-ornament" aria-hidden="true">${icon('gift')}</div><p class="eyebrow">A LITTLE LOVE</p><h2>Gửi quà mừng cưới</h2><p>Sự hiện diện của bạn là món quà quý giá nhất.<br>Nếu muốn gửi thêm yêu thương, bạn có thể gửi tới chúng mình tại đây.</p><button class="button button-solid" id="open-gift">${icon('gift')} Hộp mừng cưới</button></section>
<section class="thank-you section-pad">${flourish}<p class="script">Thank you!</p><h2>Hẹn gặp bạn trong ngày vui</h2><p>Cảm ơn bạn đã luôn yêu thương và đồng hành cùng chúng mình.<br>Thật hạnh phúc khi có bạn ở bên trong khoảnh khắc đặc biệt này.</p><span class="thank-you-names">Hưng & Ngân</span><p class="closing-date">${dateLabel}</p></section>
</main>
<footer class="site-footer"><span>HƯNG & NGÂN</span><span>Một đời thương, bắt đầu từ đây.</span><a href="#home">Về đầu trang ↑</a></footer>
<button class="music-button" id="music-toggle" aria-label="Bật nhạc" aria-pressed="false" title="Bật nhạc">${icon('music')}<span class="music-slash"></span></button><div id="music-player" hidden></div><div class="toast" role="status" id="toast"></div>
<dialog id="gift-dialog" class="gift-dialog"><button class="dialog-close" data-close aria-label="Đóng hộp mừng cưới">${icon('close')}</button><p class="eyebrow">GỬI MỘT CHÚT YÊU THƯƠNG</p><h2>Hộp mừng cưới</h2><div class="gift-tabs" role="tablist" aria-label="Người nhận quà"><button role="tab" aria-selected="true" aria-controls="bank-panel" id="groom-tab" data-recipient="groom">Chú rể</button><button role="tab" aria-selected="false" aria-controls="bank-panel" id="bride-tab" data-recipient="bride" tabindex="-1">Cô dâu</button></div><div id="bank-panel" role="tabpanel" aria-labelledby="groom-tab"></div><p class="gift-thanks">Chúng mình trân trọng mọi yêu thương từ bạn.</p></dialog>
<dialog id="photo-dialog" class="photo-dialog"><button class="dialog-close" data-close aria-label="Đóng ảnh">${icon('close')}</button><div id="photo-content"></div><div class="photo-controls"><button id="photo-prev" aria-label="Ảnh trước">←</button><span id="photo-counter"></span><button id="photo-next" aria-label="Ảnh tiếp theo">→</button></div></dialog>`;

function updateCountdown() {
 const total = Math.max(0, Math.floor((date.getTime()-Date.now())/1000));
 const units = {days:Math.floor(total/86400), hours:Math.floor(total/3600)%24, minutes:Math.floor(total/60)%60, seconds:total%60};
 for (const [key,value] of Object.entries(units)) document.querySelector(`[data-count="${key}"]`).textContent=String(value).padStart(2,'0');
 if (!total) document.querySelector('#countdown-note').textContent='Ngày chung đôi của chúng mình — cảm ơn bạn đã cùng sẻ chia!';
}
updateCountdown(); setInterval(updateCountdown,1000);

const observer = new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}), {threshold:0.08});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
let toastTimeout;
function toast(message) {const el=document.querySelector('#toast'); el.textContent=message;el.classList.add('show');clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>el.classList.remove('show'),3500)}
const giftDialog = document.querySelector('#gift-dialog');
let recipient='groom';
function renderBank() {
 const bank=w.gifts[recipient];
 const name=w[recipient].name;
 document.querySelectorAll('[data-recipient]').forEach(el=>{const selected=el.dataset.recipient===recipient;el.setAttribute('aria-selected',String(selected));el.tabIndex=selected?0:-1});
 const panel=document.querySelector('#bank-panel');panel.setAttribute('aria-labelledby',`${recipient}-tab`);
 panel.innerHTML=`<p class="bank-person">${esc(name)}</p>${bank.qrImage?`<img class="qr-image" src="${esc(bank.qrImage)}" alt="Mã QR nhận quà của ${esc(name)}">`:`<div class="qr-placeholder">${icon('gift')}<span>QR ngân hàng</span><small>xxx</small></div>`}<dl class="bank-details"><div><dt>Ngân hàng</dt><dd>${esc(bank.bank)}</dd></div><div><dt>Chủ tài khoản</dt><dd>${esc(bank.accountName)}</dd></div><div><dt>Số tài khoản</dt><dd>${esc(bank.accountNumber)}</dd></div></dl><button class="button button-outline copy-account" ${bank.accountNumber==='xxx'||!bank.accountNumber?'disabled':''}>Sao chép số tài khoản</button>${bank.accountNumber==='xxx'?'<p class="bank-pending">Thông tin ngân hàng sẽ được cập nhật sau.</p>':''}`;
 panel.querySelector('.copy-account').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(bank.accountNumber);toast('Đã sao chép số tài khoản')}catch{toast('Bạn vui lòng chọn và sao chép số tài khoản.')}});
}
document.querySelector('#open-gift').addEventListener('click',()=>{renderBank();giftDialog.showModal()});
document.querySelectorAll('[data-recipient]').forEach(el=>{
 el.addEventListener('click',()=>{recipient=el.dataset.recipient;renderBank()});
 el.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();recipient=e.key==='Home'?'groom':e.key==='End'?'bride':recipient==='groom'?'bride':'groom';renderBank();document.querySelector(`[data-recipient="${recipient}"]`).focus()}});
});
for(const dialog of document.querySelectorAll('dialog')){dialog.querySelector('[data-close]').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}})}
let photoIndex=0;
const photoDialog=document.querySelector('#photo-dialog');
function renderPhoto(){document.querySelector('#photo-content').innerHTML=photo(w.photos.album[photoIndex],`Ảnh kỷ niệm ${String(photoIndex+1).padStart(2,'0')}`);document.querySelector('#photo-counter').textContent=`${String(photoIndex+1).padStart(2,'0')} / ${String(w.photos.album.length).padStart(2,'0')}`}
document.querySelectorAll('[data-photo]').forEach(el=>el.addEventListener('click',()=>{photoIndex=Number(el.dataset.photo);renderPhoto();photoDialog.showModal()}));
function movePhoto(direction){photoIndex=(photoIndex+direction+w.photos.album.length)%w.photos.album.length;renderPhoto()}
document.querySelector('#photo-prev').addEventListener('click',()=>movePhoto(-1));document.querySelector('#photo-next').addEventListener('click',()=>movePhoto(1));photoDialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')movePhoto(-1);if(e.key==='ArrowRight')movePhoto(1)});

function icsText(value){return String(value).replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;')}
document.querySelector('#save-calendar').addEventListener('click',()=>{
 const stamp=d=>d.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
 const content=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Hung Ngan//Wedding//VI','CALSCALE:GREGORIAN','BEGIN:VEVENT',`UID:hung-ngan-${year}${month}${day}@wedding`,`DTSTAMP:${stamp(new Date())}`,`DTSTART:${stamp(date)}`,`DTEND:${stamp(new Date(date.getTime()+3*3600000))}`,`SUMMARY:${icsText('Đám cưới Hưng & Ngân')}`,`LOCATION:${icsText(w.venue)}`,`DESCRIPTION:${icsText('Trân trọng kính mời bạn đến chung vui cùng chúng mình. '+w.mapUrl)}`,'END:VEVENT','END:VCALENDAR'].join('\r\n')+'\r\n';
 const url=URL.createObjectURL(new Blob([content],{type:'text/calendar;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='hung-ngan-wedding.ics';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('Đã tải lịch cưới về thiết bị của bạn');
});
let musicOn=false;
function youtubeId(value){try{const u=new URL(value);const host=u.hostname.replace(/^www\./,'');if(host==='youtu.be')return u.pathname.slice(1).split('/')[0];if(host==='youtube.com'||host==='m.youtube.com')return u.searchParams.get('v')||u.pathname.match(/^\/(?:shorts|embed)\/([\w-]+)/)?.[1]}catch{}return null}
document.querySelector('#music-toggle').addEventListener('click',()=>{
 const id=youtubeId(w.youtubeUrl);
 if(!id||! /^[\w-]{11}$/.test(id)){toast('Nhạc cưới sẽ được cập nhật sau.');return}
 musicOn=!musicOn;
 const btn=document.querySelector('#music-toggle');btn.setAttribute('aria-pressed',String(musicOn));btn.setAttribute('aria-label',musicOn?'Tắt nhạc':'Bật nhạc');btn.title=musicOn?'Tắt nhạc':'Bật nhạc';
 btn.classList.toggle('playing',musicOn);
 const player=document.querySelector('#music-player');player.hidden=!musicOn;
 player.innerHTML=musicOn?`<iframe title="Nhạc cưới từ YouTube" src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&loop=1&playlist=${id}" allow="autoplay; encrypted-media" referrerpolicy="strict-origin-when-cross-origin"></iframe>`:'';
 if(musicOn)toast('Đang mở nhạc cưới. Bạn có thể điều khiển trong trình phát YouTube.');
});
