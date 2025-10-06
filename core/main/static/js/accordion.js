const accordions = document.querySelectorAll('.accordion');
const mainImage = document.getElementById('main-image');

accordions.forEach(accordion => {
    const header = accordion.querySelector('.accordion-header');
    const body = accordion.querySelector('.accordion-body, .none');

    header.addEventListener('click', () => {
        const isOpen = body.classList.contains('accordion-body');

        // Fecha todos
        accordions.forEach(item => {
            const itemBody = item.querySelector('.accordion-body, .none');
            itemBody.classList.remove('accordion-body');
            itemBody.classList.add('none');
        });

        // Se estava fechado, abre o clicado
        if (!isOpen) {
            body.classList.remove('none');
            body.classList.add('accordion-body');
            mainImage.src = accordion.dataset.image;
        } else {
            // Se já estava aberto, volta para a imagem padrão
            mainImage.src = "{% static 'assets/accordion-pic-1.jpg' %}";
        }
    });
});

// Define imagem inicial (primeiro aberto, se houver)
const initialActive = Array.from(accordions).find(item =>
    item.querySelector('.accordion-body')
);
if (initialActive) {
    mainImage.src = initialActive.dataset.image;
}
