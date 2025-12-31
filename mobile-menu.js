// Mobile Menu and Responsive JavaScript for SecureBank Pro Website
// This file handles mobile menu functionality and responsive behavior

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing mobile menu...'); // Debug log
    
    // Wait a bit for elements to be ready
    setTimeout(function() {
        initializeMobileMenu();
    }, 100);
});

function initializeMobileMenu() {
    // Mobile menu toggle functionality
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navLinks = document.getElementById('navLinks');
    
    console.log('Looking for mobile menu elements...'); // Debug log
    console.log('mobileMenuToggle:', mobileMenuToggle); // Debug log
    console.log('navLinks:', navLinks); // Debug log
    
    if (mobileMenuToggle && navLinks) {
        console.log('Mobile menu elements found successfully!'); // Debug log
        
        // Ensure mobile menu toggle is visible on mobile
        if (window.innerWidth <= 768) {
            mobileMenuToggle.style.display = 'flex';
            console.log('Mobile view detected, showing toggle button'); // Debug log
        }
        
        // Remove any existing event listeners
        mobileMenuToggle.removeEventListener('click', handleMenuToggle);
        
        // Add click event listener
        mobileMenuToggle.addEventListener('click', handleMenuToggle);
        
        console.log('Mobile menu event listener added'); // Debug log
        
    } else {
        console.error('Mobile menu elements not found!'); // Debug log
        console.log('Available elements with IDs:');
        const elementsWithIds = document.querySelectorAll('[id]');
        elementsWithIds.forEach(el => console.log('- ID:', el.id, 'Element:', el));
    }
}

