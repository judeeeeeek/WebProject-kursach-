const catalogGrid = document.querySelector('#catalogGrid'), perPage = 6;
let page = 1, source = [];
const fmt = n => new Intl.NumberFormat('ru-RU').format(n) + ' ₽';
const qs = new URLSearchParams(location.search);
const search = document.querySelector('#search'), catalogBrand = document.querySelector('#catalogBrand'), catalogType = document.querySelector('#catalogType'), sortSelect = document.querySelector('#sort'), resultCount = document.querySelector('#resultCount'), pagination = document.querySelector('#pagination');
const filterInputs = document.querySelectorAll('.active-filter input'), modelFilter = filterInputs[0], priceFrom = filterInputs[1], priceTo = filterInputs[2], yearFilter = document.querySelectorAll('.active-filter select')[2];
const selectedType = qs.get('type') || 'all';
const typeName = {all:'Все виды',passenger:'Легковые',commercial:'Легкие коммерческие',moto:'Мототехника',truck:'Грузовые',trailer:'Прицепы',bus:'Автобусы',special:'Спецтехника'};
const categoryFor = lot => lot.type || 'passenger';
search.value = qs.get('q') || '';
catalogType.value = selectedType;

async function getLots() {
  try { source = await window.SDApi.list('lots'); draw(); }
  catch { catalogGrid.innerHTML = '<p class="api-note">Нет соединения с JSON Server. Выполните <code>npm install</code> и <code>npm run server</code>.</p>'; }
}

function draw() {
  const query = search.value.toLowerCase(), brand = catalogBrand.value, sort = sortSelect.value, model = (modelFilter.value || '').toLowerCase(), year = yearFilter.value, from = +priceFrom.value || 0, to = +priceTo.value || Infinity;
  const type = catalogType.value;
  let data = source.filter(x => (type === 'all' || categoryFor(x) === type) && (brand === 'all' || x.brand === brand) && (`${x.brand} ${x.model}`).toLowerCase().includes(query) && x.model.toLowerCase().includes(model) && (year === 'Все годы' || String(x.year) === year) && x.price >= from && x.price <= to);
  data.sort((a, b) => sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : b.year - a.year);
  const pages = Math.max(1, Math.ceil(data.length / perPage)); page = Math.min(page, pages);
  resultCount.textContent = `${typeName[type]} · показано ${data.length} из ${source.length} автомобилей`;
  catalogGrid.innerHTML = data.slice((page - 1) * perPage, page * perPage).map((x, i) => `<article class="active-lot ${i === 1 ? 'selected' : ''}"><a class="active-media" href="lot.html?id=${x.id}"><img src="${x.image}" alt="${x.brand} ${x.model}" onerror="this.onerror=null;this.src='assets/audi.png'"><span class="lot-label">Текущая ставка</span></a><div class="active-description"><a href="lot.html?id=${x.id}"><h2>${x.brand} ${x.model} · Лот № 2112-${String(x.id).padStart(4, '0')}</h2></a><p>${x.year} г.в. · ${new Intl.NumberFormat('ru-RU').format(x.mileage)} км · ${x.transmission || 'АКПП'}</p><p>г. Москва · Дата торгов: 25.04.2023, 15:00</p></div><div class="active-price"><small>Текущая цена</small><strong>${fmt(x.price)}</strong><a class="bid" href="lot.html?id=${x.id}">Перейти к торгам</a></div></article>`).join('') || '<p>В этой категории пока нет лотов.</p>';
  pagination.innerHTML = Array.from({ length: pages }, (_, i) => `<button class="${i + 1 === page ? 'active' : ''}" data-page="${i + 1}">${i + 1}</button>`).join('');
}

[search, catalogType, catalogBrand, sortSelect, modelFilter, priceFrom, priceTo, yearFilter].forEach(element => {
  const refresh = () => { page = 1; draw(); };
  element.addEventListener('input', refresh);
  element.addEventListener('change', refresh);
});
pagination.addEventListener('click', event => { if (event.target.dataset.page) { page = +event.target.dataset.page; draw(); scrollTo(0, 0); } });
document.querySelector('#saveSearch').addEventListener('click', () => { localStorage.setItem('sd-saved-search', JSON.stringify({ type: catalogType.value, query: search.value, brand: catalogBrand.value, model: modelFilter.value, year: yearFilter.value, from: priceFrom.value, to: priceTo.value, sort: sortSelect.value })); window.showToast?.('Поиск сохранён в личном кабинете'); });
getLots();
