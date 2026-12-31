const menu = {
  starters: [
    ['Whipped ricotta','Stone-baked sourdough, garden herbs, lemon oil','12'],
    ['Hand-dived scallops','Pea purée, crisp pancetta, brown butter','18'],
    ['Heirloom tomato salad','White peach, basil, aged balsamic','14'],
    ['Wild mushroom tartlet','Truffle crème fraîche, baby watercress','16']
  ],
  mains: [
    ['Roasted cod loin','Samphire, crushed new potatoes, shellfish butter','32'],
    ['Slow-cooked short rib','Celery root, glazed carrots, red wine jus','34'],
    ['Wild mushroom risotto','Aged parmesan, thyme, toasted hazelnuts','26'],
    ['Heritage chicken','Sweetcorn velouté, summer greens, jus gras','29']
  ],
  desserts: [
    ['Dark chocolate crémeux','Sea salt, hazelnut praline, crème fraîche','13'],
    ['Vanilla panna cotta','Poached seasonal fruit, almond biscuit','12'],
    ['Warm apple tart','Brown butter, vanilla bean ice cream','14'],
    ['Selection of British cheeses','House chutney, crackers, fresh grapes','18']
  ]
};
const menuItems = document.querySelector('#menu-items');
function renderMenu(category){
  menuItems.innerHTML = menu[category].map(item => `<article class="dish"><div><h3>${item[0]}</h3><p>${item[1]}</p></div><span class="dish-price">£${item[2]}</span></article>`).join('');
}
renderMenu('starters');
document.querySelectorAll('.tab').forEach(tab => tab.addEventListener('click', () => {
  document.querySelectorAll('.tab').forEach(t => {t.classList.remove('active');t.setAttribute('aria-selected','false')});
  tab.classList.add('active'); tab.setAttribute('aria-selected','true'); renderMenu(tab.dataset.category);
}));
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {const open = nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent = open ? '×' : '☰'});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰'}));
const lightbox = document.querySelector('#lightbox');
const lightboxImg = lightbox.querySelector('img');
document.querySelectorAll('.gallery-item').forEach(item => item.addEventListener('click',()=>{lightboxImg.src=item.dataset.full;lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false')}));
function closeLightbox(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');lightboxImg.src=''}
lightbox.querySelector('.lightbox-close').addEventListener('click',closeLightbox);
lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox()});
const dateInput = document.querySelector('input[name="date"]');
const localToday = new Date();dateInput.min = `${localToday.getFullYear()}-${String(localToday.getMonth()+1).padStart(2,'0')}-${String(localToday.getDate()).padStart(2,'0')}`;
const toast = document.querySelector('#toast');
document.querySelector('#booking-form').addEventListener('submit',e=>{
  e.preventDefault();const data = new FormData(e.currentTarget);
  const subject = encodeURIComponent('Reservation request — SÉRÉNÉ');
  const body = encodeURIComponent(`Hello SÉRÉNÉ,\n\nI would like to request a reservation.\nName: ${data.get('name')}\nDate: ${data.get('date')}\nTime: ${data.get('time')}\nGuests: ${data.get('guests')}\nEmail: ${data.get('email')}\n\nThank you.`);
  toast.textContent='Opening your email app to send the reservation request…';toast.classList.add('show');
  window.location.href=`mailto:hello@serene.example?subject=${subject}&body=${body}`;
  setTimeout(()=>toast.classList.remove('show'),3500);
});
