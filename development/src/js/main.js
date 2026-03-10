// Redirect to index page after successful login
function redirectToIndex() {
    window.location.href = '/src/index.html';
}

// Example: Call this after login validation
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Add your login validation here
            const isLoginValid = true; // Replace with actual validation
            
            if (isLoginValid) {
                redirectToIndex();
            }
        });
    }
});

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navRight = document.querySelector('.nav-right');
    
    if (mobileMenuToggle && navRight) {
        mobileMenuToggle.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !isExpanded);
            navRight.classList.toggle('active');
        });
    }

    // Back to top button
    const backToTop = document.querySelector('.back-to-top');
    
    if (backToTop) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                backToTop.hidden = false;
            } else {
                backToTop.hidden = true;
            }
        });

        backToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Welcome banner dismiss (optional)
    const welcomeBanner = document.querySelector('.welcome-banner');
    if (welcomeBanner) {
        // Could add dismiss button functionality here
    }
});