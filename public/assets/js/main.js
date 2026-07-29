/* ---------- starfield ---------- */
(function(){
  const c=document.getElementById('stars'),x=c.getContext('2d');
  let w,h,stars=[];
  function init(){
    w=c.width=innerWidth;h=c.height=innerHeight;
    const n=Math.round(w*h/9000);
    stars=Array.from({length:n},()=>({x:Math.random()*w,y:Math.random()*h,s:Math.random()<.82?2:3,v:.15+Math.random()*.5,a:.35+Math.random()*.65}));
  }
  init();addEventListener('resize',init);
  (function loop(){
    x.clearRect(0,0,w,h);
    for(const st of stars){
      st.y+=st.v;if(st.y>h){st.y=-4;st.x=Math.random()*w}
      x.fillStyle=`rgba(255,255,255,${st.a})`;
      x.fillRect(Math.round(st.x),Math.round(st.y),st.s,st.s);
    }
    requestAnimationFrame(loop);
  })();
})();

/* ---------- data ---------- */
const PROJECTS=[
 {id:"delivery",tag:"producao",tagLabel:"PRODUÇÃO",st:"st-ok",code:"DL",title:"SaaS Autônomo para Delivery",
  desc:"Sistema completo para o setor gastronômico, em produção. Agente de IA para atendimento e pedidos via WhatsApp (Zaia Endless) com persistência no Supabase via MCP, e painel de gestão (Kanban, tela da cozinha, comandas, financeiro) construído com Claude Code.",
  stack:["Zaia Endless","Supabase MCP","Claude Code","Google Stitch","Antigravity"],
  metrics:[["STATUS","Em produção"],["EXPANSÃO","Novos clientes"],["PAINEL","Kanban + Financeiro"]]},
 {id:"rag",tag:"producao",tagLabel:"PRODUÇÃO",st:"st-ok",code:"RG",title:"Pipeline de Monitoramento Regulatório (RAG)",
  desc:"Empresa B2B de educação financeira. Workflow n8n coleta publicações de 4 fontes regulatórias; AI Agent (Gemini) consulta base vetorial (RAG — Supabase pgvector) e classifica impacto em JSON; itens relevantes geram e-mail automático, com decisão final humana.",
  stack:["n8n","RAG","Gemini","Supabase pgvector"],
  metrics:[["MANUAL","100% eliminado"],["FONTES","CVM, ANBIMA, Bacen"],["DECISÃO","Humana"]]},
 {id:"fisio",tag:"producao",tagLabel:"PRODUÇÃO",st:"st-ok",code:"FS",title:"Agente de Atendimento · Clínica de Fisioterapia",
  desc:"Em produção: agente integrado à API da clínica faz triagem, consulta disponibilidade, cadastra pacientes e responde FAQ via WhatsApp, sem intervenção manual.",
  stack:["Zaia","Zaia Endless","WhatsApp API"],
  metrics:[["AUTOMÁTICOS","30%"],["MANUAL","Zero"],["ESCOPO","Triagem + FAQ"]]},
 {id:"estetica",tag:"prototipo",tagLabel:"PROTÓTIPO",st:"st-wip",code:"ES",title:"Sistema de Atendimento · Clínica de Estética",
  desc:"Protótipo validado e vendido ao cliente, em desenvolvimento. Agente via WhatsApp para atendimento, cadastro e agendamento inteligente, com persistência via Supabase MCP e sincronização com Google Calendar.",
  stack:["Zaia Endless","Supabase MCP","Google Calendar MCP","Claude Code"],
  metrics:[["STATUS","Vendido"],["PERSIST.","Supabase MCP"],["PAINEL","Claude Code"]]},
 {id:"juridico",tag:"producao",tagLabel:"PRODUÇÃO",st:"st-ok",code:"JR",title:"Agente de Triagem · Escritório de Advocacia",
  desc:"Agente Zaia qualifica leads conforme regras de negócio: qualificados vão a atendente humano especialista; desqualificados são registrados como perdidos no CRM via Make (webhook) e Kommo.",
  stack:["Zaia","Make","Kommo CRM"],
  metrics:[["QUALIFIC.","Regras de negócio"],["DESQUALIF.","No CRM"],["INTEGRAÇÃO","Make → Kommo"]]},
 {id:"sdr",tag:"producao",tagLabel:"PRODUÇÃO",st:"st-ok",code:"SD",title:"Agente SDR · Agência de Marketing Digital",
  desc:"Agente autônomo de pré-venda via WhatsApp: conduz o funil de qualificação até o agendamento, com follow-up automático e lembretes de reunião. Reduziu carga da equipe comercial e aumentou o comparecimento.",
  stack:["n8n","Evolution API","RD Station"],
  metrics:[["FUNIL","Qualif. → Agend."],["FOLLOW-UP","Automático"],["IMPACTO","↑ comparecimento"]]},
 {id:"cnh",tag:"producao",tagLabel:"PRODUÇÃO",st:"st-ok",code:"CN",title:"Disparos em Massa · App Meu Instrutor CNH",
  desc:"Comunicação em escala sobre base de 46 mil instrutores: schedule aciona loop de disparos via WhatsApp, com cada mensagem personalizada dinamicamente por LLM Chain e controle de volume e cadência.",
  stack:["n8n","Evolution API","LLM Chain"],
  metrics:[["BASE","46 mil"],["PERSONALIZ.","LLM Chain"],["CONTROLE","Volume/cadência"]]},
 {id:"buscavagas",tag:"interno",tagLabel:"INTERNO",st:"st-int",code:"BV",title:"BuscaVagas AI · Projeto Pessoal",
  desc:"Aplicação web (Python/Flask) que automatiza busca de vagas em Gupy e LinkedIn via scraping, aplica pré-ranqueamento semântico com embeddings (Gemini) e avalia compatibilidade vaga↔currículo via LLM com saída estruturada.",
  stack:["Python","Flask","Gemini API"],
  metrics:[["FONTES","Gupy + LinkedIn"],["SCORING","4 dimensões"],["BANCO","SQLite"]]}
];
const QUESTS=[
 {code:"AI",title:"BUILDER DE AGENTES DE IA E AUTOMAÇÃO",when:"AGO/2025→",desc:"Autônomo, em parceria com agências. Fluxos conversacionais com controle de contexto, RAG e agentes em produção via WhatsApp.",go:"delivery"},
 {code:"AU",title:"RAG & AUTOMAÇÃO DE DADOS",when:"AGO/2025→",desc:"Workflows n8n/Make com schedules, webhooks e RAG sobre banco vetorial (Supabase pgvector) conectado a agentes de IA.",go:"rag"},
 {code:"DV",title:"DESENVOLVIMENTO ASSISTIDO POR IA",when:"AGO/2025→",desc:"Painéis de gestão e frontends com Claude Code e Antigravity, consumindo dados em tempo real via MCP.",go:"estetica"},
 {code:"TI",title:"ANALISTA DE INFRAESTRUTURA DE TI",when:"2010–2015",desc:"Sec. Transportes/SP, Prosegur, HSBC LATAM, CSC. Servidores Windows, AD, DNS/DHCP, Exchange; migração de datacenter.",go:null}
];
const INV=[
 {t:"INTELIGÊNCIA ARTIFICIAL",items:[["Claude","CORE"],["Gemini","RAG"],["ChatGPT","OPS"]]},
 {t:"AUTOMAÇÃO",items:[["N8N","ORQUESTRA"],["Zaia Endless","AGENTES"],["Make","INTEGRA"]]},
 {t:"VIBE CODING",items:[["Claude Code","DAILY"],["Google Stitch","UX"],["Antigravity","IDE"]]},
 {t:"DADOS & BACKEND",items:[["Power BI","BI"],["SQL / Supabase","STACK"],["Notion","OPS"]]}
];
const MARQ=["CLAUDE","ZAIA ENDLESS","SUPABASE","N8N","POWER BI","GEMINI","MAKE","NOTION API","EVOLUTION API","RAG / PGVECTOR","PYTHON"];

