const STORAGE_KEY = 'dgp_records_portal_v1';

// Datos iniciales del catálogo
const DEFAULT_DATA = {
  oacStatus: 'En Proceso de Vinculación (O&O → OAC)',
  releases: [
    {
      id: 'REL-01',
      title: 'Ya No Vuelvo',
      artists: 'Santi Flow & ECAPLAN10',
      date: '2026-11-15',
      platform: 'Spotify, Apple Music, YouTube',
      status: 'Publicado',
      notes: 'Lanzamiento activo. Reparto configurado al 100% directo.'
    },
    {
      id: 'REL-02',
      title: 'Cosita Linda',
      artists: 'Santi Flow & ECAPLAN10',
      date: '2026-11-28',
      platform: 'Spotify, Apple Music, YouTube',
      status: 'Publicado',
      notes: 'Acreditado bajo DGP Records.'
    },
    {
      id: 'REL-03',
      title: 'Estrellita Fugaz',
      artists: 'ECAPLAN10 & SpectroIvr',
      date: '2026-11-30',
      platform: 'Spotify, YouTube, Git Music',
      status: 'Publicado',
      notes: 'Colaboración especial de catálogo.'
    },
    {
      id: 'REL-04',
      title: 'Nuevo Sencillo (En Moderación)',
      artists: 'Santi Flow',
      date: '2026-12-22',
      platform: 'RouteNote + YouTube',
      status: 'En Revisión',
      notes: 'En fila de revisión estándar de RouteNote.'
    }
  ]
};

const DOCS_INFO = {
  contrato: {
    title: 'Acuerdo de Colaboración Artística (Resumen)',
    content: `
      <p style="margin-bottom:0.75rem; color:var(--text-muted);"><strong>Partes:</strong> DGP Records (El Sello) y Santi Flow con autorización de su representante legal.</p>
      <ul style="padding-left:1.2rem; color:var(--text-main); font-size:0.9rem; display:grid; gap:0.5rem;">
        <li><strong>Modalidad:</strong> No Exclusiva y a título estrictamente gratuito ($0 cobros).</li>
        <li><strong>Alcance técnico:</strong> Gestión de perfiles musicales y subida de lanzamientos a YouTube cuando el artista lo designe.</li>
        <li><strong>Cero administración financiera:</strong> El sello no recibe ni retiene regalías; los ingresos van directo al artista.</li>
      </ul>
    `
  },
  split1: {
    title: 'Split Sheet — "Ya No Vuelvo"',
    content: `
      <p style="margin-bottom:0.75rem; color:var(--text-muted);">Distribución de créditos y reparto directo en distribuidora:</p>
      <ul style="padding-left:1.2rem; color:var(--text-main); font-size:0.9rem; display:grid; gap:0.5rem;">
        <li><strong>Santi Flow:</strong> Interpretación y Letra.</li>
        <li><strong>ECAPLAN10:</strong> Producción Musical, Mezcla y Máster.</li>
        <li><strong>Sello Discográfico:</strong> DGP Records (Sin retención de ingresos).</li>
      </ul>
    `
  },
  split2: {
    title: 'Split Sheet — "Cosita Linda"',
    content: `
      <p style="margin-bottom:0.75rem; color:var(--text-muted);">Distribución de créditos y reparto directo en distribuidora:</p>
      <ul style="padding-left:1.2rem; color:var(--text-main); font-size:0.9rem; display:grid; gap:0.5rem;">
        <li><strong>Santi Flow:</strong> Artista Principal / Voz.</li>
        <li><strong>ECAPLAN10:</strong> Producción Musical y Arreglos.</li>
        <li><strong>Sello Discográfico:</strong> DGP Records.</li>
      </ul>
    `
  }
};

let state = loadState();
let currentUser = null;

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : structuredClone(DEFAULT_DATA);
  } catch {
    return structuredClone(DEFAULT_DATA);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// Notificaciones Toast (Sin popups nativos)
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
  }, 3200);
}

