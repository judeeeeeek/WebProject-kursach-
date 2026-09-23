(() => {
  const search = document.querySelector('.figma-search input');
  search?.addEventListener('keydown', event => { if (event.key === 'Enter' && search.value.trim()) location.href = `catalog.html?q=${encodeURIComponent(search.value.trim())}`; });
  const vehicleTypes = {'Все виды':'all','Легковые':'passenger','Легкие коммерческие':'commercial','Мототехника':'moto','Грузовые':'truck','Прицепы':'trailer','Автобусы':'bus','Спецтехника':'special'};
  document.querySelectorAll('.figma-subnav a').forEach(link => link.addEventListener('click', event => { const type=vehicleTypes[link.textContent.trim()]; if (!type) return; event.preventDefault(); location.href=`catalog.html?type=${type}`; }));
  document.addEventListener('click', event => { const link = event.target.closest('a[href="#"]'); if (!link) return; event.preventDefault(); window.showToast?.('Раздел будет доступен после публикации следующего обновления.'); });
})();
