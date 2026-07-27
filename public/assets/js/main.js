/* ==========================================
   Jorge Sereghetti — Main JavaScript
   ========================================== */

/* ---------- project data ---------- */
const PROJECTS = [
  { 
    id: "delivery", 
    tag: "producao", 
    tagLabel: "Produção", 
    code: "DL", 
    title: "SaaS Autônomo para Delivery",
    desc: "Sistema completo para o setor gastronômico, em produção. Agente de IA para atendimento e pedidos via WhatsApp (Zaia Endless) com persistência no Supabase via MCP, e painel de gestão (Kanban, tela da cozinha, comandas, financeiro) construído com Claude Code.",
    stack: ["Zaia Endless", "Supabase MCP", "Claude Code", "Google Stitch", "Antigravity"],
    metrics: [["Status", "Em produção"], ["Expansão", "Replicação para novos clientes"], ["Painel", "Kanban + Financeiro"]] 
  },
  { 
    id: "rag", 
    tag: "producao", 
    tagLabel: "Produção", 
    code: "RG", 
    title: "Pipeline de Monitoramento Regulatório (RAG)",
    desc: "Empresa B2B de educação financeira. Workflow n8n coleta publicações de 4 fontes regulatórias; AI Agent (Gemini) consulta base vetorial (RAG — Supabase pgvector) e classifica impacto em JSON; itens relevantes geram e-mail automático, com decisão final humana.",
    stack: ["n8n", "RAG", "Gemini", "Supabase pgvector"],
    metrics: [["Monitoramento manual", "100% eliminado"], ["Fontes", "CVM, ANBIMA, Bacen, Receita"], ["Decisão final", "Humana"]] 
  },
  { 
    id: "fisio", 
    tag: "producao", 
    tagLabel: "Produção", 
    code: "FS", 
    title: "Agente de Atendimento · Clínica de Fisioterapia",
    desc: "Em produção: agente integrado à API da clínica faz triagem, consulta disponibilidade, cadastra pacientes e responde FAQ via WhatsApp, sem intervenção manual.",
    stack: ["Zaia", "Zaia Endless", "WhatsApp API"],
    metrics: [["Agendamentos automáticos", "30%"], ["Intervenção manual", "Zero"], ["Escopo", "Triagem + Cadastro + FAQ"]] 
  },
  { 
    id: "estetica", 
    tag: "prototipo", 
    tagLabel: "Protótipo", 
    code: "ES", 
    title: "Sistema de Atendimento · Clínica de Estética",
    desc: "Protótipo validado e vendido ao cliente, em desenvolvimento. Agente via WhatsApp para atendimento, cadastro e agendamento inteligente, com persistência via Supabase MCP e sincronização com Google Calendar.",
    stack: ["Zaia Endless", "Supabase MCP", "Google Calendar MCP", "Claude Code"],
    metrics: [["Status", "Protótipo vendido"], ["Persistência", "Supabase MCP"], ["Painel", "Histórico + Agenda · Claude Code"]] 
  },
  { 
    id: "juridico", 
    tag: "producao", 
    tagLabel: "Produção", 
    code: "JR", 
    title: "Agente de Triagem · Escritório de Advocacia",
    desc: "Agente Zaia qualifica leads conforme regras de negócio: qualificados vão a atendente humano especialista; desqualificados são registrados como perdidos no CRM via Make (webhook) e Kommo.",
    stack: ["Zaia", "Make", "Kommo CRM"],
    metrics: [["Qualificação", "Regras de negócio"], ["Leads desqualificados", "Registrados no CRM"], ["Integração", "Webhook → Make → Kommo"]] 
  },
  { 
    id: "sdr", 
    tag: "producao", 
    tagLabel: "Produção", 
    code: "SD", 
    title: "Agente SDR · Agência de Marketing Digital",
    desc: "Agente autônomo de pré-venda via WhatsApp: conduz o funil de qualificação até o agendamento, com follow-up automático e lembretes de reunião. Reduziu carga da equipe comercial e aumentou o comparecimento.",
    stack: ["n8n", "Evolution API", "RD Station"],
    metrics: [["Funil", "Qualificação → Agendamento"], ["Follow-up", "Automático"], ["Impacto", "↓ carga comercial · ↑ comparecimento"]] 
  },
  { 
    id: "cnh", 
    tag: "producao", 
    tagLabel: "Produção", 
    code: "CN", 
    title: "Disparos em Massa · App Meu Instrutor CNH",
    desc: "Comunicação em escala sobre base de 46 mil instrutores: schedule aciona loop de disparos via WhatsApp, com cada mensagem personalizada dinamicamente por LLM Chain e controle de volume e cadência.",
    stack: ["n8n", "Evolution API", "LLM Chain"],
    metrics: [["Base", "46 mil instrutores"], ["Personalização", "Dinâmica via LLM Chain"], ["Controle", "Volume e cadência"]] 
  },
  { 
    id: "buscavagas", 
    tag: "interno", 
    tagLabel: "Interno", 
    code: "BV", 
    title: "BuscaVagas AI · Projeto Pessoal",
    desc: "Aplicação web (Python/Flask) que automatiza busca de vagas em Gupy e LinkedIn via scraping, aplica pré-ranqueamento semântico com embeddings (Gemini) e avalia compatibilidade vaga↔currículo via LLM com saída estruturada.",
    stack: ["Python", "Flask", "Gemini API"],
    metrics: [["Fontes", "Gupy + LinkedIn"], ["Scoring", "4 dimensões ponderadas"], ["Banco", "SQLite auto-migração"]] 
  }
];

