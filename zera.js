// Zera Art Film - kendi iletişim bilgileri
const zeraCatalog = {
  title: { tr: 'Zera Art Film', en: 'Zera Art Film' },
  description: { tr: 'Tirebolu ve Giresun’da profesyonel fotoğraf ve video çekimi.', en: 'Professional photography and video services in Tirebolu and Giresun.' },
  images: [],
  offers: [
    { title: { tr: 'Fotoğraf & Video', en: 'Photography & Video' }, src: 'imageszeraartfilm-kapak.webp', alt: { tr: 'Zera Art Film fotoğraf ve video', en: 'Zera Art Film photography and video' } },
    { title: { tr: 'Fotoğraf & Video', en: 'Photography & Video' }, src: 'imageszeraartfilm-2.jpg', alt: { tr: 'Zera Art Film ikinci fotoğraf', en: 'Zera Art Film second photo' } },
{title:{tr:'',en:''},src:'IMG_4237.jpeg',alt:{tr:'Zera Art Film fotoğraf 1',en:'Zera Art Film photograph 1'}},
{title:{tr:'',en:''},src:'IMG_4238.jpeg',alt:{tr:'Zera Art Film fotoğraf 2',en:'Zera Art Film photograph 2'}},
{title:{tr:'',en:''},src:'IMG_4239.jpeg',alt:{tr:'Zera Art Film fotoğraf 3',en:'Zera Art Film photograph 3'}},
{title:{tr:'',en:''},src:'IMG_4240.jpeg',alt:{tr:'Zera Art Film fotoğraf 4',en:'Zera Art Film photograph 4'}},
{title:{tr:'',en:''},src:'IMG_4241.jpeg',alt:{tr:'Zera Art Film fotoğraf 5',en:'Zera Art Film photograph 5'}},
{title:{tr:'',en:''},src:'IMG_4242.jpeg',alt:{tr:'Zera Art Film fotoğraf 6',en:'Zera Art Film photograph 6'}},
{title:{tr:'',en:''},src:'IMG_4243.jpeg',alt:{tr:'Zera Art Film fotoğraf 7',en:'Zera Art Film photograph 7'}},
{title:{tr:'',en:''},src:'IMG_4244.jpeg',alt:{tr:'Zera Art Film fotoğraf 8',en:'Zera Art Film photograph 8'}},
{title:{tr:'',en:''},src:'IMG_4245.jpeg',alt:{tr:'Zera Art Film fotoğraf 9',en:'Zera Art Film photograph 9'}}
  ]
};
if (typeof conceptCatalogs !== 'undefined') conceptCatalogs.zera = zeraCatalog;


const originalRenderCatalogOffers = renderCatalogOffers;
renderCatalogOffers = function(offers, category, selectedOfferIndex = null) {
 if(category!=='zera') return originalRenderCatalogOffers(offers,category,selectedOfferIndex);
 const en=currentLanguage==='en', tr=(a,b)=>en?b:a;
 const root=document.createElement('div');root.className='zera-editorial';
 root.innerHTML='<header><p class="zera-brand">ZERA ART FILM | ÖNDER TURAN</p><h3>'+tr('Anılarınız, Bir Sanat Eserine Dönüşsün','Turn Your Memories Into Art')+'</h3><p>'+tr('Profesyonel Fotoğraf ve Video Çekimi','Professional Photography and Video')+'</p></header><div class="zera-mosaic"></div><div class="zera-strip" tabindex="0" aria-label="'+tr('Fotoğraf film şeridi','Photo filmstrip')+'"></div><div class="zera-contact"><div class="zera-contact-heading"><span>ZERA ART FILM</span><strong>Önder Turan</strong><a class="zera-phone" href="tel:+905335007628">+90 (533) 500 76 28</a></div><div class="zera-contact-links"><a class="zera-social zera-instagram" href="https://www.instagram.com/zeraartfilm/" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg><span><strong>Instagram</strong><small>@zeraartfilm</small></span><span aria-hidden="true">↗</span></a><a class="zera-social zera-whatsapp" href="https://wa.me/905335007628?text=Merhaba%2C%20Zera%20Art%20Film%20foto%C4%9Fraf%20ve%20video%20%C3%A7ekimi%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum." target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.7 7.4L3 20.5l1.4-4.6a8.5 8.5 0 1 1 16.1-4.2Z"/><path d="M8 8c0 4 4 8 8 8l1-2-3-1-1 1c-2-1-3-2-4-4l1-1-1-2Z"/></svg><span><strong>WhatsApp</strong><small>'+tr('Bilgi ve teklif alın','Request a quote')+'</small></span><span aria-hidden="true">↗</span></a></div></div>';
 const mosaic=root.querySelector('.zera-mosaic'),strip=root.querySelector('.zera-strip');
 let active=0,origin=null,start=0;
 const d=document.createElement('dialog');d.className='zera-viewer';d.setAttribute('aria-label',tr('Tam ekran fotoğraf','Full screen photo'));d.innerHTML='<button class="zera-close" aria-label="'+tr('Kapat','Close')+'">×</button><img alt=""><div><button aria-label="'+tr('Önceki','Previous')+'">←</button><span aria-live="polite"></span><button aria-label="'+tr('Sonraki','Next')+'">→</button></div>';
 const im=d.querySelector('img'),bs=d.querySelectorAll('button'),counter=d.querySelector('span');
 const show=()=>{im.src=offers[active].src;im.alt=offers[active].alt[currentLanguage];counter.textContent=(active+1)+' / '+offers.length};
 const move=n=>{active=(active+n+offers.length)%offers.length;show()};
 bs[0].onclick=()=>d.close();bs[1].onclick=()=>move(-1);bs[2].onclick=()=>move(1);
 d.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)});
 im.addEventListener('touchstart',e=>start=e.changedTouches[0].clientX,{passive:true});im.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>45)move(dx<0?1:-1)},{passive:true});
 d.addEventListener('close',()=>{d.remove();origin?.focus({preventScroll:true})});
 const photo=(o,i)=>{const b=document.createElement('button');b.type='button';b.className='zera-photo';const img=document.createElement('img');img.src=o.src;img.alt=o.alt[currentLanguage];img.loading='lazy';img.decoding='async';b.append(img);b.onclick=()=>{origin=b;active=i;show();document.body.append(d);d.showModal()};return b};
 offers.slice(0,3).forEach((o,i)=>mosaic.append(photo(o,i)));offers.forEach((o,i)=>strip.append(photo(o,i)));
 catalogOffers.append(root);
 let last=0,pausedUntil=0,dir=1;const pause=()=>pausedUntil=performance.now()+5000;['pointerdown','touchstart','wheel','focusin','pointerenter'].forEach(ev=>strip.addEventListener(ev,pause,{passive:true}));
 const tick=t=>{if(!root.isConnected||catalog.hidden||catalog.dataset.category!=='zera')return;if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&t>pausedUntil&&!strip.matches(':hover,:focus-within')&&!d.open){const max=strip.scrollWidth-strip.clientWidth;if(max>0){if(strip.scrollLeft>=max-1)dir=-1;if(strip.scrollLeft<=0)dir=1;strip.scrollLeft+=dir*Math.min(2,Math.max(1,(t-last)*.035));}}last=t;requestAnimationFrame(tick)};requestAnimationFrame(tick);
};
