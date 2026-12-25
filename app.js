/* DoGymPortal Interactive Discipline Switcher & Quote Builder */
(function () {
  'use strict';

  const PORTALS = {
    judo: {
      status: 'Available Now · vWL1.1',
      statusClass: 'badge badge-live',
      title: 'Kodokan Judo Portal',
      kanji: '講道館柔道',
      desc: 'A complete, production-ready digital grading syllabus and club management portal. Built for Senior Kyu and Dan progression with instant AJAX technique sign-offs, Gokyo-no-waza video markers, Katame-waza, Nage-no-Kata, tablet kiosk attendance, fight logs, and QR-verified certificates stamped with your club\'s Hanko seal.',
      features: [
        'Interactive Kyu & Dan grading checklists with Sensei verification',
        'Gokyo 40 throws, Katame-waza library & Nage-no-Kata 5-set breakdown',
        'Tablet Kiosk mode with bcrypt-hashed Sensei PIN unlock',
        'Printable grading assessment slips with QR verification & Hanko seal',
        'Optional Dolibarr + Stripe recurring membership & club store integration'
      ],
      edges: [
        { name: '天神真楊流 (Tenjin Shin\'yō-ryū)', note: 'Direct ancestor of Kime-no-kata, Itsutsu-no-kata & Atemi-waza' },
        { name: '起倒流 (Kitō-ryū)', note: 'Primary source of Kuzushi, throwing mechanics & Koshiki-no-kata' },
        { name: 'Brazilian Jiu-Jitsu (BJJ)', note: 'Shared Kōsen Judo & Ne-waza groundwork crossover' }
      ]
    },
    kyokushin: {
      status: 'On Roadmap · Custom Pack Ready',
      statusClass: 'badge badge-roadmap',
      title: 'Kyokushin Karate Portal',
      kanji: '極真会',
      desc: 'A sovereign full-contact karate portal structured around Kyokushin\'s native progression: Kihon, Ido-geiko, Kata, and Kumite conditioning benchmarks from 10th Kyu through Dan grades.',
      features: [
        'Belt-by-belt Kihon, Ido-geiko & Kata checklists',
        'Kumite round tracking, conditioning & spirit-test logs',
        'Dojo Kun, Japanese terminology & referee call glossary',
        'Kiosk attendance, grading certificates & member credentials'
      ],
      edges: [
        { name: 'Taekwondo (TKD)', note: 'Technical crossover on roundhouse, spinning & jumping kicks' },
        { name: 'MMA', note: 'Full-contact striking, low-kick & distance management parallels' }
      ]
    },
    bjj: {
      status: 'On Roadmap · Custom Pack Ready',
      statusClass: 'badge badge-roadmap',
      title: 'Brazilian Jiu-Jitsu Portal',
      kanji: '柔術 · BJJ',
      desc: 'Designed natively around BJJ positional hierarchies—guards, passes, sweeps, submissions, and escapes—paired with IBJJF-aligned belt and stripe progression.',
      features: [
        'Positional curriculum map (Closed/Open Guard, Half, Mount, Back)',
        'Mat-time hours, stripe eligibility & sparring round logs',
        'Competition match tracker & points/submission analytics',
        'Coach sign-off, kiosk check-in & optional Dolibarr billing'
      ],
      edges: [
        { name: 'Kodokan Judo (講道館柔道)', note: 'Shared Ne-waza, Ashi-waza takedowns & Kōsen Judo lineage' },
        { name: 'MMA', note: 'No-gi grappling, cage-wall get-ups & submission defense' }
      ]
    },
    tkd: {
      status: 'On Roadmap · Custom Pack Ready',
      statusClass: 'badge badge-roadmap',
      title: 'Taekwondo Portal',
      kanji: '태권도',
      desc: 'A dedicated Taekwondo club portal built around Poomsae, Kyorugi sparring, Kibon fundamentals, and board-breaking requirements across Kup and Dan ranks.',
      features: [
        'Taegeuk & Yudanja Poomsae step-by-step checklists & video markers',
        'Kyorugi footwork, kicking combinations & sparring logs',
        'Korean terminology glossary & grading eligibility tracker',
        'Junior & senior belt certificates with QR verification'
      ],
      edges: [
        { name: 'Kyokushin Karate (極真会)', note: 'Shared striking biomechanics & dynamic kicking progressions' },
        { name: 'MMA', note: 'Range kicking, blitz entries & ring/cage footwork' }
      ]
    },
    mma: {
      status: 'On Roadmap · Custom Pack Ready',
      statusClass: 'badge badge-roadmap',
      title: 'Mixed Martial Arts Portal',
      kanji: 'MMA',
      desc: 'Built for modern MMA academies needing a unified skills matrix across striking, wrestling, clinch, and ground transitions—plus fight camp and readiness tracking.',
      features: [
        'Phase-based curriculum: Striking, Takedowns, Cage Clinch & Ground',
        'Fight camp logs, weight/conditioning notes & coach feedback',
        'Amateur/Pro bout record & medical/compliance document vault',
        'Tablet kiosk check-in & recurring gym membership integration'
      ],
      edges: [
        { name: 'BJJ & Kodokan Judo', note: 'Takedown chains, clinch throws & submission transitions' },
        { name: 'Kyokushin & Taekwondo', note: 'Kickboxing range, leg kicks &角度/angle striking' }
      ]
    },
    jujutsu: {
      status: 'On Roadmap · Archival Schema Ready',
      statusClass: 'badge badge-roadmap',
      title: 'Japanese Jujutsu Portal',
      kanji: '日本柔術',
      desc: 'A respectful two-tier portal: a standardized Gendai (Modern) Jujutsu kyū/dan syllabus paired with a curated Koryū (古流) archival lineage index documenting public mokuroku structures without exposing proprietary densho teachings.',
      features: [
        'Standardized Gendai Jujutsu belt syllabus (strikes, locks, throws, ukemi)',
        'Archival Koryū Historical Index (founders, eras, public mokuroku tiers)',
        'Strict respect boundary: no unauthorized densho instructional leaks',
        'Clean foreign-key lineage links to modern budō portals'
      ],
      edges: [
        { name: 'Kodokan Judo (講道館柔道)', note: 'Verified historical roots in 天神真楊流 & 起倒流' },
        { name: '竹内流 / 楊心流 (Takenouchi / Yōshin-ryū)', note: 'Archival koryū lineage cross-references' }
      ]
    },
    generic: {
      status: 'Available Now · MIT Starter Template',
      statusClass: 'badge badge-live',
      title: 'Generic Martial Arts Starter',
      kanji: '道 · Any Discipline',
      desc: 'Teaching Kung Fu, Muay Thai, Hapkido, Krav Maga, Boxing, or a custom hybrid art? The non-discipline-specific starter ships with clean placeholder ranks, principles, techniques, and terminology so you can customise the entire portal in minutes.',
      features: [
        'Placeholder Levels 1–5 (easy to rename to Sashes, Grades, or Ranks)',
        'Clean syllabus.php dictionary ready for your own forms & techniques',
        'Full kiosk attendance, sparring/fight logs, training journal & certificates',
        'In-app branding, custom seals, and optional Dolibarr + Stripe store'
      ],
      edges: [
        { name: 'Any Discipline', note: '100% standalone — customise for Kung Fu, Muay Thai, Hapkido, Silat, or Boxing' },
        { name: 'MIT License ($0)', note: 'Download, fork, and rebrand with zero restrictions' }
      ]
    }
  };

  // Tab switching
  const tabs = document.querySelectorAll('.tab-btn[data-discipline]');
  const dpStatus = document.getElementById('dp-status');
  const dpTitle = document.getElementById('dp-title');
  const dpDesc = document.getElementById('dp-desc');
  const dpFeatures = document.getElementById('dp-features');
  const dpEdges = document.getElementById('dp-edges');

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-discipline');
      const data = PORTALS[key];
      if (!data) return;

      tabs.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');

      dpStatus.textContent = data.status;
      dpStatus.className = data.statusClass;
      dpTitle.innerHTML = `${data.title} <span class="jp-inline">${data.kanji}</span>`;
      dpDesc.textContent = data.desc;

      dpFeatures.innerHTML = '';
      data.features.forEach((feat) => {
        const li = document.createElement('li');
        li.textContent = feat;
        dpFeatures.appendChild(li);
      });

      dpEdges.innerHTML = '';
      data.edges.forEach((edge) => {
        const div = document.createElement('div');
        div.className = 'edge-item';
        const strong = document.createElement('strong');
        strong.textContent = edge.name;
        const span = document.createElement('span');
        span.textContent = edge.note;
        div.appendChild(strong);
        div.appendChild(span);
        dpEdges.appendChild(div);
      });
    });
  });

  // Quote / Inquiry Modal
  const modal = document.getElementById('quote-modal');
  const modalClose = document.getElementById('modal-close');
  const qfTier = document.getElementById('qf-tier');
  const qfDiscipline = document.getElementById('qf-discipline');
  const qfClubType = document.getElementById('qf-club-type');
  const qfNotes = document.getElementById('qf-notes');
  const qfForm = document.getElementById('quote-form');
  const qfOutput = document.getElementById('qf-output');
  const qfCopy = document.getElementById('qf-copy');
  const qfMailto = document.getElementById('qf-mailto');

  function openModal(tierLabel) {
    qfTier.value = tierLabel || 'MIT Self-Hosted ($0)';
    qfOutput.hidden = true;
    qfCopy.hidden = true;
    if (qfMailto) qfMailto.hidden = true;
    modal.hidden = false;
    qfTier.focus();
  }

  function closeModal() {
    modal.hidden = true;
  }

  document.querySelectorAll('[data-open-quote]').forEach((el) => {
    el.addEventListener('click', () => openModal(el.getAttribute('data-open-quote')));
  });

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  qfForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const summary = [
      'DoGymPortal Inquiry',
      '-------------------',
      `Offering:   ${qfTier.value}`,
      `Discipline: ${qfDiscipline.value}`,
      `Club Type:  ${qfClubType.value}`,
      `Notes:      ${qfNotes.value.trim() || '(None provided)'}`
    ].join('\n');

    qfOutput.textContent = summary;
    qfOutput.hidden = false;
    qfCopy.hidden = false;
    qfCopy.textContent = 'Copy to Clipboard';
    if (qfMailto) {
      const subject = encodeURIComponent(`DoGymPortal Inquiry — ${qfTier.value}`);
      const body = encodeURIComponent(summary);
      qfMailto.href = `mailto:admin@xten.au?subject=${subject}&body=${body}`;
      qfMailto.hidden = false;
    }
  });

  qfCopy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(qfOutput.textContent);
      qfCopy.textContent = 'Copied!';
    } catch {
      qfCopy.textContent = 'Select & Copy Above';
    }
  });
})();
