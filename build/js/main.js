// Populate nav lists from the main desktop nav
const mainNav = document.querySelector('#nav');
if (mainNav) {
  const mainItems = mainNav.innerHTML;

  // Populate fixed nav
  const fixedNav = document.querySelector('.nav_fix_list');
  if (fixedNav) {
    fixedNav.innerHTML = mainItems
      .replace(/header_item/g, 'nav_fix_item')
      .replace(/href=/g, 'class="nav_link" href=');
  }

  // Populate mobile nav
  const mobileNav = document.querySelector('.header_nav--mobile .header_list');
  if (mobileNav) {
    mobileNav.innerHTML = mainItems;
  }
}

const nav = document.querySelectorAll('nav ul');

nav.forEach((item) => {
  const anchors = item.querySelectorAll('a');
  anchors.forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      event.preventDefault();

      const href = anchor.href;
      if (href.includes('#')) {
        const hrefHash = href.substring(href.indexOf('#'));
        const target = document.querySelector(hrefHash);
        target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});

const slider = document.querySelector('#slides_container');
const clients = document.querySelector('#clients');
const slides = clients.querySelectorAll('.house_slide');

slides.forEach(({ dataset: { index } }) => {
  const slide = document.createElement('div');
  const img = document.createElement('img');
  const number = document.createElement('span');

  number.textContent = index;
  slide.className = 'house_slider_img';
  slide.dataset.index = index;
  img.src = './build/img/house_full1.png';

  slide.appendChild(img);
  slide.appendChild(number);
  slider.appendChild(slide);
});

clients.addEventListener('click', (event) => {
  const houseSlide = event.target.closest('.house_slide');
  if (houseSlide) {
    enableSlider(houseSlide.dataset.index);
  }
});

const enableSlider = (index) => {
  const popupSlider = document.querySelector('.house_slider');
  const sliderClose = popupSlider.querySelector('.cross');
  const firstSlide = popupSlider.querySelector('.house_slider_img');

  popupSlider.style.display = 'block';
  popupSlider.dataset.show = index;

  if (index > 0) {
    firstSlide.style.marginLeft = `${-100 * index}%`;
  }

  sliderClose.addEventListener('click', disableSlider);
};

const disableSlider = () => {
  const popupSlider = document.querySelector('.house_slider');
  popupSlider.style.display = 'none';
};