/* ---------- marquee ---------- */
document.getElementById('mqTrack').innerHTML=[...MARQ,...MARQ].map(s=>`<span>${s}</span><span style="color:var(--amber)">◆</span>`).join('');

/* ---------- levels ---------- */
const lvls=document.getElementById('lvls');
function renderLevels(f="all"){
  const list=PROJECTS.filter(p=>f==="all"||p.tag===f);
  lvls.innerHTML=list.map((p,i)=>`
    <div class="lvl" data-id="${p.id}">
      <span class="cb" style="width:44px;height:44px">${p.code}</span>
      <div style="min-width:0">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          <span class="lbl">STAGE ${String(i+1).padStart(2,'0')}</span>
          <span class="st ${p.st}">${p.tagLabel}</span>
        </div>
        <div class="lvl-t" style="margin-top:9px">${p.title}</div>
        <div style="display:flex;gap:7px;flex-wrap:wrap;margin-top:11px">${p.stack.slice(0,3).map(s=>`<span class="chip chip-b">${s}</span>`).join('')}</div>
      </div>
      <span class="lvl-go">SELECT ▶</span>
    </div>`).join('');
  document.getElementById('lvlCount').textContent=String(list.length).padStart(2,'0')+' STAGES';
  document.getElementById('lvlPath').textContent='WORLD 1 · '+(f==='all'?'ALL STAGES':f.toUpperCase());
  lvls.querySelectorAll('[data-id]').forEach(el=>el.onclick=()=>openModal(el.dataset.id));
}
renderLevels();
document.getElementById('fbar').onclick=e=>{
  const b=e.target.closest('[data-f]');if(!b)return;
  [...e.currentTarget.children].forEach(x=>x.dataset.on="0");
  b.dataset.on="1";renderLevels(b.dataset.f);
};

