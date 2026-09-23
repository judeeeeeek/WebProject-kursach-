const recentLots = [['450 000 ₽','Abarth 124 GT 2011','assets/abarth.png','61322/1','открытый'],['980 000 ₽','Mazda CX-5, 2019 г','assets/mazda.png','61322/1','закрытый'],['1 450 000 ₽','Audi e-tron, 2021 г','assets/audi.png','61322/1','открытый'],['980 000 ₽','Mazda CX-5, 2019 г','assets/mazda.png','61322/1','закрытый'],['1 450 000 ₽','Audi e-tron, 2021 г','assets/audi.png','61322/1','открытый'],['450 000 ₽','Abarth 124 GT 2011','assets/abarth.png','61322/1','открытый']];
window.showToast=window.showToast||((text)=>{const toast=Object.assign(document.body.appendChild(document.createElement('div')),{className:'toast'});toast.textContent=text;toast.classList.add('show');setTimeout(()=>toast.remove(),3000)});
const footerSections={
  'Партнеры':['Партнеры','SDAssistance работает с экспертными организациями, сервисными центрами и площадками по всей России. Для подключения оставьте заявку через раздел «Контакты».'],
  'Новости':['Новости','В этом демонстрационном проекте новости обновляются в личном кабинете администратора. Здесь будут публиковаться объявления о новых торгах и изменениях регламентов.'],
  'Документация / Регламенты':['Документация и регламенты','Порядок регистрации, участия в торгах, проведения осмотра и оформления сделки доступен пользователю после входа в личный кабинет.'],
  'Проверка транспортного средства':['Проверка транспортного средства','Проверка VIN и документов выполняется менеджером при размещении лота. Откройте «Размещение лота», чтобы приложить документы автомобиля.']
};
const infoDialog=document.createElement('dialog');
infoDialog.className='home-info-dialog';
infoDialog.innerHTML='<form method="dialog"><button aria-label="Закрыть">×</button><h2></h2><p></p><a href="contacts.html">Связаться с нами</a></form>';
document.body.append(infoDialog);
document.querySelectorAll('a[href="#"]').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();const [title,text]=footerSections[link.textContent.trim()]||['Информация','Этот раздел находится в разработке.'];infoDialog.querySelector('h2').textContent=title;infoDialog.querySelector('p').textContent=text;infoDialog.showModal();}));
document.querySelector('.home-search input').addEventListener('keydown',event=>{if(event.key==='Enter'&&event.currentTarget.value.trim())location.href=`catalog.html?q=${encodeURIComponent(event.currentTarget.value.trim())}`});
document.querySelector('#homeLots').innerHTML = recentLots.map(lot => `<article class="home-lot"><a href="lot.html"><div class="home-lot-image"><img src="${lot[2]}" alt="${lot[1]}"><b>${lot[0]}</b></div><h3>${lot[1]}</h3></a><dl><div><dt>Лот:</dt><dd class="${lot[4] === 'закрытый' ? 'closed' : ''}">${lot[3]} <span>(${lot[4]})</span></dd></div><div><dt>Город:</dt><dd>Москва</dd></div><div><dt>Пробег:</dt><dd>200 000 км</dd></div><div><dt>КПП:</dt><dd>АКПП</dd></div><div><dt>Двигатель:</dt><dd>2 см3 (230 л.с.)</dd></div></dl></article>`).join('');
const hero = document.querySelector('.home-hero img');
const heroSlides = ['assets/hero-dashboard.png','https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1600&q=85','https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=85','https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1600&q=85','https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1600&q=85','https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=85'];
let heroSlide = 0;
document.querySelector('.home-hero').insertAdjacentHTML('beforeend','<div class="hero-carousel-controls"><button type="button" data-hero-prev aria-label="Предыдущий слайд">←</button><span aria-live="polite">1 / 6</span><button type="button" data-hero-next aria-label="Следующий слайд">→</button></div>');
const setHero = next => { heroSlide = (next + heroSlides.length) % heroSlides.length; hero.src = heroSlides[heroSlide]; document.querySelector('.hero-carousel-controls span').textContent = `${heroSlide + 1} / ${heroSlides.length}`; };
document.querySelector('[data-hero-prev]').addEventListener('click',()=>setHero(heroSlide-1));
document.querySelector('[data-hero-next]').addEventListener('click',()=>setHero(heroSlide+1));
document.querySelector('.home-contact .social').innerHTML='<a href="https://vk.com" aria-label="ВКонтакте">VK</a><a href="https://facebook.com" aria-label="Facebook">f</a><a href="https://instagram.com" aria-label="Instagram">◎</a><a href="https://youtube.com" aria-label="YouTube">▶</a><span>Мы в соцсетях</span>';
let carouselTimer = setInterval(()=>setHero(heroSlide+1),6000);
document.querySelector('.home-hero').addEventListener('mouseenter',()=>clearInterval(carouselTimer));
document.querySelector('.home-hero').addEventListener('mouseleave',()=>{clearInterval(carouselTimer);carouselTimer=setInterval(()=>setHero(heroSlide+1),6000)});
