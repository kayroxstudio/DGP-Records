const CATALOG_RELEASES = [
  {
    title: 'Ya No Vuelvo',
    artists: 'Santi Flow & ECAPLAN10',
    primaryArtist: 'Santi Flow',
    year: '2026',
    platforms: 'Spotify • Apple Music • YouTube'
  },
  {
    title: 'Cosita Linda',
    artists: 'Santi Flow & ECAPLAN10',
    primaryArtist: 'Santi Flow',
    year: '2026',
    platforms: 'Spotify • Apple Music • YouTube'
  },
  {
    title: 'Estrellita Fugaz',
    artists: 'ECAPLAN10 & SpectroIvr',
    primaryArtist: 'ECAPLAN10',
    year: '2026',
    platforms: 'Spotify • YouTube • Git Music'
  }
];

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function showToast(message) {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.2s ease';
    setTimeout(() => toast.remove(), 220);
  }, 3000);
}

function renderCatalog(filter = 'todos') {
  const grid = document.getElementById('catalogGrid');
  const filtered = filter === 'todos'
    ? CATALOG_RELEASES
    : CATALOG_RELEASES.filter(item => item.artists.includes(filter));

  grid.innerHTML = filtered.map(rel => `
    <article class="card">
      <div class="card-top-row" style="margin-bottom:0.85rem;">
        <span class="badge badge-success">Publicado</span>
        <span class="mono" style="color:var(--text-muted);">${escapeHtml(rel.year)}</span>
      </div>
      <h3>${escapeHtml(rel.title)}</h3>
      <p class="card-desc" style="margin-bottom:0.85rem;">
        ${escapeHtml(rel.artists)}<br>
        <span style="font-size:0.8rem; color:#a5b4fc;">Sello: DGP Records (Kayrox Studio)</span>
      </p>
      <div class="mono" style="color:var(--text-muted); font-size:0.78rem;">
        ${escapeHtml(rel.platforms)}
      </div>
    </article>
  `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  renderCatalog('todos');

  // Filtros interactivos del catálogo
  const filterButtons = document.querySelectorAll('#catalogFilters .filter-btn');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderCatalog(btn.dataset.filter);
    });
  });

  // Menú móvil
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  mobileMenuBtn.addEventListener('click', () => {
    mobileDrawer.classList.toggle('hidden');
  });

  mobileDrawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileDrawer.classList.add('hidden');
    });
  });

  // Copiar correo oficial
  const btnCopyEmail = document.getElementById('btnCopyEmail');
  btnCopyEmail.addEventListener('click', async () => {
    const email = document.getElementById('officialEmailText').textContent.trim();
    try {
      await navigator.clipboard.writeText(email);
      showToast('Correo oficial copiado al portapapeles');
    } catch {
      showToast('Correo oficial: ' + email);
    }
  });
});