/* ---------- quests ---------- */
document.getElementById('quests').innerHTML=QUESTS.map((q,i)=>`
  <div class="quest" data-go="${q.go||''}">
    <span class="cb" style="width:42px;height:42px;align-self:start">${q.code}</span>
    <div>
      <div style="display:flex;justify-content:space-between;gap:14px;align-items:baseline;flex-wrap:wrap">
        <span class="p2p" style="font-size:11px;line-height:1.6">${q.title}</span>
        <span class="lbl">${q.when}</span>
      </div>
      <p style="color:var(--mut);margin:11px 0 0;font-size:17px">${q.desc}</p>
    </div>
  </div>`).join('');
document.querySelectorAll('.quest').forEach(el=>el.onclick=()=>{if(el.dataset.go)openModal(el.dataset.go)});

/* ---------- inventory ---------- */
document.getElementById('inv').innerHTML=INV.map(g=>`
  <div class="pnl">
    <div class="pnl-hd"><span class="lbl lbl-a">${g.t}</span></div>
    <div class="pnl-bd" style="display:grid;gap:12px">
      ${g.items.map(([n,r])=>`<div style="display:flex;justify-content:space-between;gap:12px;align-items:baseline"><span style="font-size:17px">${n}</span><span class="lbl">${r}</span></div>`).join('')}
    </div>
  </div>`).join('');

/* ---------- modal ---------- */
const mask=document.getElementById('mask');
function openModal(id){
  const p=PROJECTS.find(x=>x.id===id);if(!p)return;
  document.getElementById('mTag').textContent='STAGE · '+p.tagLabel;
  document.getElementById('mBody').innerHTML=`
    <div style="display:grid;grid-template-columns:auto 1fr;gap:16px;align-items:center">
      <span class="cb" style="width:52px;height:52px;font-size:14px">${p.code}</span>
      <div><span class="st ${p.st}">${p.tagLabel}</span><div class="p2p" style="font-size:13px;line-height:1.6;margin-top:11px">${p.title}</div></div>
    </div>
    <p style="color:var(--mut);margin:22px 0 0">${p.desc}</p>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px;margin-top:26px">
      ${p.metrics.map(([k,v])=>`<div style="background:#000;border:3px solid var(--line);padding:14px"><div class="p2p" style="font-size:12px;color:var(--amber);line-height:1.5">${v}</div><div class="lbl" style="margin-top:8px">${k}</div></div>`).join('')}
    </div>
    <div style="margin-top:26px">
      <span class="lbl lbl-a">EQUIPAMENTO USADO</span>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px">${p.stack.map(s=>`<span class="chip">${s}</span>`).join('')}</div>
    </div>
    <a href="#contato" class="btn" id="mCta" style="margin-top:30px">SOLICITAR CASE ▶</a>`;
  mask.classList.add('on');
  document.getElementById('mCta').onclick=close;
}
function close(){mask.classList.remove('on')}
document.getElementById('mClose').onclick=close;
mask.onclick=e=>{if(e.target===mask)close()};
addEventListener('keydown',e=>{if(e.key==='Escape')close()});

/* ---------- reveal + counters + bars ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));

const cio=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  const el=e.target,target=parseFloat(el.dataset.count),dec=parseInt(el.dataset.dec||'0'),t0=performance.now();
  (function tick(now){
    const p=Math.min(1,(now-t0)/900),v=target*(1-Math.pow(1-p,3));
    el.textContent=dec?v.toFixed(dec):Math.round(v);
    if(p<1)requestAnimationFrame(tick);
  })(t0);
  cio.unobserve(el);
}),{threshold:.5});
document.querySelectorAll('[data-count]').forEach(el=>cio.observe(el));

const bio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.style.width=e.target.dataset.w+'%';bio.unobserve(e.target)}}),{threshold:.5});
document.querySelectorAll('.bar i').forEach(el=>bio.observe(el));

/* ---------- nav active + status bar ---------- */
const SEC={perfil:'~/PERFIL',projetos:'~/LEVELS',experiencia:'~/QUESTS',stack:'~/INVENTORY',contato:'~/CONTATO'};
const nls=document.querySelectorAll('.nl'),sbP=document.getElementById('sbP');
const nio=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  nls.forEach(l=>l.classList.toggle('on',l.dataset.sec===e.target.id));
  sbP.textContent='1UP · '+(SEC[e.target.id]||'~/HOME');
}),{rootMargin:'-40% 0px -50% 0px'});
Object.keys(SEC).forEach(id=>{const el=document.getElementById(id);if(el)nio.observe(el)});