function handleMenuToggle(e) {
    e.preventDefault();
    e.stopPropagation();
    
    console.log('Mobile menu toggle clicked!'); // Debug log
    
    const navLinks = document.getElementById('navLinks');
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    
    if (navLinks && mobileMenuToggle) {
        navLinks.classList.toggle('active');
        const isOpen = navLinks.classList.contains('active');
        
        console.log('Menu is now:', isOpen ? 'OPEN' : 'CLOSED'); // Debug log
        
        // Update toggle button with beautiful icons
        mobileMenuToggle.innerHTML = isOpen ? '×' : '☰';
        mobileMenuToggle.classList.toggle('is-open', isOpen);
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = isOpen ? 'hidden' : '';

        // Ensure menu itself can scroll
        if (isOpen) {
            try {
                navLinks.scrollTop = 0;
                navLinks.style.touchAction = 'pan-y';
            } catch(_) {}
        }
        
        // Add/remove backdrop
        if (isOpen) {
            addBackdrop();
        } else {
            removeBackdrop();
        }
    }
}
    
    // Create backdrop for mobile menu
    function addBackdrop() {
        let backdrop = document.getElementById('mobile-backdrop');
        if (!backdrop) {
            backdrop = document.createElement('div');
            backdrop.id = 'mobile-backdrop';
            backdrop.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.5);
                z-index: 998;
                opacity: 0;
                transition: opacity 0.3s ease;
            `;
            document.body.appendChild(backdrop);
            
            // Close menu when backdrop is clicked
            backdrop.addEventListener('click', closeMobileMenu);
        }
        
        // Fade in backdrop
        setTimeout(() => {
            backdrop.style.opacity = '1';
        }, 10);
    }
    
    function removeBackdrop() {
        const backdrop = document.getElementById('mobile-backdrop');
        if (backdrop) {
            backdrop.style.opacity = '0';
            setTimeout(() => {
                if (backdrop.parentNode) {
                    backdrop.parentNode.removeChild(backdrop);
                }
            }, 300);
        }
    }
    
    function closeMobileMenu() {
        if (navLinks && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            if (mobileMenuToggle) {
                mobileMenuToggle.innerHTML = '☰';
                mobileMenuToggle.classList.remove('is-open');
            }
            document.body.style.overflow = '';
            removeBackdrop();
        }
    }
    
    // Mobile dropdown functionality
    const dropdowns = document.querySelectorAll('.dropdown > a, .dropdown-toggle');
    dropdowns.forEach(dropdown => {
        dropdown.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                const dropdownParent = dropdown.closest('.dropdown');
                if (dropdownParent) {
                    dropdownParent.classList.toggle('active');
                }
            }
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            const nav = document.querySelector('nav');
            if (nav && !nav.contains(e.target)) {
                if (navLinks && navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    if (mobileMenuToggle) {
                        mobileMenuToggle.textContent = '☰';
                        mobileMenuToggle.classList.remove('is-open');
                    }
                    document.body.style.overflow = '';
                }
            }
        }
    });
    
    // Close mobile menu when clicking on a link
    const navLinksItems = document.querySelectorAll('.nav-links a:not(.dropdown-toggle)');
    navLinksItems.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768 && navLinks && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                if (mobileMenuToggle) {
                    mobileMenuToggle.textContent = '☰';
                    mobileMenuToggle.classList.remove('is-open');
                }
                document.body.style.overflow = '';
            }
        });
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            // Reset mobile menu state on desktop
            if (navLinks) {
                navLinks.classList.remove('active');
            }
            if (mobileMenuToggle) {
                mobileMenuToggle.textContent = '☰';
                mobileMenuToggle.classList.remove('is-open');
            }
            document.body.style.overflow = '';
            
            // Reset dropdown states
            const activeDropdowns = document.querySelectorAll('.dropdown.active');
            activeDropdowns.forEach(dropdown => {
                dropdown.classList.remove('active');
            });
        }
    });
    
    // Prevent zoom on input focus (iOS Safari fix)
    const inputs = document.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            if (window.innerWidth <= 768) {
                // Temporarily disable zoom
                const viewport = document.querySelector('meta[name="viewport"]');
                if (viewport) {
                    const originalContent = viewport.getAttribute('content');
                    viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
                    
                    // Restore original viewport after blur
                    input.addEventListener('blur', function() {
                        setTimeout(() => {
                            viewport.setAttribute('content', originalContent);
                        }, 100);
                    }, { once: true });
                }
            }
        });
    });
    
    // Smooth scroll for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // Fix for mobile Safari address bar height changes
    function setVH() {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }
    
    setVH();
    window.addEventListener('resize', setVH);
    window.addEventListener('orientationchange', function() {
        setTimeout(setVH, 100);
    });
    
    // Lazy loading for images (performance improvement)
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
    
    // Touch gesture support for mobile
    let touchStartX = 0;
    let touchStartY = 0;
    
    document.addEventListener('touchstart', function(e) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    });
    
    document.addEventListener('touchmove', function(e) {
        if (!touchStartX || !touchStartY) {
            return;
        }
        
        const touchEndX = e.touches[0].clientX;
        const touchEndY = e.touches[0].clientY;
        
        const diffX = touchStartX - touchEndX;
        const diffY = touchStartY - touchEndY;
        
        // Swipe right to close mobile menu
        if (Math.abs(diffX) > Math.abs(diffY) && diffX < -50) {
            if (navLinks && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                if (mobileMenuToggle) {
                    mobileMenuToggle.textContent = '☰';
                    mobileMenuToggle.classList.remove('is-open');
                }
                document.body.style.overflow = '';
            }
        }
        
        touchStartX = 0;
        touchStartY = 0;
    });
    
    // Performance optimization: Debounce scroll events
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        scrollTimeout = setTimeout(function() {
            // Add any scroll-based functionality here
        }, 10);
    });
    
    // Add loading class to body for CSS transitions
    document.body.classList.add('loaded');
});

// CSS custom property for viewport height (mobile Safari fix)
document.documentElement.style.setProperty('--vh', `${window.innerHeight * 0.01}px`);

// Export functions for use in other scripts
window.MobileMenu = {
    close: function() {
        const navLinks = document.getElementById('navLinks');
        const mobileMenuToggle = document.getElementById('mobileMenuToggle');
        
        if (navLinks && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            if (mobileMenuToggle) {
                mobileMenuToggle.textContent = '☰';
                mobileMenuToggle.classList.remove('is-open');
            }
            document.body.style.overflow = '';
        }
    },
    
    toggle: function() {
        const mobileMenuToggle = document.getElementById('mobileMenuToggle');
        if (mobileMenuToggle) {
            mobileMenuToggle.click();
        }
    }
};
