// Criação de um rastro com "divs" que segue o mouse
document.addEventListener('mousemove', (event) => {
    // Cria a "div" do rastro
    const trail = document.createElement('div');
   
    // Estilo da "div" do rastro
    trail.style.position = 'absolute';
    trail.style.width = '10px';
    trail.style.height = '10px';
    trail.style.backgroundColor = 'blue';
    trail.style.borderRadius = '50%';
    trail.style.pointerEvents = 'none'; // Para não interferir em outros eventos do mouse
    trail.style.zIndex = '9999';
    trail.style.transform = `translate(${event.pageX - 5}px, ${event.pageY - 5}px)`; // Ajusta para o centro do cursor

    // Adiciona a "div" do rastro ao corpo da página
    document.body.appendChild(trail);

    // Remove o rastro depois de um curto período (250ms)
    setTimeout(() => {
        trail.remove();
    }, 250);
});


