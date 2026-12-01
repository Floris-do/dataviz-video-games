// Gère l'affichage d'un diagramme en grand.

document.querySelectorAll('figure').forEach((diagramme) => {
  diagramme.addEventListener("click", () => {
    const fenetre = document.createElement('dialog');
    fenetre.className = 'diagramme-dialog';

    // Création bouton fermer
    const boutonFermer = document.createElement('button');
    boutonFermer.type = 'button';
    boutonFermer.className = 'diagramme-dialog-fermer';
    boutonFermer.textContent = '×';
    boutonFermer.setAttribute('aria-label', 'Fermer le diagramme agrandi');
    boutonFermer.addEventListener('click', () => fenetre.close());

    // Création gros diagramme
    const bigDiag = diagramme.cloneNode(true); // cloneNode(true) copie l'entièreté d'un élément HTML

    bigDiag.classList.remove('reveal');
    bigDiag.classList.add('bigDiag');
    const graph = bigDiag.querySelector('div[id^="chart-"]');
    const graphWidth = diagramme.querySelector('div[id^="chart-"]').getBoundingClientRect().width;
    const figureStyle = getComputedStyle(diagramme);
    const figureHorizontalSpacing =
      parseFloat(figureStyle.paddingLeft) +
      parseFloat(figureStyle.paddingRight) +
      parseFloat(figureStyle.borderLeftWidth) +
      parseFloat(figureStyle.borderRightWidth);
    const maxFigureWidth = Math.max(0, window.innerWidth - 80);
    bigDiag.style.width = `${Math.min(graphWidth + figureHorizontalSpacing, maxFigureWidth)}px`;
    graph.style.width = '100%';

    fenetre.append(boutonFermer, bigDiag);
    fenetre.addEventListener('click', (event) => {
      if (event.target === fenetre) {
        fenetre.close();
      }
    });
    fenetre.addEventListener('close', () => {
      document.documentElement.classList.remove('diagramme-ouvert');
      fenetre.remove();
    }, { once: true });

    document.body.append(fenetre);
    document.documentElement.classList.add('diagramme-ouvert');
    fenetre.showModal();
    requestAnimationFrame(() => {
      if (graph.data) {
        window.Plotly.Plots.resize(graph);
      }
    });
  });
});