// Cambio de vista Pública vs Portal
function switchView(view) {
  const publicView = document.getElementById('publicView');
  const portalView = document.getElementById('portalView');
  const publicNavLinks = document.getElementById('publicNavLinks');
  const btnBackHome = document.getElementById('btnBackHome');
  const btnPortalToggle = document.getElementById('btnPortalToggle');

  if (view === 'portal') {
    publicView.classList.add('hidden');
    portalView.classList.remove('hidden');
    publicNavLinks.classList.add('hidden');
    btnBackHome.classList.remove('hidden');
    btnPortalToggle.classList.add('hidden');
  } else {
    portalView.classList.add('hidden');
    publicView.classList.remove('hidden');
    publicNavLinks.classList.remove('hidden');
    btnBackHome.classList.add('hidden');
    btnPortalToggle.classList.remove('hidden');
    renderPublicReleases();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Renderizar catálogo público (solo publicados)
function renderPublicReleases() {
  const grid = document.getElementById('publicReleasesGrid');
  const published = state.releases.filter(r => r.status === 'Publicado');

  grid.innerHTML = published.map(rel => `
    <div class="card">
      <span class="badge badge-success" style="margin-bottom:0.85rem;">Publicado</span>
      <h3 style="font-size:1.15rem; font-weight:700; margin-bottom:0.25rem;">${escapeHtml(rel.title)}</h3>
      <p class="card-desc" style="margin-bottom:0.85rem;">${escapeHtml(rel.artists)} • Sello: DGP Records</p>
      <div class="mono" style="color:var(--text-muted); font-size:0.78rem;">${escapeHtml(rel.platform)}</div>
    </div>
  `).join('');
}

// Login y Roles
function loginUser(email, role, name) {
  currentUser = { email, role, name };
  document.getElementById('loginSection').classList.add('hidden');
  document.getElementById('dashboardSection').classList.remove('hidden');

  document.getElementById('dashUserName').textContent = name;
  const badge = document.getElementById('dashUserRoleBadge');
  const btnToggleOac = document.getElementById('btnToggleOac');

  if (role === 'admin') {
    badge.textContent = 'Administrador DGP Records';
    badge.className = 'badge badge-info';
    document.getElementById('dashUserMeta').textContent = `Cuenta Oficial: ${email} • Gestión Técnica y Catálogo`;
    btnToggleOac.classList.remove('hidden');
  } else {
    badge.textContent = 'Artista Oficial';
    badge.className = 'badge badge-success';
    document.getElementById('dashUserMeta').textContent = `Correo: ${email} • Modalidad: No Exclusiva (0% Comisión)`;
    btnToggleOac.classList.add('hidden');
  }

  renderDashboard();
  showToast(`Bienvenido al portal, ${name}`);
}

function renderDashboard() {
  document.getElementById('oacStatusText').textContent = state.oacStatus;
  const tbody = document.getElementById('releasesTableBody');

  tbody.innerHTML = state.releases.map(rel => {
    let badgeClass = 'badge-warning';
    if (rel.status === 'Publicado') badgeClass = 'badge-success';
    if (rel.status === 'Rechazado / Acción Requerida') badgeClass = 'badge-danger';

    const adminControls = currentUser?.role === 'admin'
      ? `<select class="form-control" style="padding:0.35rem 0.6rem; font-size:0.8rem; width:auto;" onchange="updateReleaseStatus('${rel.id}', this.value)">
          <option value="En Revisión" ${rel.status === 'En Revisión' ? 'selected' : ''}>En Revisión</option>
          <option value="Publicado" ${rel.status === 'Publicado' ? 'selected' : ''}>Publicado</option>
          <option value="Rechazado / Acción Requerida" ${rel.status === 'Rechazado / Acción Requerida' ? 'selected' : ''}>Acción Requerida</option>
        </select>`
      : `<button class="btn btn-tonal btn-sm" onclick="inspectRelease('${rel.id}')">Detalles</button>`;

    return `
      <tr>
        <td><strong>${escapeHtml(rel.title)}</strong></td>
        <td>${escapeHtml(rel.artists)}</td>
        <td class="mono">${escapeHtml(rel.date)}</td>
        <td>${escapeHtml(rel.platform)}</td>
        <td><span class="badge ${badgeClass}">${escapeHtml(rel.status)}</span></td>
        <td>${adminControls}</td>
      </tr>
    `;
  }).join('');
}

window.updateReleaseStatus = function (id, newStatus) {
  const item = state.releases.find(r => r.id === id);
  if (!item) return;
  item.status = newStatus;
  saveState();
  renderDashboard();
  showToast(`Estatus actualizado a "${newStatus}"`);
};

window.inspectRelease = function (id) {
  const item = state.releases.find(r => r.id === id);
  if (!item) return;
  openModal(item.title, `
    <p style="margin-bottom:0.6rem;"><strong>Artistas:</strong> ${escapeHtml(item.artists)}</p>
    <p style="margin-bottom:0.6rem;"><strong>Plataformas:</strong> ${escapeHtml(item.platform)}</p>
    <p style="margin-bottom:0.6rem;"><strong>Estatus actual:</strong> ${escapeHtml(item.status)}</p>
    <p style="color:var(--text-muted); font-size:0.9rem;">${escapeHtml(item.notes)}</p>
  `);
};

// Modal Helpers
function openModal(title, htmlContent) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = htmlContent;
  document.getElementById('appModal').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('appModal').classList.add('hidden');
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
  renderPublicReleases();

  document.getElementById('navBrand').addEventListener('click', (e) => {
    e.preventDefault();
    switchView('public');
  });

  document.getElementById('btnPortalToggle').addEventListener('click', () => switchView('portal'));
  document.getElementById('heroEnterPortal').addEventListener('click', () => switchView('portal'));
  document.getElementById('btnBackHome').addEventListener('click', () => switchView('public'));

  document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    if (email.includes('dgp') || email.includes('kayrox')) {
      loginUser(email, 'admin', 'Jesús Daniel (DGP Admin)');
    } else {
      loginUser(email, 'artist', 'Santi Flow');
    }
  });

  document.getElementById('quickArtistBtn').addEventListener('click', () => {
    loginUser('santiflow860@gmail.com', 'artist', 'Santi Flow');
  });

  document.getElementById('quickAdminBtn').addEventListener('click', () => {
    loginUser('contacto.dgprecords@gmail.com', 'admin', 'Jesús Daniel (DGP Admin)');
  });

  document.getElementById('btnLogout').addEventListener('click', () => {
    currentUser = null;
    document.getElementById('dashboardSection').classList.add('hidden');
    document.getElementById('loginSection').classList.remove('hidden');
    showToast('Sesión cerrada correctamente');
  });

  document.getElementById('btnToggleOac').addEventListener('click', () => {
    state.oacStatus = state.oacStatus.includes('En Proceso')
      ? 'Canal Oficial de Artista (OAC) Activo'
      : 'En Proceso de Vinculación (O&O → OAC)';
    saveState();
    renderDashboard();
    showToast('Estado del canal YouTube OAC actualizado');
  });

  document.getElementById('btnOpenNewRelease').addEventListener('click', () => {
    openModal('Solicitar Subida de Lanzamiento', `
      <form id="newReleaseForm">
        <div class="form-group">
          <label>Título de la Canción</label>
          <input type="text" id="relTitle" class="form-control" placeholder="Ej. Noche en Ecatepec" required />
        </div>
        <div class="form-group">
          <label>Artistas y Productores</label>
          <input type="text" id="relArtists" class="form-control" value="Santi Flow & ECAPLAN10" required />
        </div>
        <div class="form-group">
          <label>Fecha Deseada de Estreno</label>
          <input type="date" id="relDate" class="form-control" required />
        </div>
        <div class="form-group">
          <label>Destino de Publicación</label>
          <select id="relPlatform" class="form-control">
            <option value="RouteNote + YouTube">RouteNote + YouTube Oficial</option>
            <option value="Solo YouTube">Solo YouTube (Video / Audio Oficial)</option>
            <option value="Todas las Plataformas">Todas las Plataformas Digitales</option>
          </select>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%;">Registrar Solicitud</button>
      </form>
    `);

    document.getElementById('newReleaseForm').addEventListener('submit', (e) => {
      e.preventDefault();
      state.releases.unshift({
        id: 'REL-' + Date.now().toString().slice(-4),
        title: document.getElementById('relTitle').value.trim(),
        artists: document.getElementById('relArtists').value.trim(),
        date: document.getElementById('relDate').value,
        platform: document.getElementById('relPlatform').value,
        status: 'En Revisión',
        notes: 'Solicitud enviada desde el portal de artistas.'
      });
      saveState();
      renderDashboard();
      closeModal();
      showToast('Lanzamiento registrado en la cola de gestión');
    });
  });

  document.querySelectorAll('[data-doc]').forEach(btn => {
    btn.addEventListener('click', () => {
      const doc = DOCS_INFO[btn.dataset.doc];
      if (doc) openModal(doc.title, doc.content);
    });
  });

  document.getElementById('btnCloseModal').addEventListener('click', closeModal);
  document.getElementById('appModal').addEventListener('click', (e) => {
    if (e.target.id === 'appModal') closeModal();
  });
});
