(() => {
  const storageKey = 'sd-demo-accounts';
  const sessionKey = 'sd-current-account';
  const seed = [
    {id:1, name:'Анна Смирнова', email:'anna@example.com', phone:'+7 900 000-00-01', password:'123456', role:'buyer'},
    {id:4, name:'Сергей Волков', email:'sergey@example.com', phone:'+7 900 000-00-04', password:'123456', role:'seller'},
    {id:10, name:'Дмитрий Морозов', email:'dmitry@example.com', phone:'+7 900 000-00-10', password:'123456', role:'manager'}
  ];
  const safeRead = () => { try { const value = JSON.parse(localStorage.getItem(storageKey) || '[]'); return Array.isArray(value) ? value : []; } catch { return []; } };
  const saveAccounts = value => localStorage.setItem(storageKey, JSON.stringify(value));
  const accounts = () => {
    const saved = safeRead();
    const custom = saved.filter(item => !seed.some(demo => demo.email === item.email));
    /* Seeds replace stale versions from older builds, while newly registered users remain intact. */
    const list = [...seed, ...custom];
    saveAccounts(list);
    return list;
  };
  const normalize = value => String(value || '').trim().toLowerCase().replace(/[\s()\-]/g, '');
  const destination = role => ({buyer:'catalog.html', seller:'seller.html', manager:'manager.html'}[role] || 'catalog.html');
  const startSession = account => {
    const session = {id:account.id, name:account.name, email:account.email, role:account.role, loggedInAt:Date.now()};
    localStorage.setItem(sessionKey, JSON.stringify(session));
    return session;
  };
  const loginForm = document.querySelector('#loginForm');
  if (loginForm) loginForm.addEventListener('submit', event => {
    event.preventDefault();
    const credential = normalize(loginForm.elements.email.value), password = loginForm.elements.password.value;
    const account = accounts().find(item => (normalize(item.email) === credential || normalize(item.phone) === credential) && item.password === password);
    if (!account) { window.showToast?.('Неверный e-mail, телефон или пароль. Откройте «Демо-аккаунты для проверки».'); return; }
    startSession(account); window.showToast?.(`Вход выполнен: ${account.name}`);
    setTimeout(() => location.replace(destination(account.role)), 350);
  });
  const registerForm = document.querySelector('#registerForm');
  if (registerForm) registerForm.addEventListener('submit', event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(registerForm));
    const list = accounts();
    if (list.some(item => normalize(item.email) === normalize(data.email) || (data.phone && normalize(item.phone) === normalize(data.phone)))) { window.showToast?.('Аккаунт с таким e-mail или телефоном уже существует.'); return; }
    const account = {id:`user-${Date.now()}`, name:data.name.trim(), email:data.email.trim().toLowerCase(), phone:data.phone.trim(), password:data.password, role:data.role || 'buyer'};
    list.push(account); saveAccounts(list);
    window.SDApi?.create('users', {name:account.name, email:account.email, role:account.role}).catch(() => null);
    startSession(account); window.showToast?.('Аккаунт создан. Добро пожаловать!');
    setTimeout(() => location.replace(destination(account.role)), 350);
  });
  document.querySelectorAll('[data-signout]').forEach(button => button.addEventListener('click', event => { event.preventDefault(); localStorage.removeItem(sessionKey); location.replace('index.html'); }));
})();
