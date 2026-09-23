(() => {
  const mainImage = document.querySelector('#mainLotImage');
  const lotId = new URLSearchParams(location.search).get('id') || '1';
  const photoSets = { '1':['assets/audi.png','assets/mazda.png','assets/abarth.png'], '2':['assets/mazda.png','assets/audi.png','assets/abarth.png'], '3':['assets/abarth.png','assets/audi.png','assets/mazda.png'] };
  const photos = photoSets[lotId] || photoSets['1'];
  if (mainImage) mainImage.src = photos[0];
  fetch(`http://localhost:3000/lots/${lotId}`).then(response => response.ok ? response.json() : null).then(lot => {
    if (!lot) return;
    if (mainImage) { mainImage.src = lot.image; mainImage.onerror = () => { mainImage.onerror = null; mainImage.src = photos[0]; }; }
    document.querySelector('#lotName').textContent = `${lot.brand} ${lot.model}`;
    document.querySelector('#lotBrand').textContent = lot.brand;
    document.querySelector('#lotModel').textContent = lot.model;
    document.querySelector('#lotYear').textContent = lot.year;
    document.querySelector('#lotMileage').textContent = `${new Intl.NumberFormat('ru-RU').format(lot.mileage)} км`;
    document.querySelector('#lotPrice').textContent = `${new Intl.NumberFormat('ru-RU').format(lot.price)} ₽`;
    document.querySelector('.lot-title-row h1').textContent = `Лот № 2112-${String(lot.id).padStart(4, '0')}`;
    document.querySelector('.crumbs').textContent = `Главная / Мои активные / Лот № 2112-${String(lot.id).padStart(4, '0')}`;
  }).catch(() => {});

  const dialog = document.createElement('dialog');
  dialog.className = 'lot-dialog';
  document.body.append(dialog);
  const openDialog = (title, html) => { dialog.innerHTML = `<article><button class="dialog-close" aria-label="Закрыть">×</button><h2>${title}</h2>${html}</article>`; dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close()); dialog.showModal(); };

  document.querySelectorAll('.thumbs button').forEach(button => button.addEventListener('click', () => {
    const image = button.querySelector('img');
    if (image) { mainImage.src = image.src; return; }
    openDialog('Фотографии лота', `<div class="lot-gallery-grid">${[...photos,...photos].map(src => `<img src="${src}" alt="Фотография автомобиля">`).join('')}</div>`);
  }));

  document.querySelectorAll('.lot-title-row button').forEach(button => button.addEventListener('click', () => {
    if (button.textContent.includes('ГИБДД')) openDialog('Проверка ГИБДД', '<p>VIN отправлен на проверку. В демонстрационной версии: ограничений на регистрацию, розыск и ДТП не обнаружено.</p><button type="button" class="dialog-ok">Понятно</button>');
    else openDialog('Условия продажи', '<p>Торги открытые. Шаг ставки — 50 000 ₽. После победы необходимо подтвердить сделку в течение 24 часов.</p><button type="button" class="dialog-ok">Понятно</button>');
    dialog.querySelector('.dialog-ok')?.addEventListener('click', () => dialog.close());
  }));

  document.querySelector('#bidButton')?.addEventListener('click', () => {
    const current = Number((document.querySelector('#lotPrice').textContent || '').replace(/\D/g, '')) || 0;
    const minimum = current + 50000;
    openDialog('Подтвердить ставку', `<p>Минимальная ставка — <b>${new Intl.NumberFormat('ru-RU').format(minimum)} ₽</b>. Укажите свою цену.</p><label class="bid-label">Ваша ставка<input id="bidAmount" inputmode="numeric" value="${minimum}"></label><button type="button" class="dialog-ok">Подтвердить ставку</button>`);
    dialog.querySelector('.dialog-ok').addEventListener('click', async () => {
      const amount = Number(dialog.querySelector('#bidAmount').value.replace(/\D/g, ''));
      if (!Number.isFinite(amount) || amount < minimum) { window.showToast?.(`Ставка должна быть не меньше ${new Intl.NumberFormat('ru-RU').format(minimum)} ₽`); return; }
      document.querySelector('#lotPrice').textContent = `${new Intl.NumberFormat('ru-RU').format(amount)} ₽`;
      try { await window.SDApi?.update('lots', lotId, {price:amount}); } catch (_) { /* Demonstration still works without JSON Server. */ }
      dialog.close(); window.showToast?.('Ставка принята. Вы стали текущим лидером торгов.');
    });
  });
  const priceBlock = document.querySelector('.lot-price');
  if (priceBlock && window.SDApi) {
    priceBlock.insertAdjacentHTML('beforeend','<button type="button" class="favorite-lot" id="favoriteLot">☆ В избранное</button>');
    document.querySelector('#favoriteLot').addEventListener('click', async event => {
      const userId = JSON.parse(localStorage.getItem('sd-current-account') || '{"id":1}').id || 1;
      try {
        const records = await window.SDApi.list(`favorites?userId=${userId}&lotId=${lotId}`);
        if (records.length) { await window.SDApi.remove('favorites', records[0].id); event.currentTarget.textContent='☆ В избранное'; window.showToast?.('Лот удалён из избранного.'); }
        else { await window.SDApi.create('favorites',{userId,lotId:+lotId}); event.currentTarget.textContent='★ В избранном'; window.showToast?.('Лот добавлен в избранное.'); }
      } catch { window.showToast?.('Запустите JSON Server, чтобы сохранять избранные лоты.'); }
    });
  }
  const tabContent = { 'Описание':'Автомобиль прошёл первичную диагностику. Доступен полный фотоотчёт и история обслуживания.', 'Техническое состояние':'Двигатель и коробка передач работают исправно. Видимые повреждения отражены в фотоотчёте.', 'Комментарии':'Комментариев пока нет. После регистрации можно задать вопрос продавцу.', 'Документы':'ПТС, диагностическая карта и отчёт проверки доступны по запросу менеджеру.', 'Дополнительные торги':'Дополнительные торги не назначены.' };
  document.querySelectorAll('.lot-tabs a').forEach(tab => tab.addEventListener('click', () => { document.querySelectorAll('.lot-tabs a').forEach(item => item.classList.remove('active')); tab.classList.add('active'); openDialog(tab.textContent, `<p>${tabContent[tab.textContent]}</p><button type="button" class="dialog-ok">Закрыть</button>`); dialog.querySelector('.dialog-ok').addEventListener('click', () => dialog.close()); }));
})();
