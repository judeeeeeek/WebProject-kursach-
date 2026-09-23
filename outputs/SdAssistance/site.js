(() => {
  const apiBase = 'http://localhost:3000';
  const apiRequest = async (path, options = {}) => {
    const response = await fetch(`${apiBase}/${path}`, {headers:{'Content-Type':'application/json', ...(options.headers || {})}, ...options});
    if (!response.ok) throw new Error(`JSON Server: ${response.status}`);
    return response.status === 204 ? null : response.json();
  };
  window.SDApi = {
    list: resource => apiRequest(resource),
    get: (resource, id) => apiRequest(`${resource}/${id}`),
    create: (resource, data) => apiRequest(resource, {method:'POST', body:JSON.stringify(data)}),
    update: (resource, id, data) => apiRequest(`${resource}/${id}`, {method:'PATCH', body:JSON.stringify(data)}),
    remove: (resource, id) => apiRequest(`${resource}/${id}`, {method:'DELETE'})
  };
  const figmaStyles = document.createElement('link'); figmaStyles.rel = 'stylesheet'; figmaStyles.href = 'figma-pages.css'; document.head.append(figmaStyles);
  const fidelityStyles = document.createElement('link'); fidelityStyles.rel = 'stylesheet'; fidelityStyles.href = 'fidelity.css'; document.head.append(fidelityStyles);
  const courseStyles = document.createElement('link'); courseStyles.rel = 'stylesheet'; courseStyles.href = 'coursework.css'; document.head.append(courseStyles);
  const auctionStyles = document.createElement('link'); auctionStyles.rel = 'stylesheet'; auctionStyles.href = 'auction-ui.css'; document.head.append(auctionStyles);
  const header = document.querySelector('.header');
  if (header) header.innerHTML = `<div class="figma-top"><div class="figma-top-inner"><button class="figma-burger" data-menu aria-label="Открыть меню"><i></i><i></i><i></i></button><a class="figma-logo" href="index.html"><strong>SD</strong>Assistance <small>В партнерстве с Silver<b>DAT</b><sup>®</sup></small></a><label class="figma-search"><span>⌕</span><input aria-label="Поиск по лотам" placeholder="Поиск по лотам"></label><a class="figma-add" href="place.html">＋ Добавить лот</a><button class="figma-user" type="button" aria-label="Открыть меню аккаунта" aria-haspopup="true" aria-expanded="false">♙</button><div class="figma-account" hidden></div></div></div><nav class="figma-nav"><div><a href="catalog.html">Мои активные <b>0</b></a><a href="seller.html">Дополнительные торги</a><a href="completed.html">Мои завершенные <b class="green">5</b></a><a href="favorites.html">Избранное</a><a href="manager.html">Архив <b>10</b></a></div></nav>`;
  if (header && document.querySelector('.admin-lot')) { header.classList.add('admin-header'); header.querySelector('.figma-nav>div').innerHTML = '<a href="manager.html">Все</a><a href="manager.html">Активные</a><a href="manager.html">На модерации</a><a href="manager.html">Отклоненные</a><a href="completed.html">Завершенные</a><a href="manager.html">На передачу</a>'; }
  if (header) header.insertAdjacentHTML('beforeend','<nav class="figma-drawer" aria-label="Быстрая навигация"><a href="index.html">Главная</a><a href="catalog.html">Каталог лотов</a><a href="favorites.html">Избранное</a><a href="completed.html">Завершённые торги</a><a href="seller.html">Кабинет продавца</a><a href="place.html">Разместить лот</a><a href="how-it-works.html">Как это работает</a><a href="contacts.html">Контакты</a></nav>');
  const footerMarkup = '<div class="app-footer-links"><a href="about.html">О компании</a><a href="how-it-works.html">Как это работает</a><a href="catalog.html">Каталог</a><a href="contacts.html">Контакты</a><a href="register.html">Регистрация</a><div class="app-payments"><b>VISA</b><b>mastercard</b><b>МИР</b></div></div><div class="app-footer-contact"><a class="footer-phone" href="tel:88005502665">8 800 550-26-65</a><small>Звонок по России бесплатный</small><a href="mailto:assist@sd-assist.ru">assist@sd-assist.ru</a><a href="mailto:auction@sd-assist.ru">auction@sd-assist.ru</a><div class="app-social"><a href="https://vk.com" aria-label="ВКонтакте">VK</a><a href="https://facebook.com" aria-label="Facebook">f</a><a href="https://instagram.com" aria-label="Instagram">◎</a><a href="https://youtube.com" aria-label="YouTube">▶</a><span>Мы в соцсетях</span></div></div>';
  let appFooter = document.querySelector('.app-footer');
  if (!appFooter && !document.body.classList.contains('auth-body') && !document.body.classList.contains('home-page')) { document.body.insertAdjacentHTML('beforeend', '<footer class="app-footer"></footer>'); appFooter = document.querySelector('.app-footer'); }
  if (appFooter) appFooter.innerHTML = footerMarkup;
  document.querySelector('.figma-nav')?.insertAdjacentHTML('beforeend','<button class="figma-settings-button" data-course-settings>Настройки</button>');
  let currentAccount = null; try { currentAccount = JSON.parse(localStorage.getItem('sd-current-account') || 'null'); } catch { localStorage.removeItem('sd-current-account'); }
  const accountRoute = {buyer:'catalog.html', seller:'seller.html', manager:'manager.html'};
  const roleLabel = {buyer:'Покупатель', seller:'Продавец', manager:'Администратор'};
  const pageName = location.pathname.split('/').pop() || 'index.html';
  const accountButton = document.querySelector('.figma-user');
  const accountMenu = document.querySelector('.figma-account');
  if (currentAccount) {
    document.body.dataset.role = currentAccount.role;
    const route = accountRoute[currentAccount.role] || 'catalog.html';
    const dashboardTitle = currentAccount.role === 'manager' ? 'Система управления' : currentAccount.role === 'seller' ? 'Кабинет продавца' : 'Личный кабинет';
    const navList = header?.querySelector('.figma-nav>div');
    if (navList) {
      if (currentAccount.role === 'buyer') navList.innerHTML = '<a href="catalog.html">Мои активные <b>0</b></a><a href="completed.html">Мои завершенные <b class="green">5</b></a><a href="favorites.html">Избранное</a>';
      if (currentAccount.role === 'seller') navList.innerHTML = '<a href="seller.html">Мои активные</a><a href="place.html">Разместить лот</a><a href="completed.html">Завершенные сделки</a>';
      if (currentAccount.role === 'manager') navList.innerHTML = '<a href="manager.html">Все</a><a href="manager.html">Активные</a><a href="manager.html">На модерации</a><a href="manager.html">Отклоненные</a><a href="completed.html">Завершенные</a><a href="manager.html">На передачу</a>';
      if (currentAccount.role !== 'manager') {
        const items = [...navList.querySelectorAll('a')];
        let selected = false;
        items.forEach(item => { const active = item.getAttribute('href') === pageName; item.classList.toggle('active', active); selected ||= active; });
        if (!selected) items[0]?.classList.add('active');
      }
    }
    if (accountButton) { accountButton.title = `Аккаунт: ${currentAccount.name}`; accountButton.setAttribute('aria-label', `Аккаунт: ${currentAccount.name}`); }
    if (accountMenu) accountMenu.innerHTML = `<p><b>${currentAccount.name}</b><span>${roleLabel[currentAccount.role] || 'Пользователь'}</span></p><a href="${route}">${dashboardTitle}</a>${currentAccount.role === 'buyer' ? '<a href="favorites.html">Избранное</a>' : ''}${currentAccount.role === 'seller' ? '<a href="place.html">Разместить лот</a>' : ''}<button type="button" data-signout>Выйти из аккаунта</button>`;
    document.querySelector('.figma-drawer')?.insertAdjacentHTML('beforeend', '<a href="index.html" data-signout>Выйти из аккаунта</a>');
  } else if (accountMenu) {
    accountMenu.innerHTML = '<p><b>Гость</b><span>Войдите, чтобы участвовать в торгах</span></p><a href="login.html">Войти</a><a href="register.html">Регистрация</a>';
  }
  if (accountButton && accountMenu) {
    accountButton.addEventListener('click', event => { event.stopPropagation(); const open = accountMenu.hidden; accountMenu.hidden = !open; accountButton.setAttribute('aria-expanded', String(open)); });
    accountMenu.addEventListener('click', event => event.stopPropagation());
    document.addEventListener('click', () => { accountMenu.hidden = true; accountButton.setAttribute('aria-expanded', 'false'); });
  }
  const roleAccess = {'seller.html':['seller'], 'place.html':['seller'], 'manager.html':['manager']};
  if (currentAccount && roleAccess[pageName] && !roleAccess[pageName].includes(currentAccount.role)) {
    window.showToast?.('Этот раздел доступен для другой роли аккаунта.');
    setTimeout(() => location.replace(accountRoute[currentAccount.role] || 'catalog.html'), 550);
  }
  document.querySelectorAll('[data-signout]').forEach(button => button.addEventListener('click', event => { event.preventDefault(); localStorage.removeItem('sd-current-account'); location.replace('index.html'); }));
  const saved = JSON.parse(localStorage.getItem('sd-settings') || '{}');
  const root = document.documentElement;
  if (saved.theme === 'dark') root.dataset.theme = 'dark';
  if (saved.vision) root.dataset.vision = 'true';
  const save = update => localStorage.setItem('sd-settings', JSON.stringify({...JSON.parse(localStorage.getItem('sd-settings') || '{}'), ...update}));
  window.showToast = text => { const toast = document.querySelector('.toast') || Object.assign(document.body.appendChild(document.createElement('div')), {className:'toast'}); toast.textContent = text; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 3500); };
  document.querySelector('[data-theme]')?.addEventListener('click', () => { const dark = root.dataset.theme !== 'dark'; root.dataset.theme = dark ? 'dark' : ''; save({theme: dark ? 'dark' : 'light'}); document.dispatchEvent(new CustomEvent('sd-settings-change')); });
  document.querySelector('[data-vision]')?.addEventListener('click', () => { const active = root.dataset.vision !== 'true'; root.dataset.vision = active ? 'true' : ''; save({vision: active}); document.dispatchEvent(new CustomEvent('sd-settings-change')); });
  document.querySelector('[data-lang]')?.addEventListener('click', event => { const en = event.currentTarget.textContent === 'EN'; event.currentTarget.textContent = en ? 'RU' : 'EN'; save({language: en ? 'en' : 'ru'}); document.dispatchEvent(new CustomEvent('sd-settings-change')); window.showToast(en ? 'English interface is enabled' : 'Русский интерфейс включён'); });
  document.querySelector('[data-menu]')?.addEventListener('click', event => { const open=header?.classList.toggle('menu-open'); document.querySelector('.figma-nav')?.classList.toggle('open',open); event.currentTarget.setAttribute('aria-expanded',String(open)); });
  document.querySelector('[data-reset]')?.addEventListener('click', () => { localStorage.removeItem('sd-settings'); root.dataset.theme = ''; root.dataset.vision = ''; document.dispatchEvent(new CustomEvent('sd-settings-change')); window.showToast('Настройки сброшены'); });
  const timerTargets = [...document.querySelectorAll('p, span, b')].filter(element => element.children.length === 0 && element.textContent.trim() === '14:59:15');
  if (timerTargets.length) {
    const timerKey = 'sd-auction-end-time';
    let endTime = Number(localStorage.getItem(timerKey));
    if (!Number.isFinite(endTime) || endTime <= Date.now()) { endTime = Date.now() + ((14 * 60 * 60 + 59 * 60 + 15) * 1000); localStorage.setItem(timerKey, String(endTime)); }
    const tick = () => { const remaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000)); const text = remaining ? [Math.floor(remaining / 3600), Math.floor((remaining % 3600) / 60), remaining % 60].map(value => String(value).padStart(2, '0')).join(':') : 'Торги завершены'; timerTargets.forEach(target => target.textContent = text); if (!remaining) clearInterval(timer); };
    tick(); const timer = setInterval(tick, 1000);
  }
  setTimeout(() => document.querySelector('.preloader')?.remove(), 900);
  const courseScript = document.createElement('script'); courseScript.src = 'coursework.js'; document.body.append(courseScript);
  const interactionScript = document.createElement('script'); interactionScript.src = 'interactions.js'; document.body.append(interactionScript);
})();
