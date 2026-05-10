document.addEventListener('DOMContentLoaded', () => {
    const continueBtn = document.getElementById('continueBtn');
    if (!continueBtn) return;
    
    const elementsToReveal = document.querySelectorAll('.reveal-element');
    let currentIndex = -1;
    
    // Ocultar elementos
    elementsToReveal.forEach(el => el.classList.add('hidden'));
    
    const footer = document.querySelector('.story-footer');
    if (footer) footer.classList.add('hidden');
    
    continueBtn.addEventListener('click', (e) => {
        if (currentIndex < elementsToReveal.length - 1) {
            e.preventDefault(); 
            currentIndex++;
            const el = elementsToReveal[currentIndex];
            el.classList.remove('hidden');
            el.classList.add('fade-in');
            
            setTimeout(() => {
                el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 100);
            
            if (currentIndex === elementsToReveal.length - 1) {
                const nextUrl = continueBtn.getAttribute('data-next');
                if (nextUrl) {
                    continueBtn.textContent = continueBtn.getAttribute('data-next-text');
                } else {
                    if (footer) {
                        footer.classList.remove('hidden');
                        footer.classList.add('fade-in');
                        setTimeout(() => footer.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
                    }
                    continueBtn.style.display = 'none';
                }
            } else {
                continueBtn.textContent = "Continuar leyendo";
            }
        } else {
            const nextUrl = continueBtn.getAttribute('data-next');
            if (nextUrl) {
                window.location.href = nextUrl;
            }
        }
    });
    
    // Mostrar título automáticamente
    if (elementsToReveal.length > 0) {
        currentIndex = 0;
        elementsToReveal[0].classList.remove('hidden');
        if (elementsToReveal.length > 1 && elementsToReveal[1].tagName.toLowerCase() === 'h3') {
            currentIndex = 1;
            elementsToReveal[1].classList.remove('hidden');
        }
    }
});
