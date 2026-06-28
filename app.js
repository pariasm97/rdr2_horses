// ── Constants ─────────────────────────────────────────────────────────────
const TYPE_COLORS = {
  "Race":      "#3266ad",
  "War":       "#c0392b",
  "Work":      "#27ae60",
  "Draft":     "#888780",
  "Superior":  "#534AB7",
  "Riding":    "#BA7517",
  "Work/Race": "#1D9E75",
  "War/Work":  "#D85A30",
};

const STAT_COLORS = { spd:"#3266ad", acc:"#73726c", sta:"#27ae60", hp:"#c0392b" };

const PILL_CLASS = {
  "Race":      "pill-race",
  "War":       "pill-war",
  "Work":      "pill-work",
  "Draft":     "pill-draft",
  "Superior":  "pill-superior",
  "Riding":    "pill-riding",
  "Work/Race": "pill-mixed",
  "War/Work":  "pill-mixed",
};

const COMBAT_CLASS  = { High:"pill-combat-high", Medium:"pill-combat-med", Low:"pill-combat-low" };
const COMBAT_ORDER  = { High:0, Medium:1, Low:2 };
const TIER_ORDER    = { S:0, A:1, B:2, C:3, D:4, E:5 };

// ── Helpers ───────────────────────────────────────────────────────────────
const total = h => h.hp + h.sta + h.spd + h.acc;

function isBestCoat(horse) {
  const group    = ALL.filter(h => h.breed === horse.breed);
  const maxTot   = Math.max(...group.map(total));
  const firstBest = group.find(h => total(h) === maxTot);
  return horse === firstBest;
}

function statBar(label, val, key) {
  const w = Math.round(val / 10 * 100);
  return `
    <div class="stat-mini">
      <span class="stat-mini-label">${label}</span>
      <div class="stat-mini-bar-bg">
        <div class="stat-mini-bar" style="width:${w}%;background:${STAT_COLORS[key]};"></div>
      </div>
      <span class="stat-mini-val">${val}</span>
    </div>`;
}

function statBarLarge(label, val, key) {
  const w = Math.round(val / 10 * 100);
  return `
    <div class="stat-large">
      <span class="stat-large-label">${label}</span>
      <div class="stat-large-bar-bg">
        <div class="stat-large-bar" style="width:${w}%;background:${STAT_COLORS[key]};"></div>
      </div>
      <span class="stat-large-val">${val}<span class="stat-large-max">/10</span></span>
    </div>`;
}

// ── Card builder ─────────────────────────────────────────────────────────
function makeCard(h) {
  const card     = document.createElement('div');
  const best     = isBestCoat(h);
  card.className = 'hcard' + (best ? ' best-coat' : '');
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', `${h.breed} ${h.coat} — click for details`);

  const pc      = PILL_CLASS[h.type] || 'pill-race';
  const cc      = COMBAT_CLASS[h.combat];
  const costStr = h.cost === 0 ? 'Story reward' : `$${h.cost}`;
  const imgUrl  = getImgUrl(h.img);

  card.innerHTML = `
    <div class="card-img-wrap">
      <img
        class="card-img"
        src="${imgUrl}"
        alt="${h.breed} ${h.coat}"
        loading="lazy"
        onerror="this.parentElement.classList.add('img-fallback'); this.style.display='none';"
      />
      <div class="card-img-placeholder" aria-hidden="true">🐎</div>
      ${best ? '<span class="best-badge">★ Best coat</span>' : ''}
    </div>
    <div class="card-body">
      <div class="hcard-name">${h.breed}</div>
      <div class="hcard-coat">${h.coat}</div>
      <div class="pill-row">
        <span class="pill ${pc}">${h.type}</span>
        <span class="pill ${cc}">${h.combat} combat</span>
      </div>
      ${statBar('SPD', h.spd, 'spd')}
      ${statBar('HP',  h.hp,  'hp')}
      ${statBar('STA', h.sta, 'sta')}
      ${statBar('ACC', h.acc, 'acc')}
      <div class="cost-line">${costStr} · ${h.handling} handling</div>
      <div class="temperament-line">${h.temperament}</div>
      <div class="card-click-hint">Click for story info →</div>
    </div>`;

  card.addEventListener('click',   () => openModal(h));
  card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openModal(h); });

  return card;
}

