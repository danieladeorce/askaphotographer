const formulario=document.getElementById("formulario");
formulario.addEventListener("submit", function(event){
    event.preventDefault();
    alert(
        "Sua dúvida/recomendação foi enviada com sucesso!"
    );
    formulario.requestFullscreen();
});

function revelarAoScroll() {
    const elementos = document.querySelectorAll(".reveal");

    elementos.forEach((elemento) => {
        const topoElemento = elemento.getBoundingClientRect().top;
        const alturaJanela = window.innerHeight;

        if (topoElemento < alturaJanela - 100) {
            elemento.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revelarAoScroll);
revelarAoScroll();