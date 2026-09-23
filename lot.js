const id = new URLSearchParams(location.search).get('id') || 1;

async function lot() {
  try {
    const response = await fetch(`http://localhost:3000/lots/${encodeURIComponent(id)}`);
    if (!response.ok) throw new Error('Lot was not found');
    const item = await response.json();
    if (!item || !item.id || !item.image) throw new Error('Lot data is incomplete');

    lotDetail.innerHTML = `<div class="detail-photo"><img src="${item.image}" alt="${item.brand} ${item.model}"></div><article><p class="eyebrow">Активный лот №${item.id}</p><h1>${item.brand}<br>${item.model}</h1><strong class="detail-price">${new Intl.NumberFormat('ru-RU').format(item.price)} ₽</strong><dl><div><dt>Год</dt><dd>${item.year}</dd></div><div><dt>Пробег</dt><dd>${new Intl.NumberFormat('ru-RU').format(item.mileage)} км</dd></div><div><dt>Статус</dt><dd>Торги открыты</dd></div></dl><button class="button button-dark" id="openBid">Сделать ставку ↗</button></article>`;
    document.getElementById('openBid').onclick = () => { bidAmount.value = item.price + 50000; bidDialog.showModal(); };
  } catch {
    location.replace('404.html');
  }
}

document.querySelector('.close-dialog').onclick = () => bidDialog.close();
confirmBid.onclick = () => { bidDialog.close(); showToast('Ставка принята.'); };
lot();