// ── Modal ─────────────────────────────────────────────────────────────────
const overlay   = document.getElementById('modalOverlay');
const modalBox  = document.getElementById('modalBox');
const closeBtn  = document.getElementById('modalClose');

function openModal(h) {
  const key     = `${h.breed}|${h.coat}`;
  const det     = DETAILS[key];
  const best    = isBestCoat(h);
  const pc      = PILL_CLASS[h.type] || 'pill-race';
  const cc      = COMBAT_CLASS[h.combat];
  const costStr = h.cost === 0 ? 'Story reward' : `$${h.cost}`;

  // Hero image
  const img = document.getElementById('modalImg');
  img.src = getImgUrl(h.img);
  img.alt = `${h.breed} ${h.coat}`;
  img.onerror = () => { img.style.display = 'none'; };
  img.style.display = 'block';

  // Tier badge
  const tb = document.getElementById('modalTier');
  tb.textContent  = h.tier;
  tb.className    = `modal-tier-badge tier-${h.tier}`;

  // Title & coat
  document.getElementById('modalTitle').textContent = h.breed;
  document.getElementById('modalCoat').textContent  = h.coat + (best ? ' ★' : '');

  // Pills
  document.getElementById('modalPills').innerHTML = `
    <span class="pill ${pc}">${h.type}</span>
    <span class="pill ${cc}">${h.combat} combat</span>
    <span class="pill pill-handling">${h.handling} handling</span>
    <span class="pill pill-cost">${costStr}</span>`;

  // Stats
  document.getElementById('modalStats').innerHTML =
    statBarLarge('Speed',        h.spd, 'spd') +
    statBarLarge('Health',       h.hp,  'hp')  +
    statBarLarge('Stamina',      h.sta, 'sta') +
    statBarLarge('Acceleration', h.acc, 'acc');

  // Acquisition info
  if (det) {
    document.getElementById('modalChapter').innerHTML =
      `<span class="info-label">📅 Chapter</span><span class="info-val">${det.chapter}</span>`;

    document.getElementById('modalHow').innerHTML =
      `<span class="info-label">🗺 How to get</span><span class="info-val">${det.how}</span>`;

    if (det.wild && det.wild_location) {
      document.getElementById('modalWild').innerHTML =
        `<span class="info-label">📍 Wild location</span><span class="info-val">${det.wild_location}</span>`;
      document.getElementById('modalWild').style.display = 'flex';
    } else {
      document.getElementById('modalWild').style.display = 'none';
    }

    if (det.stables && det.stables.length) {
      const stableList = det.stables.map(s => {
        const loc = STABLE_LOCATIONS[s] || s;
        return `<li><strong>${s}</strong><br><span class="stable-loc">${loc}</span></li>`;
      }).join('');
      document.getElementById('modalStables').innerHTML =
        `<div class="info-label">🏠 Stables</div><ul class="stable-list">${stableList}</ul>`;
      document.getElementById('modalStables').style.display = 'block';
    } else {
      document.getElementById('modalStables').style.display = 'none';
    }

    document.getElementById('modalNotes').innerHTML =
      `<div class="modal-notes-box">💬 ${det.story_notes}</div>`;
  } else {
    document.getElementById('modalChapter').innerHTML = `<span class="info-label">📅 Chapter</span><span class="info-val">Available in story mode</span>`;
    document.getElementById('modalHow').innerHTML     = `<span class="info-label">🗺 How to get</span><span class="info-val">See in-game stable or encounter</span>`;
    document.getElementById('modalWild').style.display   = 'none';
    document.getElementById('modalStables').style.display = 'none';
    document.getElementById('modalNotes').innerHTML = '';
  }

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  closeBtn.focus();
}

