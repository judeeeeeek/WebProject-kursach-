(() => {
  const grid = document.querySelector('#favoriteGrid'), count = document.querySelector('#favoriteCount');
  const account = JSON.parse(localStorage.getItem('sd-current-account') || '{"id":1}');
  const userId = account.id || 1;
  const money = value => new Intl.NumberFormat('ru-RU').format(value) + ' ₽';
  const draw = async () => {
    try {
      const [favorites, lots] = await Promise.all([window.SDApi.list(`favorites?userId=${userId}`), window.SDApi.list('lots')]);
      const rows = favorites.map(favorite => ({favorite, lot:lots.find(lot => String(lot.id) === String(favorite.lotId))})).filter(item => item.lot);
      count.textContent = `Сохранённых лотов: ${rows.length}`;
      grid.innerHTML = rows.map(({favorite,lot}) => `<article class="active-lot"><a class="active-media" href="lot.html?id=${lot.id}"><img src="${lot.image}" alt="${lot.brand} ${lot.model}"><span class="lot-label">Избранное</span></a><div class="active-description"><a href="lot.html?id=${lot.id}"><h2>${lot.brand} ${lot.model}</h2></a><p>${lot.year} г.в. · ${new Intl.NumberFormat('ru-RU').format(lot.mileage)} км · ${lot.transmission || 'АКПП'}</p><p>г. Москва · Торги активны</p></div><div class="active-price"><small>Текущая цена</small><strong>${money(lot.price)}</strong><button class="bid" data-remove="${favorite.id}">Удалить</button></div></article>`).join('') || '<p>В избранном пока нет лотов. Откройте карточку автомобиля и нажмите «В избранное».</p>';
    } catch { grid.innerHTML = '<p>Запустите JSON Server командой npm run server, чтобы открыть избранное.</p>'; }
  };
  grid.addEventListener('click', async event => { const id = event.target.dataset.remove; if (!id) return; try { await window.SDApi.remove('favorites', id); window.showToast('Лот удалён из избранного.'); draw(); } catch { window.showToast('Не удалось изменить избранное.'); } });
  draw();
})();
