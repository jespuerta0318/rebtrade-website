 // script.js

 let slide = 0;
 const slides = document.querySelectorAll('.slideshow img');
 const totalSlides = slides.length;
 
 function showSlides() {
     slides.forEach((slide) => {
         slide.style.opacity = '0';
         slide.classList.remove('active');
     });
 
     slideIndex++;
     if (slideIndex > totalSlides) {
         slideIndex = 1;
     }
 
     slides[slideIndex - 1].style.opacity = '1';
     slides[slideIndex - 1].classList.add('active');
 }
 
 setInterval(showSlides, 4000); // Change image every 5 seconds
 
 