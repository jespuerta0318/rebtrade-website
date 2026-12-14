// This is for one time scroll down animation effect
document.addEventListener("DOMContentLoaded", function() {
    let lastScrollTop = 0;

    window.addEventListener("scroll", function() {
        let element = document.querySelector(".who");
        let elementPosition = element.getBoundingClientRect().top;
        let screenPosition = window.innerHeight / 1.5; // Adjust this ratio as needed

        let currentScrollTop = window.pageYOffset || document.documentElement.scrollTop;

        // Check if the user is scrolling down
        if (currentScrollTop > lastScrollTop) {
            if (elementPosition < screenPosition) {
                element.classList.add("reveal");
            }
        }

        lastScrollTop = currentScrollTop <= 0 ? 0 : currentScrollTop; // For Mobile or negative scrolling
    });
});

document.addEventListener("DOMContentLoaded", function() {
    let lastScrollTop = 0;
    let elements = document.querySelectorAll(".mission h1, .history h1, .vision h1, .gallery h2, .history p, .mission p, .vision p, .section-header h2, .column h3, .column p, .column ul, .section-title h2");

    window.addEventListener("scroll", function() {
        let currentScrollTop = window.pageYOffset || document.documentElement.scrollTop;

        // Check if the user is scrolling down
        if (currentScrollTop > lastScrollTop) {
            elements.forEach(function(element) {
                let elementPosition = element.getBoundingClientRect().top;
                let screenPosition = window.innerHeight / 1.5; // Adjust this ratio as needed

                if (elementPosition < screenPosition) {
                    element.classList.add("reveal");
                }
            });
        }

        lastScrollTop = currentScrollTop <= 0 ? 0 : currentScrollTop; // For Mobile or negative scrolling
    });
});
