
document.addEventListener('scroll', function() {
    const aboutSection = document.querySelector('.about');
    const scrollPosition = window.pageYOffset;
    aboutSection.style.backgroundPositionY = scrollPosition * 0.5 + 'px';
});