/* ---------- render projects (directory-listing style) ---------- */
const grid = document.getElementById('projectGrid');
const FLAG_LABEL = { all: "--all", producao: "--producao", interno: "--interno", prototipo: "--prototipo" };

function renderProjects(filter = "all") {
  if (!grid) return;
  const list = PROJECTS.filter(p => filter === "all" || p.tag === filter);
  grid.innerHTML = list.map((p, i) => `
    <div class="dir-row group flex flex-col md:flex-row md:items-center gap-2 md:gap-6 px-6 py-4 cursor-pointer" data-id="${p.id}">
      <span class="font-label text-[11px] text-on-surface/35 tabular-nums md:w-8">${String(i + 1).padStart(2, '0')}</span>
      <div class="flex-1 min-w-0 flex items-center gap-3">
        <span class="code-box w-9 h-9 text-[11px] shrink-0">${p.code}</span>
        <div class="min-w-0">
          <div class="font-headline font-semibold text-[15px] leading-tight group-hover:text-primary transition-colors">${p.title}</div>
          <div class="text-[12px] text-on-surface/45 truncate mt-0.5 hidden md:block max-w-[520px]">${p.desc}</div>
        </div>
      </div>
      <div class="hidden md:flex md:w-[240px] flex-wrap gap-1.5">
        ${p.stack.slice(0, 2).map(s => `<span class="chip">${s}</span>`).join("")}
      </div>
      <span class="font-label text-[10px] uppercase tracking-[.18em] text-on-surface/55 md:w-[100px]">${p.tagLabel}</span>
      <span class="dir-arrow font-label text-primary md:w-5 text-right">→</span>
    </div>
  `).join("");

  const dirCount = document.getElementById('dirCount');
  const dirPath = document.getElementById('dirPath');
  if (dirCount) dirCount.textContent = String(list.length).padStart(2, '0') + ' ITENS';
  if (dirPath) dirPath.textContent = `jorge@builder:~/projetos$ ls ${FLAG_LABEL[filter] || '--all'}`;
  
  attachProjectClicks();
}

function attachProjectClicks() {
  if (!grid) return;
  grid.querySelectorAll('[data-id]').forEach(el => el.addEventListener('click', () => openModal(el.dataset.id)));
}

/* ---------- filter ---------- */
const filterBar = document.getElementById('filterBar');
if (filterBar) {
  filterBar.addEventListener('click', e => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    [...filterBar.children].forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.filter);
  });
}

/* ---------- modal ---------- */
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modalBody');

