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
 root.innerHTML='<header><p class="zera-brand">ZERA ART FILM | ÖNDER TURAN</p><h3>'+tr('Anılarınız, Bir Sanat Eserine Dönüşsün','Turn Your Memories Into Art')+'</h3><p>'+tr('Profesyonel Fotoğraf ve Video Çekimi','Professional Photography and Video')+'</p></header><div class="zera-mosaic"></div><div class="zera-strip" tabindex="0" aria-label="'+tr('Fotoğraf film şeridi','Photo filmstrip')+'"></div><div class="zera-contact"><a href="https://www.instagram.com/zeraartfilm/" target="_blank" rel="noopener noreferrer">◎ @zeraartfilm</a><a href="tel:+905335007628">Önder Turan · +90 (533) 500 76 28</a></div>';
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
