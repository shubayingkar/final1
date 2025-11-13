document.addEventListener('DOMContentLoaded', () => {

  // ===== Hamburger Menu =====
  const toggler = document.querySelector('.navbar-toggler');
  const navMenu = document.querySelector('.nav-menu ul');

  if(toggler && navMenu) {
    toggler.addEventListener('click', () => {
      navMenu.classList.toggle('show');
    });
  }


  

  // Lightbox
  const lightboxBg = document.createElement('div');
  lightboxBg.classList.add('lightbox-bg');
  document.body.appendChild(lightboxBg);

  const images = document.querySelectorAll('img');
  images.forEach(img => {
    img.addEventListener('click', () => {
      lightboxBg.innerHTML = `<img src="${img.src}" alt="">`;
      lightboxBg.style.display = 'flex';
    });
  });

  lightboxBg.addEventListener('click', () => {
    lightboxBg.style.display = 'none';
  });

});

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.style.display = navMenu.style.display === 'block' ? 'none' : 'block';
});

// Чтобы меню закрывалось при клике на ссылку
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.style.display = 'none';
    });
});