function openModal(id) {
  const p = PROJECTS.find(x => x.id === id);
  if (!p || !modal || !modalBody) return;
  modalBody.innerHTML = `
    <div class="flex items-center gap-3">
      <span class="code-box w-11 h-11 text-[13px]">${p.code}</span>
      <div>
        <div class="font-label text-[10px] uppercase tracking-[.2em] text-on-surface/50">${p.tagLabel}</div>
        <h3 class="font-headline font-bold text-2xl mt-0.5">${p.title}</h3>
      </div>
    </div>
    <p class="mt-6 text-on-surface/70 leading-relaxed">${p.desc}</p>

    <div class="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
      ${p.metrics.map(([k, v]) => `
        <div class="bg-surface-low rounded-xl p-4">
          <div class="metric-val text-xl sm:text-2xl">${v}</div>
          <div class="font-label text-[10px] uppercase tracking-[.18em] text-on-surface/50 mt-1">${k}</div>
        </div>`).join("")}
    </div>

    <div class="mt-8">
      <div class="font-label text-[10px] uppercase tracking-[.22em] text-primary mb-3">Stack aplicada</div>
      <div class="flex flex-wrap gap-2">${p.stack.map(s => `<span class="chip">${s}</span>`).join("")}</div>
    </div>

    <a href="#contato" onclick="closeModal()" class="mt-10 inline-flex items-center gap-2 gradient-bg text-on-primary font-label text-[11px] uppercase tracking-[.22em] font-bold px-5 py-3 rounded">
      Falar sobre este case
      <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
    </a>`;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeModal() {
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

const modalClose = document.getElementById('modalClose');
if (modalClose) modalClose.addEventListener('click', closeModal);
if (modal) {
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ---------- exp item → opens related project ---------- */
const expMap = ["delivery", "rag", "estetica", null];
document.querySelectorAll('.exp-item').forEach(el => {
  el.addEventListener('click', () => {
    const id = expMap[+el.dataset.idx];
    if (id) openModal(id);
  });
});

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ---------- kinetic word reveal (headlines) ---------- */
function splitWords(el) {
  const words = el.textContent.trim().split(/\s+/);
  el.innerHTML = words.map((w, i) => `<span style="transition-delay:${i * 45}ms">${w}</span>`).join(' ');
  el.classList.add('word-reveal');
}
document.querySelectorAll('.word-reveal-src').forEach(splitWords);

const wordIo = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      wordIo.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.word-reveal:not(.hero-word)').forEach(el => wordIo.observe(el));
requestAnimationFrame(() => {
  const h = document.querySelector('.hero-word');
  if (h) h.classList.add('in');
});

/* ---------- cursor-reactive glow ---------- */
const glow = document.getElementById('cursorGlow');
let glowX = window.innerWidth / 2, glowY = window.innerHeight / 2, glowTX = glowX, glowTY = glowY;
window.addEventListener('mousemove', e => { glowTX = e.clientX; glowTY = e.clientY; });
(function glowLoop() {
  if (glow) {
    glowX += (glowTX - glowX) * 0.12;
    glowY += (glowTY - glowY) * 0.12;
    glow.style.transform = `translate(${glowX}px, ${glowY}px) translate(-50%,-50%)`;
  }
  requestAnimationFrame(glowLoop);
})();

/* ---------- progress bars animate ---------- */
const bioObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.progress-bar').forEach(b => b.style.width = b.dataset.w + "%");
      bioObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('#perfil').forEach(el => bioObserver.observe(el));
document.querySelectorAll('.progress-bar').forEach(b => b.style.width = "0%");

/* ---------- nav active + status bar path ---------- */
const sections = ["perfil", "projetos", "experiencia", "tecnologias", "contato"];
const SECTION_PATH = { perfil: "~/perfil", projetos: "~/projetos", experiencia: "~/experiencia", tecnologias: "~/stack", contato: "~/contato" };
const navLinks = document.querySelectorAll('.nav-link');
const sbPath = document.getElementById('sbPath');

const navObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(l => l.classList.toggle('active', l.dataset.section === e.target.id));
      if (sbPath) sbPath.textContent = SECTION_PATH[e.target.id] || '~/jorge-sereghetti';
    }
  });
}, { rootMargin: "-40% 0px -50% 0px" });
sections.forEach(id => { const el = document.getElementById(id); if (el) navObs.observe(el); });

