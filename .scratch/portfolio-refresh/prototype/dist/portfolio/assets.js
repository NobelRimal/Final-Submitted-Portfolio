(() => {
const protest = 'portfolio/assets/';

window.PORTFOLIO_ASSETS = {
  memes: {
    title: 'Meme examples', caption: 'Three examples reproduced in the published protest analysis.',
    image: protest + '05-meme-examples.png', size: [665, 277],
    alt: 'Three protest memes use a mock news image, anime, and a photo of police.',
  },
  zine: {
    title: 'Zine cover and panels', caption: 'Printed zine distributed in Kathmandu in September 2025.',
    image: 'https://media.beehiiv.com/cdn-cgi/image/fit%3Dscale-down%2Cformat%3Dauto%2Conerror%3Dredirect%2Cquality%3D80/uploads/asset/file/3c2cce2e-e8ec-45e3-9fc9-ebe72cf866a3/image.png?t=1760716836',
    fallback: protest + '01-zine.png', size: [1144, 676],
    alt: 'Three red zine panels show a title, a warning, and instructions with pixel-art tools.',
  },
  explainer: {
    title: 'Video explainer', caption: 'Still from the pinned video explainer.',
    image: protest + '02-explainer-still.png', size: [324, 431],
    alt: 'Nobel appears above a document and a caption asking what the movement should do next.',
  },
  treadmill: {
    title: 'The engagement treadmill',
    caption: 'The protest analysis credits Etymology Nerd for the model.',
    image: protest + '04-engagement-treadmill.png', size: [777, 390],
    alt: 'A diagram connects latent desire, trends and amplification.',
  },
  'memepatra-hero': {
    title: 'MemePatra', image: 'portfolio/assets/memepatra-hero.webp', size: [1920, 1080],
    alt: 'The colorful MemePatra logo on a retro computer screen.',
  },
  graph: {
    title: 'Social graph → audience label', caption: 'Illustration of the consulting workflow using example accounts.',
    image: 'portfolio/assets/cluster-art.svg', size: [320, 184],
    alt: 'A simplified group of linked accounts points to an audience label.',
  },
  pitch: {
    title: 'The hackathon proposal', caption: 'Original pitch slide showing the proposed brief-to-meme workflow.',
    image: 'portfolio/assets/memepatra-workings.webp', size: [1920, 1080],
    alt: 'A press brief on the left points to proposed meme outputs on the right.',
  },
  chart: {
    title: 'Example observations by week', caption: 'Illustrative counts per week. Week 4 has no observations.',
    markup: `<svg class="chart" viewBox="0 0 520 252" role="img" aria-labelledby="chart-title chart-description">
      <title id="chart-title">Illustrative observations by week</title>
      <desc id="chart-description"></desc>
      <g data-chart-layer="gap">
        <rect x="250" y="25" width="80" height="172" />
        <text x="289" y="82" text-anchor="middle" class="gap-label"><tspan x="289">NO DATA</tspan><tspan x="289" dy="15">COLLECTED</tspan></text>
      </g>
      <path class="gridlines" d="M46 34H492 M46 88H492 M46 142H492"/>
      <path class="axes" d="M46 25V197H492"/>
      <g class="chart-text">
        <text x="33" y="39">6</text><text x="33" y="93">4</text><text x="33" y="147">2</text><text x="33" y="202">0</text>
        <text x="67" y="220">1</text><text x="133" y="220">2</text><text x="200" y="220">3</text>
        <text x="283" y="220">4</text><text x="353" y="220">5</text><text x="436" y="220">6</text>
        <text x="267" y="244" text-anchor="middle">Week</text>
      </g>
      <path class="series" data-chart-layer="first" pathLength="1" d="M46 170H114V116H181V89H250"/>
      <path class="series" data-chart-layer="second" pathLength="1" d="M330 116H409V62H492"/>
    </svg>`,
  },
  clipping: { caption: 'Selected work by Nobel Rimal' },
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
