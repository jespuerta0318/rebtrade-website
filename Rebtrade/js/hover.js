document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav ul li a');
    
    function setActiveLink() {
        let current = '';

        // Loop through sections to determine which section is currently in view
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 60; // Adjust based on header height
            const sectionBottom = sectionTop + section.offsetHeight;

            // Check if the pageYOffset is within the section's range
            if (pageYOffset >= sectionTop && pageYOffset < sectionBottom) {
                current = section.getAttribute('id');
            }
        });

        // Update navigation links based on the current section
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href').replace('#', '');
            if (href === current) {
                link.classList.add('active');
            }
        });

        // Ensure Home link stays active when at the top of the page
        if (pageYOffset < sections[0].offsetTop + 60) {
            document.querySelector('nav ul li a[href="index.html"]').classList.add('active');
        }
    }

    // Add scroll event listener
    window.addEventListener('scroll', setActiveLink);

    // Set initial active state on page load
    setActiveLink();
});