/* ---------- scroll % status bar ---------- */
const sbScroll = document.getElementById('sbScroll');
let scrollTicking = false;
window.addEventListener('scroll', () => {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0;
    if (sbScroll) sbScroll.textContent = String(pct).padStart(2, '0') + '%';
    scrollTicking = false;
  });
}, { passive: true });

/* ---------- terminal typing ---------- */
const TERMINAL_SCRIPT = [
  { t: "cmd", v: 'initialize_agent(role="SDR")' },
  { t: "out", v: "✓ agent boot · 284ms" },
  { t: "cmd", v: 'load_context(source="supabase_mcp")' },
  { t: "out", v: "✓ 14 collections mounted" },
  { t: "cmd", v: "connecting_to_knowledge_base..." },
  { t: "out", v: "✓ vector store · 12.4k chunks" },
  { t: "note", v: "# Desenho de arquitetura funcional" },
  { t: "cmd", v: "analyzing_user_intent()" },
  { t: "out", v: 'intent: "novo projeto de agentes"' },
  { t: "cmd", v: "generating_response()" },
  { t: "ok",  v: "SYSTEM · ready for deployment" }
];

const term = document.getElementById('terminal');
let termRunning = true;

function renderLine(l, cursor = false) {
  if (l.t === "cmd") return `<div><span class="text-on-surface/40">&gt;</span> <span>${l.v}</span>${cursor ? '<span class="cursor"></span>' : ''}</div>`;
  if (l.t === "out") return `<div class="text-on-surface/60 pl-3 text-[12px]">${l.v}</div>`;
  if (l.t === "note") return `<div class="text-on-surface/35 italic text-[12px] pl-3">${l.v}</div>`;
  if (l.t === "ok") return `<div class="mt-2"><span class="gradient-text font-semibold">✓ ${l.v}</span></div>`;
}

async function runTerminal() {
  if (!term) return;
  while (termRunning) {
    term.innerHTML = "";
    for (let i = 0; i < TERMINAL_SCRIPT.length; i++) {
      if (!termRunning) return;
      const line = TERMINAL_SCRIPT[i];
      if (line.t === "cmd") {
        const holder = document.createElement('div');
        holder.innerHTML = `<span class="text-on-surface/40">&gt;</span> <span class="line-text"></span><span class="cursor"></span>`;
        term.appendChild(holder);
        const txtEl = holder.querySelector('.line-text');
        for (const ch of line.v) {
          if (!termRunning) return;
          txtEl.textContent += ch;
          await wait(18 + Math.random() * 30);
        }
        holder.querySelector('.cursor')?.remove();
      } else {
        term.insertAdjacentHTML('beforeend', renderLine(line));
        await wait(280);
      }
    }
    await wait(2200);
  }
}

function wait(ms) { return new Promise(r => setTimeout(r, ms)); }

/* ==========================================
   Contact form — envia para /api/contact
   ========================================== */
const CONTACT_ENDPOINT = '/api/contact';
const FALLBACK_EMAIL = 'jorgesereghetti@gmail.com';

const scopeOpts = document.getElementById('scopeOpts');
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');
const submitLabel = document.getElementById('submitLabel');

/* --- escopo: chips multi-seleção --- */
if (scopeOpts) {
  scopeOpts.addEventListener('click', e => {
    const b = e.target.closest('[data-scope]');
    if (!b) return;
    const active = b.dataset.active !== "true";
    b.dataset.active = String(active);
    b.setAttribute('aria-pressed', String(active));
  });
}

function getSelectedScopes() {
  if (!scopeOpts) return [];
  return [...scopeOpts.querySelectorAll('[data-scope][data-active="true"]')].map(b => b.dataset.scope);
}

function clearScopes() {
  if (!scopeOpts) return;
  scopeOpts.querySelectorAll('[data-scope]').forEach(b => {
    b.dataset.active = "false";
    b.setAttribute('aria-pressed', 'false');
  });
}

