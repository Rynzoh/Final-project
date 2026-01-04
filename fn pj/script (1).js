/* =========================
   HERO / SLIDER PRINCIPAL
========================= */

const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const title = document.getElementById('heroTitle');
const text = document.getElementById('heroText');
const prevBtn = document.querySelector('.hero-nav.prev');
const nextBtn = document.querySelector('.hero-nav.next');
const leftZone = document.querySelector('.hero-left');
const rightZone = document.querySelector('.hero-right');

let heroIndex = 0;

function showSlide(i) {
  slides.forEach(slide => slide.classList.remove('active'));
  dots.forEach(dot => dot.classList.remove('active'));

  slides[i].classList.add('active');
  dots[i].classList.add('active');

  title.textContent = slides[i].dataset.title;
  text.textContent = slides[i].dataset.text;
}

function nextSlide() {
  heroIndex = (heroIndex + 1) % slides.length;
  showSlide(heroIndex);
}

function prevSlide() {
  heroIndex = (heroIndex - 1 + slides.length) % slides.length;
  showSlide(heroIndex);
}

// autoplay hero
setInterval(nextSlide, 5000);

// dots
dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    heroIndex = i;
    showSlide(heroIndex);
  });
});

// botones
nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

// zonas invisibles
rightZone.addEventListener('click', nextSlide);
leftZone.addEventListener('click', prevSlide);


/* =========================
   MENU DESTINO
========================= */

const destinationBtn = document.getElementById('destinationBtn');
const destinationMenu = document.getElementById('destinationMenu');

destinationBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  destinationMenu.classList.toggle('open');
});

document.addEventListener('click', () => {
  destinationMenu.classList.remove('open');
});


/* =========================
   SERVICIOS - CARRUSEL PREMIUM
========================= */

/*
  Cada .service-card necesita:
  - .service-bg
  - .service-name
  - .service-socials a (3)
  - .lux-btn
*/

document.querySelectorAll('.service-card').forEach(card => {

  const data = [
    {
      name: "Empresa 1",
      img: "https://images.unsplash.com/photo-1552566626-52f8b828add9",
      ig: "#",
      wa: "#",
      fb: "#"
    },
    {
      name: "Empresa 2",
      img: "https://images.unsplash.com/photo-1528605248644-14dd04022da1",
      ig: "#",
      wa: "#",
      fb: "#"
    },
    {
      name: "Empresa 3",
      img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe",
      ig: "#",
      wa: "#",
      fb: "#"
    }
  ];

  const bg = card.querySelector('.service-bg');
  const name = card.querySelector('.service-name');
  const socials = card.querySelectorAll('.service-socials a');
  const btn = card.querySelector('.lux-btn');

  let index = 0;

  function render() {
    const d = data[index];
    bg.style.backgroundImage = `url(${d.img})`;
    name.textContent = d.name;
    socials[0].href = d.ig;
    socials[1].href = d.wa;
    socials[2].href = d.fb;
  }

  render();

  // autoplay elegante
  setInterval(() => {
    index = (index + 1) % data.length;
    render();
  }, 6000);

  // botón fabuloso
  btn.addEventListener('click', () => {
    index = (index + 1) % data.length;
    render();
  });

});