const sbS=document.getElementById('sbS');let tick=false;
addEventListener('scroll',()=>{
  if(tick)return;tick=true;
  requestAnimationFrame(()=>{
    const max=document.documentElement.scrollHeight-innerHeight;
    sbS.textContent='SCORE '+String(max>0?Math.min(100,Math.round(scrollY/max*100)):0).padStart(2,'0')+'%';
    tick=false;
  });
},{passive:true});

/* ---------- terminal ---------- */
const SCRIPT=[
 {t:"cmd",v:'initialize_agent(role="SDR")'},
 {t:"out",v:"OK agent boot · 284ms"},
 {t:"cmd",v:'load_context(source="supabase_mcp")'},
 {t:"out",v:"OK 14 collections mounted"},
 {t:"cmd",v:"connecting_to_knowledge_base..."},
 {t:"out",v:"OK vector store · 12.4k chunks"},
 {t:"note",v:"// desenho de arquitetura funcional"},
 {t:"cmd",v:"analyzing_user_intent()"},
 {t:"out",v:'intent: "solicitar consultoria"'},
 {t:"cmd",v:"generating_response()"},
 {t:"ok",v:"SYSTEM READY · PRESS START"}
];
const term=document.getElementById('term');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async function run(){
  while(true){
    term.innerHTML='';
    for(const l of SCRIPT){
      if(l.t==='cmd'){
        const d=document.createElement('div');
        d.innerHTML='<span style="color:var(--mut)">&gt;</span> <span class="tx"></span><span class="cur"></span>';
        term.appendChild(d);
        const tx=d.querySelector('.tx');
        for(const ch of l.v){tx.textContent+=ch;await wait(16+Math.random()*26)}
        d.querySelector('.cur')?.remove();
      }else{
        const cls=l.t==='out'?'color:var(--mut);padding-left:14px':l.t==='note'?'color:#5d5a68;padding-left:14px':'color:var(--amber);margin-top:10px';
        term.insertAdjacentHTML('beforeend',`<div style="${cls}">${l.t==='ok'?'★ ':''}${l.v}</div>`);
        await wait(240);
      }
    }
    await wait(2400);
  }
})();

/* ---------- form ---------- */
const scopesEl = document.getElementById('scopes');
if (scopesEl) {
  scopesEl.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    b.dataset.on = b.dataset.on === "1" ? "0" : "1";
  };
}

const cform = document.getElementById('cform');
if (cform) {
  cform.onsubmit = async e => {
    e.preventDefault();
    const st = document.getElementById('fst');
    const submitBtn = cform.querySelector('button[type="submit"]');

    const assunto = [...document.querySelectorAll('#scopes button[data-on="1"]')].map(b => b.textContent.trim());
    const formData = new FormData(cform);

    const payload = {
      nome: formData.get('nome') || '',
      email: formData.get('email') || '',
      whatsapp: formData.get('whatsapp') || '',
      mensagem: formData.get('mensagem') || '',
      assunto: assunto,
      escopo: assunto,
      site: formData.get('site') || ''
    };

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'ENVIANDO...';
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        if (st) {
          st.textContent = '★ BRIEFING RECEBIDO · RESPOSTA EM < 24H';
          st.style.color = 'var(--green)';
          st.style.opacity = '1';
        }
        cform.reset();
        document.querySelectorAll('#scopes button').forEach(b => b.dataset.on = "0");
      } else {
        if (st) {
          st.textContent = data.error || 'FALHA NO ENVIO · TENTE NOVAMENTE';
          st.style.color = 'var(--red)';
          st.style.opacity = '1';
        }
      }
    } catch (err) {
      if (st) {
        st.textContent = 'SEM CONEXÃO · TENTE NOVAMENTE';
        st.style.color = 'var(--red)';
        st.style.opacity = '1';
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'ENVIAR ▶';
      }
    }
  };
}