/* --- feedback de status --- */
function setStatus(html, tone = 'neutral') {
  if (!formStatus) return;
  const color = tone === 'ok' ? 'text-primary' : tone === 'error' ? 'text-error' : 'text-on-surface/50';
  formStatus.innerHTML = `<span class="${color}">${html}</span>`;
  formStatus.style.opacity = '1';
}

function setLoading(loading) {
  if (submitBtn) submitBtn.disabled = loading;
  if (submitLabel) submitLabel.textContent = loading ? 'Enviando...' : 'Enviar mensagem';
}

/* --- validação client-side --- */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(payload) {
  if (payload.nome.length < 2) return 'Informe seu nome';
  if (!EMAIL_RE.test(payload.email)) return 'Email inválido';
  if (payload.mensagem.length < 10) return 'Detalhe um pouco mais a mensagem';
  return null;
}

if (contactForm) {
  contactForm.addEventListener('submit', async e => {
    e.preventDefault();

    const data = new FormData(contactForm);
    const payload = {
      nome: String(data.get('nome') || '').trim(),
      email: String(data.get('email') || '').trim(),
      whatsapp: String(data.get('whatsapp') || '').trim(),
      escopo: getSelectedScopes(),
      mensagem: String(data.get('mensagem') || '').trim(),
      site: String(data.get('site') || '') // honeypot
    };

    const invalid = validate(payload);
    if (invalid) {
      setStatus(`✕ ${invalid}`, 'error');
      return;
    }

    setLoading(true);
    setStatus('Enviando mensagem...');

    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const body = await res.json().catch(() => ({}));

      if (res.ok) {
        setStatus('✓ Mensagem recebida · resposta em &lt;24h', 'ok');
        contactForm.reset();
        clearScopes();
      } else {
        throw new Error(body.error || `Falha no envio (${res.status})`);
      }
    } catch (err) {
      console.error('[contato] falha ao enviar:', err);
      const subject = encodeURIComponent(`Contato pela landing page — ${payload.nome}`);
      const body = encodeURIComponent(
        `Nome: ${payload.nome}\nEmail: ${payload.email}\nWhatsApp: ${payload.whatsapp || '—'}\n` +
        `Escopo: ${payload.escopo.join(', ') || '—'}\n\nMensagem:\n${payload.mensagem}\n`
      );
      setStatus(
        `✕ Não consegui enviar · <a class="underline" href="mailto:${FALLBACK_EMAIL}?subject=${subject}&body=${body}">enviar por email</a>`,
        'error'
      );
    } finally {
      setLoading(false);
    }
  });
}

/* ---------- tweaks panel ---------- */
const ACCENTS = {
  emerald: ["#60eca8", "#3ecf8e"],
  amber:   ["#f5c16c", "#e09b3d"],
  violet:  ["#b79bf0", "#8b6ef0"],
  azure:   ["#7ad6ff", "#3aa0e4"],
};

const HEROES = {
  arquiteto: { l1: "Builder de", l2: "Agentes de IA", sub: "AI Agent Builder com MBA em IA para Negócios. Construo e coloco em produção agentes de IA, automações e integrações — do levantamento de requisitos a fluxos conversacionais, RAG com banco vetorial, workflows em n8n e painéis de gestão." },
  engenheiro: { l1: "Engenheiro de", l2: "Agentes Inteligentes.", sub: "Do prompt à produção: desenhamos, instrumentamos e operamos agentes de IA que entregam resultado mensurável ao negócio." },
  operador:  { l1: "Operador de", l2: "IA para Negócios.", sub: "Implanto IA onde ela rende: atendimento, vendas, back-office. Menos hype, mais ROI e processos observáveis." },
};

const state = typeof TWEAK_DEFAULTS !== 'undefined' ? { ...TWEAK_DEFAULTS } : {
  accent: "violet",
  heroVariant: "arquiteto",
  showGrid: true,
  showTerminal: true,
  density: "comfortable"
};

