(() => {
  const form = document.querySelector('#lotPlacement');
  const panels = [...document.querySelectorAll('[data-step-panel]')];
  const steps = [...document.querySelectorAll('[data-step]')];
  const modal = document.querySelector('#photoModal');
  const editorImage = document.querySelector('#editorImage');
  let currentStep = 1;

  const renderStep = () => {
    panels.forEach(panel => panel.hidden = Number(panel.dataset.stepPanel) !== currentStep);
    steps.forEach(step => {
      const number = Number(step.dataset.step);
      step.classList.toggle('active', number === currentStep);
      step.classList.toggle('done', number < currentStep);
    });
    document.querySelector('#previousStep').hidden = currentStep === 1;
    document.querySelector('#nextStep').hidden = currentStep === 4;
    document.querySelector('#createLot').hidden = currentStep !== 4;
  };
  const validCurrentStep = () => {
    const fields = panels.find(panel => Number(panel.dataset.stepPanel) === currentStep).querySelectorAll('[required]');
    const invalid = [...fields].find(field => !field.value.trim());
    if (invalid) { invalid.focus(); window.showToast?.('Заполните обязательные поля, отмеченные звёздочкой.'); return false; }
    return true;
  };
  document.querySelector('#nextStep').addEventListener('click', () => { if (validCurrentStep()) { currentStep += 1; renderStep(); } });
  document.querySelector('#previousStep').addEventListener('click', () => { currentStep -= 1; renderStep(); });
  steps.forEach(step => step.addEventListener('click', () => { const target = Number(step.dataset.step); if (target <= currentStep || validCurrentStep()) { currentStep = target; renderStep(); } }));

  const close = () => modal.setAttribute('aria-hidden', 'true');
  document.querySelectorAll('[data-photo]').forEach(button => button.addEventListener('click', () => { editorImage.src = button.dataset.photo; modal.setAttribute('aria-hidden', 'false'); }));
  document.querySelector('[data-add]').addEventListener('click', () => { editorImage.src = 'assets/audi.png'; modal.setAttribute('aria-hidden', 'false'); });
  document.querySelector('.modal-close').addEventListener('click', close);
  document.querySelector('.cancel-photo').addEventListener('click', close);
  document.querySelector('.save-photo').addEventListener('click', () => { close(); window.showToast?.('Изменения фотографии сохранены.'); });
  let rotation = 0;
  document.querySelectorAll('.editor-tools button').forEach((button, index) => button.addEventListener('click', () => {
    if (index === 0) rotation = (rotation - 90) % 360;
    if (index === 1) editorImage.style.transform = editorImage.style.transform.includes('scale') ? `rotate(${rotation}deg)` : `rotate(${rotation}deg) scale(1.12)`;
    if (index === 2) window.showToast?.('Текстовая пометка добавлена к фотографии.');
    if (index === 3) editorImage.style.filter = editorImage.style.filter ? '' : 'contrast(1.15)';
    if (index === 4) editorImage.style.filter = 'grayscale(1)';
    if (index !== 1) editorImage.style.transform = `rotate(${rotation}deg)`;
  }));

  const fileInput = document.createElement('input'); fileInput.type = 'file'; fileInput.accept = '.pdf,image/*'; fileInput.hidden = true; document.body.append(fileInput);
  document.querySelector('.document-upload').addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', () => { if (fileInput.files[0]) document.querySelector('#documentName').textContent = `Выбран: ${fileInput.files[0].name}`; });
  document.querySelector('#createLot').addEventListener('click', async () => {
    if (!validCurrentStep()) return;
    const data = Object.fromEntries(new FormData(form));
    const draft = { brand:data.brand, model:data.model, year:Number(data.year), mileage:Number(data.mileage), price:Number(data.price), image:'assets/audi.png', status:'active', type:data.type || 'passenger' };
    try { const lot = await window.SDApi.create('lots', draft); window.showToast?.(`Лот № ${lot.id} размещён.`); setTimeout(() => location.href = `lot.html?id=${lot.id}`, 700); }
    catch (_) { window.showToast?.('Не удалось соединиться с JSON Server. Запустите npm run server.'); }
  });
  renderStep();
})();
