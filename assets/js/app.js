(function () {
  const STORAGE_KEY = "arriendalo_mvp_state_v1";
  const root = document.getElementById("app");
  const seed = window.ARRIENDALO_DATA;

  const state = loadState();
  let filters = {
    query: "",
    category: "Todas",
    commune: "Todas",
    trust: "Todas"
  };

  function loadState() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
    return JSON.parse(JSON.stringify(seed));
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function money(value) {
    return new Intl.NumberFormat("es-CL", {
      style: "currency",
      currency: "CLP",
      maximumFractionDigits: 0
    }).format(Number(value || 0));
  }

  function escapeHtml(value) {
    return String(value || "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function productById(id) {
    return state.products.find((product) => product.id === id);
  }

  function ownerById(id) {
    return state.users.find((user) => user.id === id) || state.users[0];
  }

  function route() {
    const hash = window.location.hash || "#/";
    const parts = hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    return {
      name: parts[0] || "home",
      id: parts[1] || null
    };
  }

  function setHash(path) {
    window.location.hash = path;
  }

  function routePath() {
    return window.location.hash || "#/";
  }

  function navLink(path, label) {
    const active = routePath() === path || (path !== "#/" && routePath().startsWith(path));
    return `<a href="${path}" class="${active ? "active" : ""}">${label}</a>`;
  }

  function renderLayout(content) {
    root.innerHTML = `
      <div class="app-shell">
        <header class="topbar">
          <div class="topbar-inner">
            <a class="brand" href="#/">
              <span class="brand-mark">A</span>
              <span>Arriendalo</span>
            </a>
            <nav class="nav" aria-label="Navegacion principal">
              ${navLink("#/", "Explorar")}
              ${navLink("#/publicar", "Publicar")}
              ${navLink("#/mis-solicitudes", "Mis solicitudes")}
              ${navLink("#/mis-publicaciones", "Mis publicaciones")}
              ${navLink("#/admin", "Admin")}
              ${navLink("#/blueprint", "Blueprint")}
            </nav>
          </div>
        </header>
        <main class="main">${content}</main>
      </div>
      <div id="toast" class="toast" role="status"></div>
    `;
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 2400);
  }

  function render() {
    const current = route();
    if (current.name === "producto") return renderProductDetail(current.id);
    if (current.name === "reservar") return renderReservation(current.id);
    if (current.name === "perfil") return renderProfile(current.id);
    if (current.name === "publicar") return renderPublish();
    if (current.name === "mis-solicitudes") return renderRequests();
    if (current.name === "mis-publicaciones") return renderListings();
    if (current.name === "admin") return renderAdmin();
    if (current.name === "blueprint") return renderBlueprint();
    return renderHome();
  }

  function renderHome() {
    const visible = filteredProducts();
    const content = `
      <section class="hero">
        <div>
          <div class="tag good">MVP navegable sin backend</div>
          <h1>Arrienda lo que necesitas. Gana con lo que ya tienes.</h1>
          <p>
            Marketplace de arriendo entre personas con publicaciones verificables,
            solicitud de reserva, reglas claras y coordinacion asistida.
          </p>
          <div class="hero-actions">
            <a class="btn primary" href="#/publicar">Publicar producto</a>
            <a class="btn sun" href="#/mis-solicitudes">Ver solicitudes</a>
            <a class="btn ghost" href="#/blueprint">Ver flujo MVP</a>
          </div>
          <div class="trust-grid">
            <div class="trust-tile"><strong>${state.products.length}</strong><span>productos demo</span></div>
            <div class="trust-tile"><strong>${state.requests.length}</strong><span>solicitudes</span></div>
            <div class="trust-tile"><strong>${money(totalGmv())}</strong><span>GMV potencial</span></div>
          </div>
        </div>
        <aside class="hero-panel">
          <img src="https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1200&q=80" alt="Herramientas listas para arrendar" />
          <div class="hero-panel-body">
            <div class="tag good">Categoria inicial recomendada</div>
            <h2>Herramientas y equipos livianos</h2>
            <p class="muted">
              Alta frecuencia, necesidad puntual y precio claro. Ideal para validar liquidez antes de sumar categorias complejas.
            </p>
          </div>
        </aside>
      </section>

      <section>
        <div class="section-head">
          <div>
            <h2>Marketplace</h2>
            <p>Explora productos con disponibilidad, reputacion y reglas visibles.</p>
          </div>
          <span class="tag">${visible.length} resultados</span>
        </div>
        ${renderToolbar()}
        <div class="grid">
          ${visible.map(renderProductCard).join("") || renderEmpty("No encontramos productos con esos filtros.")}
        </div>
      </section>
    `;
    renderLayout(content);
    bindHomeFilters();
  }

  function renderToolbar() {
    return `
      <div class="toolbar">
        <input id="filter-query" class="input" placeholder="Buscar taladro, parlante, proyector..." value="${escapeHtml(filters.query)}" />
        <select id="filter-category" class="select">
          ${option("Todas", filters.category)}
          ${state.categories.map((item) => option(item, filters.category)).join("")}
        </select>
        <select id="filter-commune" class="select">
          ${option("Todas", filters.commune)}
          ${state.communes.map((item) => option(item, filters.commune)).join("")}
        </select>
        <select id="filter-trust" class="select">
          ${["Todas", "Alta", "Media"].map((item) => option(item, filters.trust)).join("")}
        </select>
      </div>
    `;
  }

  function bindHomeFilters() {
    ["query", "category", "commune", "trust"].forEach((key) => {
      const input = document.getElementById(`filter-${key}`);
      if (!input) return;
      input.addEventListener("input", (event) => {
        filters[key] = event.target.value;
        renderHome();
      });
    });
  }

  function option(value, selected) {
    return `<option value="${escapeHtml(value)}" ${value === selected ? "selected" : ""}>${escapeHtml(value)}</option>`;
  }

  function filteredProducts() {
    const query = filters.query.trim().toLowerCase();
    return state.products.filter((product) => {
      const matchesQuery =
        !query ||
        product.title.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);
      const matchesCategory = filters.category === "Todas" || product.category === filters.category;
      const matchesCommune = filters.commune === "Todas" || product.commune === filters.commune;
      const matchesTrust = filters.trust === "Todas" || product.trust === filters.trust;
      return matchesQuery && matchesCategory && matchesCommune && matchesTrust;
    });
  }

  function renderProductCard(product) {
    const owner = ownerById(product.ownerId);
    const statusClass = product.status === "Activo" ? "good" : "warn";
    return `
      <a class="card product-card" href="#/producto/${product.id}">
        <img src="${product.image}" alt="${escapeHtml(product.title)}" />
        <div class="product-body">
          <div class="meta">
            <span class="tag ${statusClass}">${escapeHtml(product.status)}</span>
            <span class="tag">${escapeHtml(product.category)}</span>
            <span class="tag">${escapeHtml(product.commune)}</span>
          </div>
          <h3 class="product-title">${escapeHtml(product.title)}</h3>
          <p class="muted">${escapeHtml(product.description.slice(0, 112))}...</p>
          <div class="price-line">
            <div class="price">${money(product.priceDay)} <small>/ dia</small></div>
            <span class="tag">${owner.rating} rating</span>
          </div>
        </div>
      </a>
    `;
  }

  function renderProductDetail(id) {
    const product = productById(id);
    if (!product) return renderNotFound();
    const owner = ownerById(product.ownerId);
    const requestsForProduct = state.requests.filter((request) => request.productId === product.id);
    const content = `
      <div class="page-title">
        <a class="tag" href="#/">Volver al marketplace</a>
        <h1>${escapeHtml(product.title)}</h1>
        <p>${escapeHtml(product.commune)} / ${escapeHtml(product.category)} / ${escapeHtml(product.availability)}</p>
      </div>

      <section class="two-col">
        <div>
          <div class="detail-media">
            <img src="${product.gallery[0] || product.image}" alt="${escapeHtml(product.title)}" />
          </div>
          <div class="section-head">
            <div>
              <h2>Detalle y reglas</h2>
              <p>${escapeHtml(product.description)}</p>
            </div>
          </div>
          <div class="grid">
            ${product.rules.map((rule, index) => `
              <div class="panel">
                <div class="panel-body">
                  <span class="tag">Regla ${index + 1}</span>
                  <h3>${escapeHtml(rule)}</h3>
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <aside class="panel sticky">
          <div class="panel-body">
            <span class="tag ${product.trust === "Alta" ? "good" : "warn"}">Confianza ${escapeHtml(product.trust)}</span>
            <h2>${money(product.priceDay)} / dia</h2>
            <p class="muted">Garantia sugerida: ${money(product.deposit)}</p>
            <div class="list">
              <div class="list-item">
                <img src="${product.image}" alt="${escapeHtml(product.title)}" />
                <div>
                  <strong>${escapeHtml(owner.name)}</strong>
                  <div class="muted">${owner.verified ? "Usuario verificado" : "Verificacion pendiente"} / ${owner.completedRentals} arriendos</div>
                </div>
                <span class="tag">${owner.responseTime}</span>
              </div>
            </div>
            <div class="button-row" style="margin-top: 14px;">
              <a class="btn primary" href="#/reservar/${product.id}">Solicitar reserva</a>
              <a class="btn ghost" href="#/perfil/${owner.id}">Ver oferente</a>
            </div>
            <hr style="border:0;border-top:1px solid var(--line);margin:18px 0;">
            <h3>Actividad</h3>
            <p class="muted">${requestsForProduct.length} solicitud(es) registradas en el MVP.</p>
          </div>
        </aside>
      </section>
    `;
    renderLayout(content);
  }

  function renderReservation(id) {
    const product = productById(id);
    if (!product) return renderNotFound();
    const owner = ownerById(product.ownerId);
    const content = `
      <div class="page-title">
        <a class="tag" href="#/producto/${product.id}">Volver al producto</a>
        <h1>Solicitud de reserva</h1>
        <p>Este flujo simula la transaccion antes de integrar pagos protegidos.</p>
      </div>
      <section class="two-col">
        <form id="reservation-form" class="panel">
          <div class="panel-body">
            <div class="form-grid">
              <label>
                Nombre
                <input required name="requesterName" class="input" placeholder="Tu nombre" />
              </label>
              <label>
                Telefono
                <input required name="phone" class="input" placeholder="+569..." />
              </label>
              <label>
                Fecha inicio
                <input required name="startDate" class="input" type="date" value="${product.nextAvailable}" />
              </label>
              <label>
                Fecha termino
                <input required name="endDate" class="input" type="date" value="${product.nextAvailable}" />
              </label>
              <label class="wide">
                Mensaje para el oferente
                <textarea name="message" class="textarea" placeholder="Cuentalo para que lo necesitas y como coordinarias el retiro."></textarea>
              </label>
            </div>
            <input type="hidden" name="productId" value="${product.id}" />
            <div class="button-row" style="margin-top: 16px;">
              <button class="btn primary" type="submit">Enviar solicitud</button>
              <a class="btn ghost" href="#/producto/${product.id}">Cancelar</a>
            </div>
          </div>
        </form>
        <aside class="panel sticky">
          <div class="panel-body">
            <img src="${product.image}" alt="${escapeHtml(product.title)}" style="width:100%;height:190px;object-fit:cover;border-radius:var(--radius);" />
            <h2>${escapeHtml(product.title)}</h2>
            <p class="muted">Oferente: ${escapeHtml(owner.name)} / ${escapeHtml(product.commune)}</p>
            <div class="kpi-grid" style="grid-template-columns: 1fr 1fr;">
              <div class="kpi"><strong>${money(product.priceDay)}</strong><span>por dia</span></div>
              <div class="kpi"><strong>${money(product.deposit)}</strong><span>garantia</span></div>
            </div>
          </div>
        </aside>
      </section>
    `;
    renderLayout(content);
    document.getElementById("reservation-form").addEventListener("submit", handleReservationSubmit);
  }

  function renderProfile(id) {
    const user = ownerById(id);
    const products = state.products.filter((product) => product.ownerId === user.id);
    const completed = state.requests.filter((request) =>
      products.some((product) => product.id === request.productId)
    );
    const content = `
      <div class="page-title">
        <a class="tag" href="#/">Volver al marketplace</a>
        <h1>${escapeHtml(user.name)}</h1>
        <p>${escapeHtml(user.commune)} / ${user.verified ? "Perfil verificado" : "Verificacion pendiente"}</p>
      </div>
      <section class="two-col">
        <div>
          <div class="panel">
            <div class="panel-body">
              <span class="tag ${user.verified ? "good" : "warn"}">${user.verified ? "Identidad verificada" : "Verificacion pendiente"}</span>
              <h2>Perfil de oferente</h2>
              <p class="muted">${escapeHtml(user.bio)}</p>
              <div class="kpi-grid">
                <div class="kpi"><strong>${user.rating}</strong><span>rating</span></div>
                <div class="kpi"><strong>${user.completedRentals}</strong><span>arriendos historicos</span></div>
                <div class="kpi"><strong>${user.responseTime}</strong><span>respuesta promedio</span></div>
                <div class="kpi"><strong>${products.length}</strong><span>productos activos</span></div>
              </div>
            </div>
          </div>
          <div class="section-head">
            <div>
              <h2>Productos publicados</h2>
              <p>Bienes disponibles asociados a este oferente.</p>
            </div>
          </div>
          <div class="grid">
            ${products.map(renderProductCard).join("") || renderEmpty("Este oferente aun no tiene publicaciones.")}
          </div>
        </div>
        <aside class="panel sticky">
          <div class="panel-body">
            <h2>Senales de confianza</h2>
            <div class="list">
              <div class="list-item"><span class="brand-mark">V</span><div><strong>Verificacion</strong><div class="muted">Identidad y telefono revisados en el MVP.</div></div></div>
              <div class="list-item"><span class="brand-mark">R</span><div><strong>Reputacion</strong><div class="muted">Rating y arriendos completados visibles.</div></div></div>
              <div class="list-item"><span class="brand-mark">T</span><div><strong>Trazabilidad</strong><div class="muted">${completed.length} solicitud(es) asociadas a sus productos.</div></div></div>
            </div>
          </div>
        </aside>
      </section>
    `;
    renderLayout(content);
  }

  function handleReservationSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const product = productById(form.get("productId"));
    const startDate = String(form.get("startDate"));
    const endDate = String(form.get("endDate"));
    const days = Math.max(1, daysBetween(startDate, endDate));
    const request = {
      id: `r-${Date.now()}`,
      productId: product.id,
      requesterName: String(form.get("requesterName")),
      phone: String(form.get("phone")),
      startDate,
      endDate,
      status: "Pendiente",
      total: product.priceDay * days,
      channel: "Solicitud web",
      createdAt: new Date().toISOString().slice(0, 10)
    };
    state.requests.unshift(request);
    saveState();
    showToast("Solicitud creada. Quedo en estado pendiente.");
    setHash("#/mis-solicitudes");
  }

  function daysBetween(start, end) {
    const startMs = new Date(start).getTime();
    const endMs = new Date(end).getTime();
    if (Number.isNaN(startMs) || Number.isNaN(endMs)) return 1;
    return Math.floor((endMs - startMs) / 86400000) + 1;
  }

  function renderPublish() {
    const content = `
      <div class="page-title">
        <span class="tag good">Flujo oferente</span>
        <h1>Publicar producto</h1>
        <p>Simula el onboarding de un bien arrendable con la informacion minima para generar confianza.</p>
      </div>
      <section class="two-col">
        <form id="publish-form" class="panel">
          <div class="panel-body">
            <div class="form-grid">
              <label>
                Nombre del producto
                <input required name="title" class="input" placeholder="Ej: Esmeril angular Bosch" />
              </label>
              <label>
                Categoria
                <select required name="category" class="select">
                  ${state.categories.map((item) => option(item, "")).join("")}
                </select>
              </label>
              <label>
                Comuna
                <select required name="commune" class="select">
                  ${state.communes.map((item) => option(item, "")).join("")}
                </select>
              </label>
              <label>
                Precio por dia
                <input required name="priceDay" class="input" type="number" min="1000" placeholder="12000" />
              </label>
              <label>
                Garantia sugerida
                <input required name="deposit" class="input" type="number" min="0" placeholder="30000" />
              </label>
              <label>
                Disponibilidad
                <input required name="availability" class="input" placeholder="Disponible desde manana" />
              </label>
              <label class="wide">
                Descripcion
                <textarea required name="description" class="textarea" placeholder="Estado, accesorios incluidos, uso recomendado..."></textarea>
              </label>
              <label class="wide">
                Reglas de uso
                <textarea required name="rules" class="textarea" placeholder="Una regla por linea. Ej: Devolver limpio. Retiro con carnet."></textarea>
              </label>
            </div>
            <div class="button-row" style="margin-top: 16px;">
              <button class="btn primary" type="submit">Guardar publicacion</button>
              <button class="btn ghost" type="reset">Limpiar</button>
            </div>
          </div>
        </form>
        <aside class="panel sticky">
          <div class="panel-body">
            <h2>Criterios de confianza</h2>
            <div class="list">
              <div class="list-item"><span class="brand-mark">1</span><div><strong>Fotos claras</strong><div class="muted">El estado del producto debe verse antes de solicitar.</div></div></div>
              <div class="list-item"><span class="brand-mark">2</span><div><strong>Reglas visibles</strong><div class="muted">Reduce conflicto y expectativas ambiguas.</div></div></div>
              <div class="list-item"><span class="brand-mark">3</span><div><strong>Garantia sugerida</strong><div class="muted">Prepara la futura logica de pago protegido.</div></div></div>
            </div>
          </div>
        </aside>
      </section>
    `;
    renderLayout(content);
    document.getElementById("publish-form").addEventListener("submit", handlePublishSubmit);
  }

  function handlePublishSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const category = String(form.get("category"));
    const product = {
      id: slugify(String(form.get("title"))) + "-" + Date.now().toString().slice(-4),
      ownerId: "u1",
      title: String(form.get("title")),
      category,
      commune: String(form.get("commune")),
      priceDay: Number(form.get("priceDay")),
      deposit: Number(form.get("deposit")),
      rating: 0,
      status: "Revision",
      trust: "Media",
      image: placeholderImage(category),
      gallery: [placeholderImage(category)],
      description: String(form.get("description")),
      rules: String(form.get("rules")).split("\n").map((item) => item.trim()).filter(Boolean),
      availability: String(form.get("availability")),
      nextAvailable: new Date().toISOString().slice(0, 10)
    };
    state.products.unshift(product);
    saveState();
    showToast("Publicacion creada en estado revision.");
    setHash(`#/producto/${product.id}`);
  }

  function slugify(value) {
    return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "producto";
  }

  function placeholderImage(category) {
    const images = {
      Herramientas: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1200&q=80",
      Eventos: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1200&q=80",
      Tecnologia: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
      "Maquinaria liviana": "https://images.unsplash.com/photo-1581091215367-59ab6b29ab9a?auto=format&fit=crop&w=1200&q=80",
      Camping: "https://images.unsplash.com/photo-1504851149312-7a075b496cc7?auto=format&fit=crop&w=1200&q=80"
    };
    return images[category] || images.Herramientas;
  }

  function renderRequests() {
    const content = `
      <div class="page-title">
        <span class="tag good">Flujo demandante</span>
        <h1>Mis solicitudes</h1>
        <p>Vista para seguir reservas, estados y coordinacion.</p>
      </div>
      <section class="list">
        ${state.requests.map(renderRequestItem).join("") || renderEmpty("Aun no hay solicitudes.")}
      </section>
    `;
    renderLayout(content);
  }

  function renderRequestItem(request) {
    const product = productById(request.productId) || state.products[0];
    return `
      <article class="list-item">
        <img src="${product.image}" alt="${escapeHtml(product.title)}" />
        <div>
          <strong>${escapeHtml(product.title)}</strong>
          <div class="muted">${escapeHtml(request.startDate)} a ${escapeHtml(request.endDate)} / ${escapeHtml(request.requesterName)} / ${money(request.total)}</div>
          <div class="meta" style="margin-top:8px;">
            <span class="tag ${request.status === "Aceptada" ? "good" : "warn"}">${escapeHtml(request.status)}</span>
            <span class="tag">${escapeHtml(request.channel)}</span>
          </div>
        </div>
        <div class="button-row">
          <a class="btn ghost" href="#/producto/${product.id}">Ver producto</a>
        </div>
      </article>
    `;
  }

  function renderListings() {
    const mine = state.products.filter((product) => product.ownerId === "u1");
    const content = `
      <div class="page-title">
        <span class="tag good">Flujo oferente</span>
        <h1>Mis publicaciones</h1>
        <p>Gestion de productos, solicitudes asociadas y estado de confianza.</p>
      </div>
      <div class="button-row" style="margin-bottom: 16px;">
        <a class="btn primary" href="#/publicar">Nueva publicacion</a>
      </div>
      <section class="list">
        ${mine.map(renderListingItem).join("") || renderEmpty("No tienes publicaciones aun.")}
      </section>
    `;
    renderLayout(content);
  }

  function renderListingItem(product) {
    const related = state.requests.filter((request) => request.productId === product.id);
    return `
      <article class="list-item">
        <img src="${product.image}" alt="${escapeHtml(product.title)}" />
        <div>
          <strong>${escapeHtml(product.title)}</strong>
          <div class="muted">${escapeHtml(product.commune)} / ${money(product.priceDay)} por dia / ${related.length} solicitudes</div>
          <div class="meta" style="margin-top:8px;">
            <span class="tag ${product.status === "Activo" ? "good" : "warn"}">${escapeHtml(product.status)}</span>
            <span class="tag">Confianza ${escapeHtml(product.trust)}</span>
          </div>
        </div>
        <div class="button-row">
          <a class="btn ghost" href="#/producto/${product.id}">Abrir</a>
        </div>
      </article>
    `;
  }

  function renderAdmin() {
    const pending = state.products.filter((product) => product.status === "Revision").length;
    const active = state.products.filter((product) => product.status === "Activo").length;
    const content = `
      <div class="page-title">
        <span class="tag good">Backoffice</span>
        <h1>Panel admin</h1>
        <p>Control operativo para demostrar trazabilidad, riesgo y metricas del MVP.</p>
      </div>
      <section class="kpi-grid">
        <div class="kpi"><strong>${active}</strong><span>publicaciones activas</span></div>
        <div class="kpi"><strong>${pending}</strong><span>en revision</span></div>
        <div class="kpi"><strong>${state.requests.length}</strong><span>solicitudes</span></div>
        <div class="kpi"><strong>${money(totalGmv())}</strong><span>GMV potencial</span></div>
      </section>
      <div class="section-head">
        <div>
          <h2>Solicitudes recientes</h2>
          <p>Estados para coordinar, aprobar o escalar manualmente.</p>
        </div>
      </div>
      <section class="list">
        ${state.requests.map(renderRequestItem).join("")}
      </section>
      <div class="section-head">
        <div>
          <h2>Publicaciones</h2>
          <p>Revision de catalogo antes de publicar al mercado.</p>
        </div>
      </div>
      <section class="list">
        ${state.products.map(renderAdminProduct).join("")}
      </section>
    `;
    renderLayout(content);
    document.querySelectorAll("[data-approve]").forEach((button) => {
      button.addEventListener("click", () => {
        const product = productById(button.dataset.approve);
        product.status = "Activo";
        product.trust = "Alta";
        saveState();
        showToast("Publicacion aprobada.");
        renderAdmin();
      });
    });
  }

  function renderAdminProduct(product) {
    return `
      <article class="list-item">
        <img src="${product.image}" alt="${escapeHtml(product.title)}" />
        <div>
          <strong>${escapeHtml(product.title)}</strong>
          <div class="muted">${escapeHtml(product.category)} / ${escapeHtml(product.commune)} / ${money(product.priceDay)}</div>
          <div class="meta" style="margin-top:8px;">
            <span class="tag ${product.status === "Activo" ? "good" : "warn"}">${escapeHtml(product.status)}</span>
            <span class="tag">Confianza ${escapeHtml(product.trust)}</span>
          </div>
        </div>
        <div class="button-row">
          ${product.status === "Revision" ? `<button class="btn primary" data-approve="${product.id}">Aprobar</button>` : ""}
          <a class="btn ghost" href="#/producto/${product.id}">Ver</a>
        </div>
      </article>
    `;
  }

  function renderBlueprint() {
    const content = `
      <div class="page-title">
        <span class="tag good">Service Blueprint</span>
        <h1>Flujo MVP completo</h1>
        <p>Mapa operativo para explicar la experiencia de cliente y lo que ocurre detras.</p>
      </div>
      <section class="steps">
        ${[
          ["01", "Descubrir", "El demandante busca por categoria, comuna y confianza."],
          ["02", "Evaluar", "Revisa fotos, precio, reglas, garantia y reputacion."],
          ["03", "Solicitar", "Envia fechas, datos y contexto de uso."],
          ["04", "Coordinar", "Oferente y admin validan disponibilidad y condiciones."],
          ["05", "Cerrar ciclo", "Entrega, devolucion, reputacion y aprendizaje del sistema."]
        ].map(([num, title, text]) => `
          <div class="step">
            <small>${num}</small>
            <h3>${title}</h3>
            <p class="muted">${text}</p>
          </div>
        `).join("")}
      </section>
      <div class="section-head">
        <div>
          <h2>Capas del servicio</h2>
          <p>Inspirado en el material de Service Blueprint y Testing Business Ideas del grafo.</p>
        </div>
      </div>
      <section class="grid">
        <div class="panel"><div class="panel-body"><h3>Frontstage</h3><p class="muted">Marketplace, detalle, solicitud, paneles y estados visibles.</p></div></div>
        <div class="panel"><div class="panel-body"><h3>Backstage</h3><p class="muted">Revision de publicaciones, reglas, riesgo, soporte y trazabilidad.</p></div></div>
        <div class="panel"><div class="panel-body"><h3>Metricas</h3><p class="muted">Publicaciones activas, solicitudes, conversion, oferentes activos y GMV potencial.</p></div></div>
      </section>
    `;
    renderLayout(content);
  }

  function totalGmv() {
    return state.requests.reduce((sum, request) => sum + Number(request.total || 0), 0);
  }

  function renderEmpty(message) {
    return `<div class="empty">${escapeHtml(message)}</div>`;
  }

  function renderNotFound() {
    renderLayout(`
      <div class="empty">
        <div>
          <h1>No encontramos esta ruta</h1>
          <p>Vuelve al marketplace para continuar la demo.</p>
          <a class="btn primary" href="#/">Ir al inicio</a>
        </div>
      </div>
    `);
  }

  window.addEventListener("hashchange", render);
  render();
})();
