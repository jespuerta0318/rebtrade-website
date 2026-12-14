document.addEventListener('DOMContentLoaded', () => {
    let slideIndexes = { gallery1: 1, gallery2: 1 };
    const slideInterval = 5000; // Change slide every 3 seconds

    function showSlides(galleryId) {
        const gallery = document.getElementById(galleryId);
        if (!gallery) return;

        const slides = gallery.querySelectorAll('.slide');
        const dots = gallery.querySelectorAll('.dot');
        const currentIndex = slideIndexes[galleryId] - 1; // Convert to 0-based index

        slides.forEach((slide, index) => {
            slide.style.display = index === currentIndex ? 'block' : 'none';
        });
        
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }

    function currentSlide(n, galleryId) {
        const gallery = document.getElementById(galleryId);
        if (!gallery) return;

        const slides = gallery.querySelectorAll('.slide');

        if (n > slides.length) {
            slideIndexes[galleryId] = 1;
        } else if (n < 1) {
            slideIndexes[galleryId] = slides.length;
        } else {
            slideIndexes[galleryId] = n;
        }

        showSlides(galleryId);
    }

    function startSlideshow(galleryId) {
        setInterval(() => {
            const gallery = document.getElementById(galleryId);
            if (!gallery) return;

            const slides = gallery.querySelectorAll('.slide');
            const totalSlides = slides.length;

            slideIndexes[galleryId] = (slideIndexes[galleryId] % totalSlides) + 1;
            showSlides(galleryId);
        }, slideInterval);
    }

    // Initialize all galleries
    document.querySelectorAll('.gallery').forEach((gallery) => {
        const galleryId = gallery.id;

        // Initialize slide index
        slideIndexes[galleryId] = 1;
        showSlides(galleryId);
        startSlideshow(galleryId);

        // Add event listeners to dots
        const dots = gallery.querySelectorAll('.dot');
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => currentSlide(index + 1, galleryId));
        });
    });
});