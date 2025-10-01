// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Get form and modal elements
    const recommendationForm = document.getElementById('recommendationForm');
    const modal = document.getElementById('confirmationModal');
    const closeBtn = document.querySelector('.close');
    const modalOkButton = document.getElementById('modalOkButton');
    const recommendationsList = document.getElementById('recommendationsList');

    // Task 7: Handle recommendation form submission
    recommendationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('recommenderName').value.trim();
        const position = document.getElementById('recommenderPosition').value.trim();
        const text = document.getElementById('recommendationText').value.trim();
        
        // Validate form
        if (!name || !position || !text) {
            alert('Please fill in all fields');
            return;
        }
        
        // Create new recommendation card
        const newRecommendation = document.createElement('div');
        newRecommendation.className = 'recommendation-card';
        newRecommendation.innerHTML = `
            <div class="recommendation-header">
                <h4>${escapeHtml(name)}</h4>
                <span class="position">${escapeHtml(position)}</span>
            </div>
            <p>"${escapeHtml(text)}"</p>
        `;
        
        // Add animation class for smooth entry
        newRecommendation.style.opacity = '0';
        newRecommendation.style.transform = 'translateY(20px)';
        
        // Add to recommendations list
        recommendationsList.appendChild(newRecommendation);
        
        // Animate the new recommendation
        setTimeout(() => {
            newRecommendation.style.transition = 'all 0.5s ease';
            newRecommendation.style.opacity = '1';
            newRecommendation.style.transform = 'translateY(0)';
        }, 100);
        
        // Clear form
        recommendationForm.reset();
        
        // Task 9: Show confirmation modal
        showModal();
    });

    // Function to show modal
    function showModal() {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    // Function to hide modal
    function hideModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restore scrolling
    }

    // Close modal when clicking the X
    closeBtn.addEventListener('click', hideModal);

    // Close modal when clicking OK button
    modalOkButton.addEventListener('click', hideModal);

    // Close modal when clicking outside of it
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            hideModal();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            hideModal();
        }
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add scroll effect to header
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(102, 126, 234, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            header.style.backdropFilter = 'none';
        }
    });

    // Add intersection observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.skill-item, .project-card, .recommendation-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });

    // Utility function to escape HTML to prevent XSS
    function escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, function(m) { return map[m]; });
    }

    // Add typing effect to the about section
    function typeWriter(element, text, speed = 50) {
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }

    // Initialize typing effect when about section is visible
    const aboutText = document.querySelector('.about-text h3');
    const aboutObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                typeWriter(aboutText, 'Alex Johnson', 100);
                aboutObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    aboutObserver.observe(aboutText);

    // Add hover effects to project cards
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add click effect to skill items
    document.querySelectorAll('.skill-item').forEach(skill => {
        skill.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });

    // Form validation with real-time feedback
    const formInputs = document.querySelectorAll('#recommendationForm input, #recommendationForm textarea');
    
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value.trim() === '') {
                this.style.borderColor = '#e74c3c';
                this.style.boxShadow = '0 0 5px rgba(231, 76, 60, 0.3)';
            } else {
                this.style.borderColor = '#27ae60';
                this.style.boxShadow = '0 0 5px rgba(39, 174, 96, 0.3)';
            }
        });
        
        input.addEventListener('focus', function() {
            this.style.borderColor = '#667eea';
            this.style.boxShadow = '0 0 5px rgba(102, 126, 234, 0.3)';
        });
    });

    // Add loading state to submit button
    const submitButton = document.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.textContent;
    
    recommendationForm.addEventListener('submit', function() {
        submitButton.textContent = 'Adding Recommendation...';
        submitButton.disabled = true;
        
        setTimeout(() => {
            submitButton.textContent = originalButtonText;
            submitButton.disabled = false;
        }, 1500);
    });

    console.log('Portfolio website loaded successfully!');
});
