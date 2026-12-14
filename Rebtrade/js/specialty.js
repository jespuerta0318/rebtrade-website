let currentIndex = 0;
let itemsToShow = 3; // Default for desktop
const galleryWrapper = document.querySelector('.gallery-wrapper');
const galleryItems = document.querySelectorAll('.gallery-item');
const totalItems = galleryItems.length;

// Function to adjust itemsToShow based on screen width
function adjustItemsToShow() {
    if (window.innerWidth <= 768) { // Mobile view
        itemsToShow = 1;
    } else if (window.innerWidth <= 1024) { // Tablet view
        itemsToShow = 2;
    } else { // Desktop view
        itemsToShow = 3;
    }
    resetGalleryPosition(); // Reset to the first image on adjustment
}

// Function to reset the gallery position to the first image
function resetGalleryPosition() {
    currentIndex = 0; // Ensure we start with the first image
    galleryWrapper.style.transform = `translateX(0%)`;
}

// Function to update the gallery position based on currentIndex
function updateGallery() {
    galleryWrapper.style.transform = `translateX(-${currentIndex * (100 / itemsToShow)}%)`;
}

// Event listeners for the buttons
document.querySelector('.gallery-next').addEventListener('click', () => {
    if (currentIndex < totalItems - itemsToShow) {
        currentIndex++;
        updateGallery();
    }
});

document.querySelector('.gallery-prev').addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex--;
        updateGallery();
    }
});

// Adjust itemsToShow and reset position on window resize
window.addEventListener('resize', adjustItemsToShow);

// Initial adjustment and position reset
adjustItemsToShow();
