// Função que cria a bola de vôlei
function criarBola(x, y) {
    // Cria o elemento da bola
    const bola = document.createElement("div");
    bola.classList.add("bola");

    // Posiciona a bola na tela com base nas coordenadas de clique
    bola.style.left = `${x - 30}px`; // Subtraindo para centralizar a bola
    bola.style.top = `${y - 30}px`;  // Subtraindo para centralizar a bola

    // Adiciona a bola ao contêiner
    document.getElementById("bola-container").appendChild(bola);

    // Remove a bola após 2 segundos (para não sobrecarregar a tela com muitas bolas)
    setTimeout(() => {
        bola.remove();
    }, 2000);
}

// Adiciona o evento de clique à tela
document.body.addEventListener("click", function(event) {
    const x = event.clientX;
    const y = event.clientY;
    criarBola(x, y);
});
