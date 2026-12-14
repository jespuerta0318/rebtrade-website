let geohazardCurrentIndex = 0;
let geohazardItemsToShow = 3; // Default for desktop
const geohazardGalleryWrapper = document.querySelector('.geohazard .gallery-wrapper');
const geohazardGalleryItems = document.querySelectorAll('.geohazard .gallery-item');
const geohazardTotalItems = geohazardGalleryItems.length;

// Function to adjust itemsToShow based on screen width
function adjustGeohazardItemsToShow() {
    if (window.innerWidth <= 768) { // Mobile view
        geohazardItemsToShow = 1;
    } else if (window.innerWidth <= 1024) { // Tablet view
        geohazardItemsToShow = 2;
    } else { // Desktop view
        geohazardItemsToShow = 3;
    }
    resetGeohazardGalleryPosition(); // Reset to the first image on adjustment
}

// Function to reset the gallery position to the first image
function resetGeohazardGalleryPosition() {
    geohazardCurrentIndex = 0; // Ensure we start with the first image
    geohazardGalleryWrapper.style.transform = `translateX(0%)`;
}

// Function to update the gallery position based on currentIndex
function updateGeohazardGallery() {
    geohazardGalleryWrapper.style.transform = `translateX(-${geohazardCurrentIndex * (100 / geohazardItemsToShow)}%)`;
}

// Event listeners for the buttons
document.querySelector('.geohazard-gallery-next').addEventListener('click', () => {
    if (geohazardCurrentIndex < geohazardTotalItems - geohazardItemsToShow) {
        geohazardCurrentIndex++;
        updateGeohazardGallery();
    }
});

document.querySelector('.geohazard-gallery-prev').addEventListener('click', () => {
    if (geohazardCurrentIndex > 0) {
        geohazardCurrentIndex--;
        updateGeohazardGallery();
    }
});

// Adjust itemsToShow and reset position on window resize
window.addEventListener('resize', adjustGeohazardItemsToShow);

// Initial adjustment and position reset
adjustGeohazardItemsToShow();
