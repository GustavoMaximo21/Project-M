document.querySelectorAll('.container img').forEach(img => {
    img.addEventListener('click', () => {
        // Remove "expanded" de todas as imagens
        document.querySelectorAll('.container img').forEach(i => {
            if (i !== img) i.classList.remove('expanded');
        });

        // Alterna a classe "expanded" na imagem clicada
        img.classList.toggle('expanded');
    });
});