function applyAccent(key) {
  const [a1, a2] = ACCENTS[key] || ACCENTS.violet;
  document.body.style.setProperty('--acc-1', a1);
  document.body.style.setProperty('--acc-2', a2);
  const style = document.getElementById('accentStyle') || (() => {
    const s = document.createElement('style');
    s.id = 'accentStyle';
    document.head.appendChild(s);
    return s;
  })();
  style.textContent = `
    .text-primary, .text-primary\\/70, .text-primary\\/80, .text-primary\\/90 { color: ${a1} !important; }
    .text-primary\\/70 { color: ${a1}b3 !important; }
    .bg-primary, .bg-primary-container { background-color: ${a2} !important; }
    .border-primary\\/40 { border-color: ${a1}66 !important; }
    .accent-\\[var\\(--acc-2\\)\\] { accent-color: ${a2}; }
    .bg-primary.animate-ping, .bg-primary { background-color: ${a1} !important; }
  `;
}

function applyHero(key) {
  const h = HEROES[key] || HEROES.arquiteto;
  const heroTitle = document.getElementById('heroTitle');
  const heroSub = document.getElementById('heroSub');
  if (heroTitle) heroTitle.innerHTML = `<span class="block">${h.l1}</span><span class="block gradient-text">${h.l2}</span>`;
  if (heroSub) heroSub.textContent = h.sub;
}

function applyGrid(v) {
  const gridOverlay = document.getElementById('gridOverlay');
  if (gridOverlay) gridOverlay.style.display = v ? '' : 'none';
}

function applyTerm(v) {
  const card = document.getElementById('terminalCard');
  if (!card) return;
  if (v) {
    card.style.display = '';
    if (!termRunning) {
      termRunning = true;
      runTerminal();
    }
  } else {
    card.style.display = 'none';
    termRunning = false;
  }
}

function applyAll() {
  applyAccent(state.accent);
  applyHero(state.heroVariant);
  applyGrid(state.showGrid);
  applyTerm(state.showTerminal);
  
  const gridToggle = document.getElementById('gridToggle');
  const termToggle = document.getElementById('termToggle');
  if (gridToggle) gridToggle.checked = state.showGrid;
  if (termToggle) termToggle.checked = state.showTerminal;
  
  document.querySelectorAll('#accentOpts [data-accent]').forEach(b => {
    b.style.outline = b.dataset.accent === state.accent ? '2px solid #b79bf0' : 'none';
  });
  document.querySelectorAll('#heroOpts [data-hero]').forEach(b => {
    b.style.background = b.dataset.hero === state.heroVariant ? 'rgba(183,155,240,.14)' : '';
  });
}

function sendEdit(k, v) {
  window.parent?.postMessage({ type: '__edit_mode_set_keys', edits: { [k]: v } }, '*');
}

const accentOpts = document.getElementById('accentOpts');
if (accentOpts) {
  accentOpts.addEventListener('click', e => {
    const b = e.target.closest('[data-accent]');
    if (!b) return;
    state.accent = b.dataset.accent;
    applyAll();
    sendEdit('accent', state.accent);
  });
}

const heroOpts = document.getElementById('heroOpts');
if (heroOpts) {
  heroOpts.addEventListener('click', e => {
    const b = e.target.closest('[data-hero]');
    if (!b) return;
    state.heroVariant = b.dataset.hero;
    applyAll();
    sendEdit('heroVariant', state.heroVariant);
  });
}

const gridToggle = document.getElementById('gridToggle');
if (gridToggle) {
  gridToggle.addEventListener('change', e => {
    state.showGrid = e.target.checked;
    applyGrid(state.showGrid);
    sendEdit('showGrid', state.showGrid);
  });
}

const termToggle = document.getElementById('termToggle');
if (termToggle) {
  termToggle.addEventListener('change', e => {
    state.showTerminal = e.target.checked;
    applyTerm(state.showTerminal);
    sendEdit('showTerminal', state.showTerminal);
  });
}

/* ---------- tweak host protocol ---------- */
const tweakPanel = document.getElementById('tweaks');
window.addEventListener('message', ev => {
  const t = ev.data?.type;
  if (t === '__activate_edit_mode' && tweakPanel) tweakPanel.classList.remove('hidden-t');
  if (t === '__deactivate_edit_mode' && tweakPanel) tweakPanel.classList.add('hidden-t');
});
window.parent?.postMessage({ type: '__edit_mode_available' }, '*');

/* Initial startup */
document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
  applyAll();
  runTerminal();
});
