// This is for scroll animation for every scroll down effect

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
        } else { // Scrolling up or out of view
            if (elementPosition >= window.innerHeight || elementPosition < 0) {
                element.classList.remove("reveal");
            }
        }

        lastScrollTop = currentScrollTop <= 0 ? 0 : currentScrollTop; // For Mobile or negative scrolling
    });
});


document.addEventListener("DOMContentLoaded", function() {
    let lastScrollTop = 0;
    let elements = document.querySelectorAll(".mission h1, .history h1, .vision h1, .gallery h2, .section-title h2");

    window.addEventListener("scroll", function() {
        let currentScrollTop = window.pageYOffset || document.documentElement.scrollTop;

        elements.forEach(function(element) {
            let elementPosition = element.getBoundingClientRect().top;
            let screenPosition = window.innerHeight / 1.5; // Adjust this ratio as needed

            if (currentScrollTop > lastScrollTop) { // Scrolling down
                if (elementPosition < screenPosition) {
                    element.classList.add("reveal");
                }
            } else { // Scrolling up
                if (elementPosition >= window.innerHeight || elementPosition < 0) {
                    element.classList.remove("reveal");
                }
            }
        });

        lastScrollTop = currentScrollTop <= 0 ? 0 : currentScrollTop; // For Mobile or negative scrolling
    });
});

