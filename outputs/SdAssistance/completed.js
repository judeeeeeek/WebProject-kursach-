const completedLots = [
  { id:'2112-0806', title:'Hyundai Tucson, 2017 г', price:1405000, status:'Победила другая ставка', type:'closed', image:'assets/abarth.png' },
  { id:'2112-0812', title:'Mazda CX-5, 2019 г', price:980000, status:'Ожидает подтверждения продавца', type:'open', image:'assets/mazda.png' },
  { id:'2112-0821', title:'Audi e-tron, 2021 г', price:1450000, status:'Сделка завершена', type:'closed', image:'assets/audi.png' },
  { id:'2112-0830', title:'Toyota Camry, 2020 г', price:1670000, status:'Ожидает оплаты', type:'open', image:'assets/abarth.png' },
  { id:'2112-0836', title:'Volvo XC90, 2021 г', price:3250000, status:'Сделка завершена', type:'closed', image:'assets/audi.png' },
  { id:'2112-0841', title:'BMW X3, 2020 г', price:2850000, status:'Победила другая ставка', type:'closed', image:'assets/mazda.png' }
];
const rows = document.querySelector('#completedRows'), moreButton = document.querySelector('#showMore'), filters = document.querySelectorAll('.completed-filter a'), pageButtons = document.querySelectorAll('.completed-pagination button');
let currentFilter = 'all', currentSort = 'default', currentPage = 1, expanded = false;
const money = value => new Intl.NumberFormat('ru-RU').format(value) + ' ₽';

const dialog = document.createElement('dialog');
dialog.className = 'lot-dialog';
document.body.append(dialog);
function openDialog(title, text) { dialog.innerHTML = `<article><button class="dialog-close" aria-label="Закрыть">×</button><h2>${title}</h2><p>${text}</p><button class="dialog-ok" type="button">Закрыть</button></article>`; dialog.querySelector('.dialog-close').onclick = dialog.querySelector('.dialog-ok').onclick = () => dialog.close(); dialog.showModal(); }

function visibleLots() {
  let list = completedLots.filter(lot => currentFilter === 'all' || lot.type === currentFilter);
  if (currentSort === 'low') list = [...list].sort((a,b) => a.price - b.price);
  if (currentSort === 'high') list = [...list].sort((a,b) => b.price - a.price);
  return list;
}
function render() {
  const list = visibleLots(), perPage = 2, start = expanded ? 0 : (currentPage - 1) * perPage, display = expanded ? list : list.slice(start, start + perPage);
  rows.innerHTML = display.map(lot => `<article class="completed-row"><img src="${lot.image}" alt="${lot.title}"><div class="completed-info"><small>Лот:</small><h2>№ ${lot.id}</h2><h3>${lot.title}</h3><p>Бензин, 144 л.с., 1983 см³<br>АКПП, 85 000 км, VIN: 1234567890123</p><p>Продавец: ООО «Ромашка», Москва</p><p>Начальная цена: <b>785 000.00 ₽</b><br>Текущая цена: <b>${money(lot.price)}</b></p><p>Начато: 08.12.2021 18:44<br>Завершено: 08.12.2021 18:44</p></div><div class="completed-action"><div><button data-action="gibdd">Проверить в ГИБДД</button><button data-action="terms">Условия покупки</button></div><small>Статус:</small><strong class="${lot.type}">${lot.status}</strong></div></article>`).join('') || '<p>По этому фильтру лотов нет.</p>';
  moreButton.textContent = expanded ? 'Свернуть список' : 'Показать еще';
  pageButtons.forEach((button, index) => button.classList.toggle('active', !expanded && index === currentPage - 1));
}

rows.addEventListener('click', event => { const button = event.target.closest('button'); if (!button) return; if (button.dataset.action === 'gibdd') openDialog('Проверка ГИБДД', 'Проверка VIN завершена: запретов на регистрационные действия, ограничений и розыска не обнаружено.'); if (button.dataset.action === 'terms') openDialog('Условия покупки', 'Покупатель подтверждает предложение в течение 24 часов после завершения торгов. Договор и документы оформляет менеджер.'); });
moreButton.addEventListener('click', () => { expanded = !expanded; render(); });
filters.forEach(link => link.addEventListener('click', () => { filters.forEach(item => item.classList.remove('active')); link.classList.add('active'); const text = link.textContent.toLowerCase(); currentFilter = text.includes('открытые') ? 'open' : text.includes('закрытые') ? 'closed' : 'all'; currentSort = text.includes('дешевые') ? 'low' : text.includes('дорогие') ? 'high' : 'default'; currentPage = 1; expanded = false; render(); }));
pageButtons.forEach((button, index) => button.addEventListener('click', () => { currentPage = index < 3 ? index + 1 : 3; expanded = false; render(); rows.scrollIntoView({behavior:'smooth', block:'start'}); }));
render();
