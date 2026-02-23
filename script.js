document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        const targetId = e.target.getAttribute("href");
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: "smooth"
            });
        }
    });
});

function enviarWhatsapp(event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();
    const numeroWhatsApp = '558999283433';

    if (!nome || !mensagem) {
        alert("Por favor, preencha seu nome e a mensagem.");
        return;
    }

    const mensagemPronta = `Mensagem do Portfólio\n\nNome: ${nome}\nMensagem: ${mensagem}`;
    const mensagemCodificada = encodeURIComponent(mensagemPronta);

    const url = `https://wa.me/${numeroWhatsApp}?text=${mensagemCodificada}`;

    window.open(url, '_blank');

    document.getElementById('nome').value = '';
    document.getElementById('mensagem').value = '';
}

const itemsToAnimate = document.querySelectorAll(
    ".home-text, .home-img, .sobre-text, .tech-card, .card-project, .whatsapp-form"
);

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

itemsToAnimate.forEach(item => {
    item.classList.add("animate-hidden");
    observer.observe(item);
});
