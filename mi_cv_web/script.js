document.addEventListener('DOMContentLoaded', function() {
    
    const toggleButtons = document.querySelectorAll('.toggle-btn');
    
    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const sectionContent = this.parentElement.nextElementSibling;
            const isHidden = sectionContent.classList.contains('hidden');
            
            if (isHidden) {
                sectionContent.classList.remove('hidden');
                this.textContent = '−';
            } else {
                sectionContent.classList.add('hidden');
                this.textContent = '+';
            }
        });
    });
    
    const skillItems = document.querySelectorAll('.skill-item');
    
    skillItems.forEach(skill => {
        skill.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px) scale(1.05)';
            this.style.boxShadow = '0 8px 15px rgba(0, 0, 0, 0.2)';
        });
        
        skill.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0) scale(1)';
            this.style.boxShadow = 'none';
        });
    });
    
    const darkModeToggle = document.getElementById('darkModeToggle');
    let isDarkMode = localStorage.getItem('darkMode') === 'true';

    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        darkModeToggle.textContent = '☀️ Modo Claro';
    }
    
    darkModeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        isDarkMode = !isDarkMode;
        
        if (isDarkMode) {
            this.textContent = '☀️ Modo Claro';
        } else {
            this.textContent = '🌙 Modo Oscuro';
        }

        localStorage.setItem('darkMode', isDarkMode);
    });

    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const sectionContent = targetSection.querySelector('.section-content');
                const toggleBtn = targetSection.querySelector('.toggle-btn');
                
                if (sectionContent.classList.contains('hidden')) {
                    sectionContent.classList.remove('hidden');
                    toggleBtn.textContent = '−';
                }

                window.scrollTo({
                    top: targetSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

function cambiarTema(color) {
    document.documentElement.style.setProperty('--color-secundario', color);
    document.documentElement.style.setProperty('--color-hover', color);
}