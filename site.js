// Site do BoddyUP: detalhes de interação (a página funciona sem isto).
(() => {
  // Linha embaixo do topo depois de rolar.
  const topo = document.querySelector('.topo');
  const marcarTopo = () => topo && topo.classList.toggle('rolou', window.scrollY > 8);
  window.addEventListener('scroll', marcarTopo, { passive: true });
  marcarTopo();

  // Blocos aparecem suavemente ao entrar na tela.
  const blocos = document.querySelectorAll('.passos li, .demo-cartao, .beneficios article, .dia, .quem-arte, details');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) {
            e.target.classList.add('visivel');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    blocos.forEach((b, i) => {
      b.classList.add('aparece');
      b.style.transitionDelay = `${(i % 4) * 70}ms`;
      io.observe(b);
    });
  }

  // Troca mulher/homem nas demonstrações (só aparece se as artes dela já existirem).
  const troca = document.querySelector('.troca-pessoa');
  const demos = document.querySelectorAll('.demo[data-chave]');
  if (!troca || !demos.length) return;
  const mostrar = (quem) => {
    for (const d of demos) {
      const chave = d.dataset.chave;
      d.querySelector('.demo-inicio').src = `app/arte/${quem}/${chave}-0.webp`;
      d.querySelector('.demo-fim').src = `app/arte/${quem}/${chave}-1.webp`;
    }
    for (const b of troca.querySelectorAll('button')) b.setAttribute('aria-checked', String(b.dataset.quem === quem));
  };
  troca.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-quem]');
    if (b) mostrar(b.dataset.quem);
  });
  // Confere se todas as artes da mulher usadas aqui existem.
  const testes = [...demos].map(
    (d) =>
      new Promise((ok) => {
        const img = new Image();
        img.onload = () => ok(true);
        img.onerror = () => ok(false);
        img.src = `app/arte/mulher/${d.dataset.chave}-1.webp`;
      }),
  );
  Promise.all(testes).then((r) => {
    if (r.every(Boolean)) troca.hidden = false;
  });
})();
