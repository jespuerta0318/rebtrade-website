const videoGallery = document.querySelector('.video-gallery');
    let currentIndex = 0;
    const videoCount = document.querySelectorAll('.video-wrapper').length;

    function showVideo(index) {
      videoGallery.style.transform = `translateX(-${index * 100}%)`;
    }

    function nextVideo() {
      currentIndex = (currentIndex + 1) % videoCount; // Loop back to the first video
      showVideo(currentIndex);
    }

    function prevVideo() {
      currentIndex = (currentIndex - 1 + videoCount) % videoCount; // Loop to the last video if going back
      showVideo(currentIndex);
    }