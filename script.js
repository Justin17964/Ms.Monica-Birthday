document.addEventListener('DOMContentLoaded', function() {
    const surpriseBtn = document.getElementById('surpriseBtn');
    const surpriseModal = document.getElementById('surpriseModal');
    const closeBtn = document.querySelector('.close');
    
    // Open modal when button is clicked
    surpriseBtn.addEventListener('click', function() {
        surpriseModal.style.display = 'block';
        createConfetti();
    });
    
    // Close modal when close button is clicked
    closeBtn.addEventListener('click', function() {
        surpriseModal.style.display = 'none';
        clearConfetti();
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === surpriseModal) {
            surpriseModal.style.display = 'none';
            clearConfetti();
        }
    });
    
    // Create confetti effect
    function createConfetti() {
        const confettiContainer = document.querySelector('.confetti');
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dfe6e9'];
        
        for (let i = 0; i < 100; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti-piece';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.width = `${Math.random() * 10 + 5}px`;
            confetti.style.height = `${Math.random() * 10 + 5}px`;
            confetti.style.position = 'absolute';
            confetti.style.left = `${Math.random() * 100}%`;
            confetti.style.top = '-20px';
            confetti.style.opacity = '1';
            confetti.style.transform = 'rotate(0deg)';
            confetti.style.transition = `all ${Math.random() * 3 + 2}s ease-in-out`;
            
            confettiContainer.appendChild(confetti);
            
            // Animate confetti
            setTimeout(() => {
                confetti.style.top = '100%';
                confetti.style.left = `${parseInt(confetti.style.left) + (Math.random() * 100 - 50)}%`;
                confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
                confetti.style.opacity = '0';
            }, 10);
        }
    }
    
    // Clear confetti
    function clearConfetti() {
        const confettiContainer = document.querySelector('.confetti');
        confettiContainer.innerHTML = '';
    }
    
    // Add some animation to the wish cards
    const wishCards = document.querySelectorAll('.wish-card');
    wishCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s ease';
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 300 * (index + 1));
    });
    
    // Add hover effect to gallery images
    const galleryImages = document.querySelectorAll('.gallery-container img');
    galleryImages.forEach(img => {
        img.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        img.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
});