function closeModal() {
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

closeBtn.addEventListener('click', closeModal);
overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ── Render ────────────────────────────────────────────────────────────────
function render() {
  const tf = document.getElementById('typeFilter').value;
  const bf = document.getElementById('breedFilter').value;
  const sf = document.getElementById('sortFilter').value;

  let list = [...ALL];
  if (tf !== 'all') list = list.filter(h => h.type.includes(tf));
  if (bf !== 'all') list = list.filter(h => h.breed === bf);

  if      (sf === 'spd')    list.sort((a,b) => b.spd - a.spd);
  else if (sf === 'hp')     list.sort((a,b) => b.hp  - a.hp);
  else if (sf === 'sta')    list.sort((a,b) => b.sta  - a.sta);
  else if (sf === 'acc')    list.sort((a,b) => b.acc  - a.acc);
  else if (sf === 'total')  list.sort((a,b) => total(b) - total(a));
  else if (sf === 'combat') list.sort((a,b) => COMBAT_ORDER[a.combat] - COMBAT_ORDER[b.combat]);
  else list.sort((a,b) => (TIER_ORDER[a.tier] - TIER_ORDER[b.tier]) || (total(b) - total(a)));

  document.getElementById('countLabel').textContent = `Showing ${list.length} of ${ALL.length} horses`;

  const container = document.getElementById('tierContainer');
  container.innerHTML = '';
  const flat = sf !== 'tier';

  if (flat) {
    const row = document.createElement('div');
    row.className = 'cards-flat';
    list.forEach(h => row.appendChild(makeCard(h)));
    container.appendChild(row);
  } else {
    ['S','A','B','C','D','E'].forEach(tier => {
      const group = list.filter(h => h.tier === tier);
      if (!group.length) return;

      const section = document.createElement('div');
      section.className = 'tier-section';

      const row = document.createElement('div');
      row.className = 'tier-row';

      const badge = document.createElement('div');
      badge.className = `tier-badge tier-${tier}`;
      badge.textContent = tier;

      const cards = document.createElement('div');
      cards.className = 'cards-row';
      group.forEach(h => cards.appendChild(makeCard(h)));

      row.appendChild(badge);
      row.appendChild(cards);
      section.appendChild(row);
      container.appendChild(section);
    });
  }
}

// ── Breed dropdown ────────────────────────────────────────────────────────
function populateBreeds() {
  const sel    = document.getElementById('breedFilter');
  const breeds = [...new Set(ALL.map(h => h.breed))].sort();
  breeds.forEach(b => {
    const o = document.createElement('option');
    o.value = b; o.textContent = b;
    sel.appendChild(o);
  });
}

// ── Scatter chart ─────────────────────────────────────────────────────────
function buildChart() {
  const isDark    = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const gridColor = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.07)';
  const textColor = isDark ? '#aaa' : '#555';

  const ctx = document.getElementById('scatterChart').getContext('2d');
  new Chart(ctx, {
    type: 'scatter',
    data: {
      datasets: [{
        data:            ALL.map(h => ({ x: h.spd, y: h.hp })),
        backgroundColor: ALL.map(h => TYPE_COLORS[h.type] || '#888'),
        pointRadius: 5, pointHoverRadius: 8, borderWidth: 0,
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => {
              const h = ALL[ctx.dataIndex];
              return `${h.breed} (${h.coat}) — SPD:${h.spd} HP:${h.hp} STA:${h.sta}`;
            }
          }
        }
      },
      scales: {
        x: { min:1, max:9, title:{display:true,text:'Speed',color:textColor,font:{size:12}}, ticks:{color:textColor,stepSize:1}, grid:{color:gridColor} },
        y: { min:1, max:9, title:{display:true,text:'Health',color:textColor,font:{size:12}}, ticks:{color:textColor,stepSize:1}, grid:{color:gridColor} }
      }
    },
    plugins: [{
      id: 'pointLabels',
      afterDatasetsDraw(chart) {
        const ctx2 = chart.ctx;
        const meta = chart.getDatasetMeta(0);
        ctx2.font = '9px system-ui, sans-serif';
        ctx2.textAlign = 'left';
        const drawn = {};
        meta.data.forEach((pt, i) => {
          const h = ALL[i];
          const key = `${h.spd}-${h.hp}`;
          if (!drawn[key]) {
            ctx2.fillStyle = textColor;
            ctx2.fillText(h.breed.split(' ').slice(0,2).join(' '), pt.x + 6, pt.y + 3);
            drawn[key] = true;
          }
        });
      }
    }]
  });
}

// ── Init ──────────────────────────────────────────────────────────────────
document.getElementById('typeFilter').addEventListener('change', render);
document.getElementById('breedFilter').addEventListener('change', render);
document.getElementById('sortFilter').addEventListener('change', render);

populateBreeds();
render();
buildChart();
