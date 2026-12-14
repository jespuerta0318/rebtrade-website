document.addEventListener('DOMContentLoaded', function() {
    // Get all filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    const teamMembers = document.querySelectorAll('.team-member');
    
    // Function to show only the founders on page load
    function showDefaultMembers() {
        teamMembers.forEach(member => {
            if (member.getAttribute('data-category') === 'founders') {
                member.classList.add('active'); // Show founders
            } else {
                member.classList.remove('active'); // Hide others
            }
        });
    }

    // Initial call to show default members
    showDefaultMembers();

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Show all team members if 'all' is selected
            if (filter === 'all') {
                teamMembers.forEach(member => member.classList.add('active'));
            } else {
                // Hide all members, then show members matching the filter
                teamMembers.forEach(member => {
                    if (member.getAttribute('data-category') === filter) {
                        member.classList.add('active');
                    } else {
                        member.classList.remove('active');
                    }
                });
            }
        });
    });
});

