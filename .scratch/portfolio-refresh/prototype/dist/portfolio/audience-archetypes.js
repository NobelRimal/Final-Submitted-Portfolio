(() => {
  const personas = [
    {
      id: 'chiya-pasal',
      title: 'Chiya Pasal Politicians',
      share: 22,
      accent: '#EC4899',
      desc: "24/7 Sansad commentary, 'desh bigriyo' hot takes, and endless jholay vs. bheda debates over milk tea.",
      tags: ['#DeshBigriyo', '#SansadLive', 'Jholay vs Bheda', '#Balen', '#Kathmandu'],
      hours: '7:00 AM – 10:00 AM & 8:00 PM – 11:30 PM NPT',
      topics: 'Parliamentary drama, coalition math, local mayor updates, and viral political satire.',
      overlap: '34% with Share Market Dai • 28% with Bidesh Diaspora NRNs'
    },
    {
      id: 'australia-pr',
      title: 'Australia PR Dreamers',
      share: 19,
      accent: '#3B82F6',
      desc: 'IELTS 7.5 grind, Sydney/Melbourne hustle updates, and flexing dollar conversions in Kathmandu.',
      tags: ['#IELTSGrind', '#SydneyLife', '#PRJourney', 'AUD to NPR', '#StudentVisa'],
      hours: '6:00 AM – 9:00 AM & 5:00 PM – 10:00 PM AEST',
      topics: 'PTE/IELTS scores, Uber Eats & warehouse shifts, rent crises, and Nepal nostalgia.',
      overlap: '41% with Bidesh Diaspora NRNs • 19% with Thamel & Patan Art Kids'
    },
    {
      id: 'share-market',
      title: 'Share Market Dai',
      share: 17,
      accent: '#EF4444',
      desc: "NEPSE circuit breaker alerts, 'bull run aayo' copium, and unsolicited IPO allotment advice.",
      tags: ['#NEPSE', '#BullRunAayo', '#IPOResult', 'MeroShare', '#HydroStocks'],
      hours: '11:00 AM – 3:00 PM NPT (Market Hours) & 9:00 PM – 11:00 PM',
      topics: 'NRB monetary policy, hydro & microfinance scrips, technical charts, and broker memes.',
      overlap: '34% with Chiya Pasal Politicians • 22% with Loksewa & Sarkari Grinders'
    },
    {
      id: 'art-kids',
      title: 'Thamel & Patan Art Kids',
      share: 16,
      accent: '#F472B6',
      desc: "Indie gigs, overpriced oat milk lattes, thrift-store fits, and 'Kathmandu is so aesthetic' threads.",
      tags: ['#PatanVibes', '#IndieNepal', 'Oat Milk Latte', '#ThriftKTM', '#FilmPhoto'],
      hours: '1:00 PM – 4:00 PM & 9:00 PM – 1:30 AM NPT',
      topics: 'Local indie bands, art exhibitions, Jhamsikhel/Patan cafes, and analog photography.',
      overlap: '25% with Australia PR Dreamers • 15% with Chiya Pasal Politicians'
    },
    {
      id: 'loksewa',
      title: 'Loksewa & Sarkari Grinders',
      share: 14,
      accent: '#06B6D4',
      desc: 'GK PDFs, 5 AM library check-ins, and praying for that permanent government seat.',
      tags: ['#Loksewa', '#Kharidar', '#SarkariJob', 'GK PDF', '#5AMClub'],
      hours: '5:00 AM – 8:00 AM & 7:00 PM – 10:00 PM NPT',
      topics: 'Public Service Commission notices, constitution trivia, current affairs, and study motivation.',
      overlap: '22% with Share Market Dai • 18% with Chiya Pasal Politicians'
    },
    {
      id: 'bidesh-nrn',
      title: 'Bidesh Diaspora NRNs',
      share: 12,
      accent: '#F97316',
      desc: "Giving unsolicited advice on Nepal's development from Texas while missing momo and Dashain.",
      tags: ['#NRN', '#MissingMomo', '#DashainVibes', 'Back Home', '#NepalDevelopment'],
      hours: '7:00 PM – 11:30 PM CST / EST',
      topics: 'Remittance impact, dual citizenship debates, Nepali restaurants abroad, and hometown nostalgia.',
      overlap: '41% with Australia PR Dreamers • 28% with Chiya Pasal Politicians'
    }
  ];

  const portrait = persona => 'portfolio/assets/audience-archetypes/' + persona.id + '.jpg';

  customElements.define('audience-archetypes', class extends HTMLElement {
    connectedCallback() {
      if (this.childElementCount) return;
      this.innerHTML = `
        <div class="archetype-toolbar">
          <span class="archetype-heading">Found archetypes</span>
          <div class="archetype-sort" role="group" aria-label="Sort personas">
            <button type="button" data-sort="share" aria-pressed="true">Share %</button>
            <button type="button" data-sort="name" aria-pressed="false">A–Z</button>
          </div>
        </div>
        <small class="archetype-note">Illustrative audience data</small>
        <div class="archetype-grid"></div>
        <dialog class="archetype-dialog" aria-label="Archetype details">
          <div class="archetype-dialog-header">
            <img alt="">
            <div>
              <span class="archetype-share"></span>
              <h3></h3>
            </div>
            <button type="button" class="archetype-close" aria-label="Close details" autofocus>×</button>
          </div>
          <div class="archetype-description"></div>
          <dl>
            <div><dt>Top hashtags &amp; slang</dt><dd class="archetype-tags"></dd></div>
            <div><dt>Peak active hours</dt><dd class="archetype-hours"></dd></div>
            <div><dt>Key topics &amp; accounts</dt><dd class="archetype-topics"></dd></div>
            <div><dt>Audience overlap</dt><dd class="archetype-overlap"></dd></div>
          </dl>
          <div class="archetype-dialog-nav">
            <button type="button" data-direction="-1">← Previous</button>
            <button type="button" data-direction="1">Next →</button>
          </div>
        </dialog>`;
      const grid = this.querySelector('.archetype-grid');
      const dialog = this.querySelector('dialog');
      const sortButtons = [...this.querySelectorAll('[data-sort]')];
      const cards = new Map();
      let order = [...personas];
      let current;
      let trigger;

      function updateDetails(persona) {
        current = persona;
        dialog.style.setProperty('--accent', persona.accent);
        dialog.setAttribute('aria-label', persona.title);
        dialog.querySelector('img').src = portrait(persona);
        dialog.querySelector('h3').textContent = persona.title;
        dialog.querySelector('.archetype-share').textContent = persona.share + '% audience share';
        dialog.querySelector('.archetype-description').textContent = persona.desc;
        dialog.querySelector('.archetype-hours').textContent = persona.hours;
        dialog.querySelector('.archetype-topics').textContent = persona.topics;
        dialog.querySelector('.archetype-overlap').textContent = persona.overlap;
        dialog.querySelector('.archetype-tags').replaceChildren(...persona.tags.map(tag => {
          const label = document.createElement('span');
          label.textContent = tag;
          return label;
        }));
        for (const card of cards.values()) card.classList.toggle('selected', card === cards.get(persona));
        dialog.scrollTop = 0;
      }

      for (const persona of personas) {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'archetype-card';
        card.setAttribute('aria-haspopup', 'dialog');
        card.setAttribute('aria-label', persona.title + ', ' + persona.share + '% audience share');
        card.style.setProperty('--accent', persona.accent);
        card.innerHTML = `<img src="${portrait(persona)}" alt="">
          <span class="archetype-percent">${persona.share}%</span>
          <span class="archetype-summary"><strong></strong><span></span></span>`;
        card.querySelector('strong').textContent = persona.title;
        card.querySelector('.archetype-summary span').textContent = persona.desc;
        card.addEventListener('click', () => {
          trigger = card;
          updateDetails(persona);
          dialog.showModal();
        });
        cards.set(persona, card);
      }
      grid.append(...cards.values());

      for (const button of sortButtons) {
        button.addEventListener('click', () => {
          order = button.dataset.sort === 'name'
            ? [...personas].sort((a, b) => a.title.localeCompare(b.title))
            : [...personas];
          grid.append(...order.map(persona => cards.get(persona)));
          for (const control of sortButtons) control.setAttribute('aria-pressed', String(control === button));
        });
      }

      function moveBy(direction) {
        const index = order.indexOf(current);
        updateDetails(order[(index + direction + order.length) % order.length]);
      }

      for (const button of dialog.querySelectorAll('[data-direction]')) {
        button.addEventListener('click', () => moveBy(Number(button.dataset.direction)));
      }
      dialog.querySelector('.archetype-close').addEventListener('click', () => dialog.close());
      dialog.addEventListener('click', event => {
        if (event.target === dialog) {
          const { top, right, bottom, left } = dialog.getBoundingClientRect();
          if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
            dialog.close();
          }
        }
      });
      dialog.addEventListener('close', () => trigger?.focus({ preventScroll: true }));
      dialog.addEventListener('keydown', event => {
        if (event.key === 'Escape') event.stopPropagation();
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          moveBy(event.key === 'ArrowLeft' ? -1 : 1);
        }
      });
    }
  });
})();
