const API = 'http://localhost:3000/lots';
const grid = document.querySelector('#lotGrid');
let lots = [], visible = 3;
const money = number => new Intl.NumberFormat('ru-RU').format(number) + ' ₽';
async function loadLots() {
  try { const response = await fetch(API); if (!response.ok) throw new Error('API'); lots = await response.json(); }
  catch { grid.innerHTML = '<p class="api-note">Запустите JSON Server командой <code>npm install</code>, затем <code>npm run server</code>.</p>'; return; }
  renderLots();
}
function renderLots() {
  const brand = document.querySelector('#brand').value, price = document.querySelector('#price').value;
  const filtered = lots.filter(l => (brand === 'all' || l.brand === brand) && (price === 'all' || l.price <= +price));
  grid.innerHTML = filtered.slice(0, visible).map(l => `<article class="lot"><a class="lot-img" href="lot.html?id=${l.id}"><img src="${l.image}" alt="${l.brand} ${l.model}"><span class="lot-tag">Активный лот</span></a><button class="fav" data-favorite="${l.id}" aria-label="Добавить в избранное">♡</button><div class="lot-info"><div class="lot-meta"><span>${l.year}</span><span>•</span><span>${new Intl.NumberFormat('ru-RU').format(l.mileage)} км</span></div><h3>${l.brand} ${l.model}</h3><div class="bid-row"><div><span>Текущая ставка</span><strong>${money(l.price)}</strong></div><button class="bid" data-bid="${l.id}">Сделать ставку</button></div></div></article>`).join('') || '<p>По выбранным параметрам лотов пока нет.</p>';
  document.querySelector('#moreLots').style.display = filtered.length > visible ? 'flex' : 'none';
}
document.querySelector('.filter-toggle').addEventListener('click', () => document.querySelector('.filters').classList.toggle('open'));
document.querySelectorAll('#brand,#price').forEach(el => el.addEventListener('change', () => { visible = 3; renderLots(); }));
document.querySelector('#resetFilters').addEventListener('click', () => { document.querySelector('#brand').value = 'all'; document.querySelector('#price').value = 'all'; visible = 3; renderLots(); });
document.querySelector('#moreLots').addEventListener('click', () => { visible += 3; renderLots(); });
grid.addEventListener('click', event => {
  const id = +(event.target.dataset.bid || event.target.dataset.favorite); if (!id) return;
  if (event.target.dataset.favorite) { event.target.textContent = event.target.textContent === '♡' ? '♥' : '♡'; return; }
  const lot = lots.find(item => item.id === id); document.querySelector('#dialogTitle').textContent = `${lot.brand} ${lot.model}`; document.querySelector('#bidAmount').value = lot.price + 50000; document.querySelector('#bidDialog').showModal();
});
document.querySelector('.close-dialog').addEventListener('click', () => document.querySelector('#bidDialog').close());
document.querySelector('#confirmBid').addEventListener('click', () => { document.querySelector('#bidDialog').close(); window.showToast('Ставка принята. Менеджер свяжется с вами.'); });
loadLots();
const heroImages = ['1503376780353-7e6692767b70','1503736334956-4c8f8e92946d','1544829099-b9a0c07fad1a','1555215695-3004980ad54e','1606664515524-ed2f786a0bd6','1556189250-72ba954cfc2b'];
let slide = 0; const hero = document.querySelector('#heroSlide');
function changeSlide(){ slide=(slide+1)%heroImages.length; hero.src=`https://images.unsplash.com/photo-${heroImages[slide]}?auto=format&fit=crop&w=1400&q=85`; }
document.querySelector('#nextSlide').addEventListener('click', changeSlide); setInterval(changeSlide, 6000);
