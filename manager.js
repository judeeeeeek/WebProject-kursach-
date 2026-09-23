(() => {
  const lotId = Number(new URLSearchParams(location.search).get('id')) || 1;
  const fallback = {id:lotId, brand:'Porsche', model:'911 Carrera 4S', year:2021, mileage:18540, price:10850000, image:'assets/audi.png', status:'active', transmission:'АКПП', city:'Москва'};
  let managerLot = {...fallback};
  const money = value => `${new Intl.NumberFormat('ru-RU').format(value)} ₽`;
  const by = selector => document.querySelector(selector);
  const text = (selector, value) => { const element = by(selector); if (element) element.textContent = value; };
  const lotName = lot => `${lot.brand} ${lot.model}`.trim();
  const isActive = () => managerLot.status === 'active';

  const render = () => {
    const name = lotName(managerLot);
    text('[data-manager-number]', `Лот № ${String(managerLot.id).padStart(4, '0')}`);
    document.querySelectorAll('[data-manager-name]').forEach(element => element.textContent = name);
    text('[data-manager-brand-model]', name);
    text('[data-manager-year]', managerLot.year);
    text('[data-manager-mileage]', `${new Intl.NumberFormat('ru-RU').format(managerLot.mileage)} км`);
    text('[data-manager-transmission]', managerLot.transmission || 'АКПП');
    text('[data-manager-price]', money(managerLot.price));
    text('[data-manager-status]', isActive() ? 'Активен' : 'Снят с торгов');
    const publish = by('#publishLot');
    if (publish) publish.textContent = isActive() ? 'Снять с торгов' : 'Опубликовать лот';
    const mainImage = by('#managerMainImage');
    if (mainImage) { mainImage.src = managerLot.image || fallback.image; mainImage.alt = name; }
  };
  const save = async patch => {
    const next = {...managerLot, ...patch};
    if (!next.brand.trim() || !next.model.trim()) throw new Error('Укажите марку и модель.');
    if (!Number.isInteger(Number(next.year)) || Number(next.year) < 1950 || Number(next.year) > new Date().getFullYear() + 1) throw new Error('Укажите корректный год выпуска.');
    if (!Number.isFinite(Number(next.mileage)) || Number(next.mileage) < 0) throw new Error('Укажите корректный пробег.');
    if (!Number.isFinite(Number(next.price)) || Number(next.price) < 1 || Number(next.price) > 100000000) throw new Error('Цена должна быть от 1 до 100 000 000 ₽.');
    if (!window.SDApi) throw new Error('JSON Server недоступен.');
    const remote = await window.SDApi.update('lots', managerLot.id, patch);
    managerLot = {...managerLot, ...remote}; render(); return managerLot;
  };

  const details = by('#adminDetails');
  const tabText = {
    'Техническое состояние':'Кузов и основные агрегаты проверены. Существенные замечания отражаются в фотоотчёте.',
    'Комментарии':'Комментариев от покупателей пока нет.',
    'Документы':'ПТС, диагностическая карта и отчёт проверки доступны менеджеру.',
    'История действий':'Лот создан, прошёл модерацию и доступен для управления в системе.'
  };
  document.querySelectorAll('.admin-tabs button').forEach(tab => tab.addEventListener('click', () => {
    document.querySelectorAll('.admin-tabs button').forEach(item => item.classList.remove('active'));
    tab.classList.add('active');
    const isDescription = tab.textContent === 'Описание';
    details.hidden = !isDescription;
    by('#adminTabContent').hidden = isDescription;
    if (!isDescription) by('#adminTabContent').textContent = tabText[tab.textContent] || '';
  }));
  document.querySelectorAll('.admin-gallery div img').forEach(image => image.addEventListener('click', () => {
    by('#managerMainImage').src = image.src;
    window.showToast?.('Основная фотография изменена только для предпросмотра.');
  }));

  const dialog = document.createElement('dialog');
  dialog.className = 'lot-dialog';
  dialog.innerHTML = '<article><button class="dialog-close" type="button" aria-label="Закрыть">×</button><h2>Редактирование лота</h2><div class="manager-edit-grid"><label>Марка<input id="lotEditBrand" required></label><label>Модель<input id="lotEditModel" required></label><label>Год выпуска<input id="lotEditYear" type="number" min="1950"></label><label>Пробег, км<input id="lotEditMileage" type="number" min="0"></label><label>Текущая цена, ₽<input id="lotEditPrice" type="number" min="1"></label><label>Статус<select id="lotEditStatus"><option value="active">Активен</option><option value="removed">Снят с торгов</option></select></label></div><button id="saveLotEdit" type="button">Сохранить изменения</button></article>';
  document.body.append(dialog);
  const closeDialog = () => dialog.close();
  dialog.querySelector('.dialog-close').addEventListener('click', closeDialog);
  by('#editLot').addEventListener('click', () => {
    dialog.querySelector('#lotEditBrand').value = managerLot.brand;
    dialog.querySelector('#lotEditModel').value = managerLot.model;
    dialog.querySelector('#lotEditYear').value = managerLot.year;
    dialog.querySelector('#lotEditMileage').value = managerLot.mileage;
    dialog.querySelector('#lotEditPrice').value = managerLot.price;
    dialog.querySelector('#lotEditStatus').value = managerLot.status === 'active' ? 'active' : 'removed';
    dialog.showModal();
  });
  dialog.querySelector('#saveLotEdit').addEventListener('click', async () => {
    const patch = {brand:dialog.querySelector('#lotEditBrand').value.trim(), model:dialog.querySelector('#lotEditModel').value.trim(), year:Number(dialog.querySelector('#lotEditYear').value), mileage:Number(dialog.querySelector('#lotEditMileage').value), price:Number(dialog.querySelector('#lotEditPrice').value), status:dialog.querySelector('#lotEditStatus').value};
    try { await save(patch); closeDialog(); window.showToast?.('Изменения сохранены в базе данных.'); }
    catch (error) { window.showToast?.(error.message || 'Не удалось сохранить изменения.'); }
  });
  by('#publishLot').addEventListener('click', async () => {
    try { await save({status:isActive() ? 'removed' : 'active'}); window.showToast?.(isActive() ? 'Лот опубликован.' : 'Лот снят с торгов.'); }
    catch (error) { window.showToast?.(error.message || 'Не удалось изменить статус.'); }
  });
  by('#deleteLot').addEventListener('click', async () => {
    if (!confirm(`Удалить лот «${lotName(managerLot)}» из базы?`)) return;
    try { await window.SDApi.remove('lots', managerLot.id); document.querySelector('.admin-lot').innerHTML = '<h1>Лот удалён</h1><p>Запись удалена из JSON-базы.</p><a class="button" href="manager.html?id=2">Открыть следующий лот</a>'; }
    catch { window.showToast?.('Не удалось удалить лот. Проверьте JSON Server.'); }
  });

  if (window.SDApi) {
    window.SDApi.get('lots', lotId).then(lot => { managerLot = {...fallback, ...lot}; render(); }).catch(() => { render(); window.showToast?.('JSON Server недоступен: показан демонстрационный лот.'); });
  } else {
    window.showToast?.('JSON Server недоступен: показан демонстрационный лот.');
  }
  render();
})();
