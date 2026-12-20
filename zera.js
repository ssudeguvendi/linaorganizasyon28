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

// Zera açıldığında mevcut Lina kişi listesini değil, Zera'nın kendi numarasını kullan.
const originalRenderCatalogOffers = renderCatalogOffers;
renderCatalogOffers = function(offers, category, selectedOfferIndex = null) {
  if (category !== 'zera') return originalRenderCatalogOffers(offers, category, selectedOfferIndex);
  const phone = '905335007628';
  const displayPhone = '+90 (533) 500 76 28';
  offers.forEach((offer, index) => {
    const card = document.createElement('article');
    card.className = 'catalog-offer-card';
    const image = document.createElement('img');
    image.src = offer.src; image.loading='lazy'; image.decoding='async'; image.style.cursor='zoom-in'; image.tabIndex=0; const zoom=()=>{const d=document.createElement('dialog');d.style.cssText='border:0;padding:0;background:#fffaf7;max-width:96vw;max-height:94vh;overflow:auto';const im=document.createElement('img');im.src=offer.src;im.alt=image.alt;im.style.cssText='display:block;max-width:94vw;max-height:85vh;object-fit:contain';const b=document.createElement('button');b.textContent='×';b.setAttribute('aria-label','Kapat');b.style.cssText='display:block;margin:5px 8px 5px auto;font-size:26px;background:none;border:0;cursor:pointer';b.onclick=()=>d.close();d.append(b,im);document.body.append(d);d.addEventListener('close',()=>d.remove());d.showModal()};image.addEventListener('click',zoom);image.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();zoom()}});
    image.alt = offer.alt[currentLanguage];
    const content = document.createElement('div');
    const title = document.createElement('h3');
    title.textContent = offer.title[currentLanguage];
    const actions = document.createElement('div');
    actions.className = 'catalog-offer-actions';
    const contact = document.createElement('div');
    contact.className = 'catalog-contact-card';
    const name = document.createElement('strong');
    name.textContent = 'Önder Turan';
    const number = document.createElement('span');
    number.textContent = displayPhone;
    const controls = document.createElement('div');
    controls.className = 'catalog-contact-controls';
    const call = document.createElement('a');
    call.className = 'catalog-contact-button call';
    call.href = `tel:+${phone}`;
    call.textContent = translations[currentLanguage].callCta;
    const instagram = document.createElement('a');
    instagram.className = 'catalog-contact-button whatsapp';
    instagram.href = 'https://www.instagram.com/zeraartfilm/';
    instagram.target = '_blank';
    instagram.rel = 'noopener noreferrer';
    instagram.textContent = '@zeraartfilm';
    controls.append(call, instagram);
    contact.append(name, number, controls);
    actions.appendChild(contact);
    content.append(actions);
    card.append(image, content);
    catalogOffers.appendChild(card);
  });
  if (selectedOfferIndex !== null) requestAnimationFrame(() => catalogOffers.querySelectorAll('.catalog-offer-card')[selectedOfferIndex]?.scrollIntoView({behavior:'smooth', block:'center'}));
};
