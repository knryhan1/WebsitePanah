const faders = document.querySelectorAll('.fade');

window.addEventListener('scroll', () => {
    faders.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const trigger = window.innerHeight - 100;
        if(sectionTop < trigger){
            section.classList.add('show');
        }
    });
});