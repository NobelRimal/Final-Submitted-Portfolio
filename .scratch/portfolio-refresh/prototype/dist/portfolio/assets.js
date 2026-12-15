(() => {
const protest = 'portfolio/assets/';

window.PORTFOLIO_ASSETS = {
  zine: {
    image: protest + 'protest-zine.webp',
    alt: 'Memes Are the Only Option, the printed protest zine with pixel-art tools.',
  },
  'memepatra-hero': {
    title: 'MemePatra', image: 'portfolio/assets/memepatra-hero.webp', size: [1920, 1080],
    alt: 'The colorful MemePatra logo on a retro computer screen.',
  },
  'interface-study': {
    title: 'Nepstalgia · Interface study', caption: 'Portfolio diagram of the project themes and Story format.',
    size: [640, 416],
    markup: `<figure class="interface-study" aria-label="Illustrated Nepstalgia interface study">
      <figcaption>INTERFACE STUDY</figcaption>
      <section class="study-window study-directory">
        <h3>Site directory</h3>
        <ul><li>Community pages</li><li>Links</li><li>Personal sites</li></ul>
      </section>
      <section class="study-window study-guestbook">
        <h3>Guestbook</h3>
        <div class="study-avatar" aria-hidden="true">●</div>
        <div class="study-entries" aria-hidden="true"><i></i><i></i><i></i></div>
      </section>
      <section class="study-window study-centre">
        <h3>Data centre · Story format</h3>
        <div class="study-frames" aria-hidden="true">
          <div><i></i><b>01</b></div><div><i></i><b>02</b></div><div><i></i><b>03</b></div>
        </div>
      </section>
      <section class="study-window study-signal">
        <h3>Fictional transmission</h3>
        <div><span aria-hidden="true"></span> Signal interrupted</div>
      </section>
    </figure>`,
  },
};

})();
