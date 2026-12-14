// script.js

document.querySelectorAll('.read-more').forEach(button => {
    button.addEventListener('click', function() {
      const modal = document.querySelector(this.getAttribute('data-target'));
      modal.style.display = 'block';
    });
  });
  
  document.querySelectorAll('.close').forEach(span => {
    span.addEventListener('click', function() {
      this.parentElement.parentElement.style.display = 'none';
    });
  });
  
  window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
      event.target.style.display = 'none';
    }
  };

 // JavaScript for inserting current date and time (Philippine Time)
document.addEventListener("DOMContentLoaded", function() {
    // Function to get current date and time in Philippine Time (PHT)
    function getPhilippineTime() {
      const now = new Date();
  
      // Converting to UTC +8 for Philippine Time
      const options = {
        timeZone: 'Asia/Manila',
        weekday: 'long', 
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      };
  
      // Format the date and time according to Philippine Standard Time
      return now.toLocaleString('en-US', options);
    }
  
    // Function to update the time every second
    function updateTime() {
      const dateElements = document.querySelectorAll('.current-date');
      dateElements.forEach(function(element) {
        element.textContent = getPhilippineTime();
      });
    }
  
    // Initial time setup
    updateTime();
  
    // Update time every second
    setInterval(updateTime, 1000);
  });
  
  
  