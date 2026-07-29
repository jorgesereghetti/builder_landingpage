/**
 * POST /api/contact
 *
 * Recebe o formulário da landing page e entrega a mensagem por e-mail via Resend.
 * Nenhuma credencial vive no código — tudo vem de variáveis de ambiente na Vercel.
 *
 * Variáveis de ambiente:
 *   RESEND_API_KEY      (obrigatória) — chave da API do Resend
 *   CONTACT_TO_EMAIL    (opcional)   — destinatário. Default: jorgesereghetti@gmail.com
 *   CONTACT_FROM_EMAIL  (opcional)   — remetente. Default: onboarding@resend.dev
 */

const TO_EMAIL = process.env.CONTACT_TO_EMAIL || 'jorgesereghetti@gmail.com';
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || 'Landing Page <onboarding@resend.dev>';

const LIMITS = { nome: 120, email: 180, whatsapp: 40, mensagem: 4000, escopoItem: 60, escopoMax: 10 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/* --- rate limit best-effort (por instância serverless) --- */
const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 5;
const hits = new Map();

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter(t => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);

  // evita crescimento indefinido do Map em instâncias de vida longa
  if (hits.size > 500) {
    for (const [key, times] of hits) {
      if (!times.some(t => now - t < RATE_WINDOW_MS)) hits.delete(key);
    }
  }
  return recent.length > RATE_MAX;
}

/* --- helpers --- */
const clean = (v, max) => String(v ?? '').trim().slice(0, max);

const escapeHtml = str =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

function parseBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'string') {
    try { return JSON.parse(req.body); } catch { return {}; }
  }
  return req.body;
}

function buildEmail({ nome, email, whatsapp, assunto, mensagem, recebidoEm }) {
  const assuntoTxt = assunto.length ? assunto.join(' · ') : '—';

  const text = [
    'NOVA MENSAGEM PELA LANDING PAGE',
    '',
    `Nome:     ${nome}`,
    `Email:    ${email}`,
    `WhatsApp: ${whatsapp || '—'}`,
    `Assunto:  ${assuntoTxt}`,
    `Recebido: ${recebidoEm}`,
    '',
    '--- MENSAGEM / CONTEXTO ---',
    mensagem
  ].join('\n');

  const row = (label, value) => `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #26262a;color:#8b8b95;font-size:12px;letter-spacing:.12em;text-transform:uppercase;width:110px;vertical-align:top;">${label}</td>
      <td style="padding:10px 0;border-bottom:1px solid #26262a;color:#e8e8ec;font-size:15px;">${value}</td>
    </tr>`;

  const chips = assunto.length
    ? assunto.map(s => `<span style="display:inline-block;padding:4px 10px;margin:0 6px 6px 0;border:1px solid #4b3a78;border-radius:3px;color:#b79bf0;font-size:11px;letter-spacing:.1em;text-transform:uppercase;">${escapeHtml(s)}</span>`).join('')
    : '<span style="color:#6b6b75;">—</span>';

  const html = `<!doctype html>
<html lang="pt-BR"><body style="margin:0;padding:24px;background:#0f0f11;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Inter,sans-serif;">
  <div style="max-width:600px;margin:0 auto;background:#17171a;border:1px solid #26262a;border-radius:12px;overflow:hidden;">
    <div style="padding:20px 28px;background:linear-gradient(135deg,#b79bf0,#8b6ef0);">
      <div style="color:#1b1030;font-size:11px;letter-spacing:.22em;text-transform:uppercase;font-weight:700;">Landing Page · Novo contato</div>
      <div style="color:#1b1030;font-size:20px;font-weight:700;margin-top:4px;">${escapeHtml(nome)}</div>
    </div>
    <div style="padding:28px;">
      <table style="width:100%;border-collapse:collapse;">
        ${row('Nome', escapeHtml(nome))}
        ${row('Email', `<a href="mailto:${escapeHtml(email)}" style="color:#b79bf0;text-decoration:none;">${escapeHtml(email)}</a>`)}
        ${row('WhatsApp', whatsapp ? escapeHtml(whatsapp) : '<span style="color:#6b6b75;">—</span>')}
        ${row('Assunto', chips)}
        ${row('Recebido', escapeHtml(recebidoEm))}
      </table>

      <div style="margin-top:28px;">
        <div style="color:#8b8b95;font-size:11px;letter-spacing:.18em;text-transform:uppercase;margin-bottom:10px;">Mensagem · Contexto</div>
        <div style="background:#0f0f11;border:1px solid #26262a;border-radius:8px;padding:18px;color:#e8e8ec;font-size:15px;line-height:1.65;white-space:pre-wrap;">${escapeHtml(mensagem)}</div>
      </div>

      <a href="mailto:${escapeHtml(email)}" style="display:inline-block;margin-top:24px;padding:12px 22px;background:linear-gradient(135deg,#b79bf0,#8b6ef0);color:#1b1030;border-radius:4px;text-decoration:none;font-size:12px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;">Responder</a>
    </div>
  </div>
</body></html>`;

  return { text, html };
}

/* --- handler --- */
module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Método não permitido' });
  }

  const apiKey = (process.env.RESEND_API_KEY || '').trim().replace(/^["']|["']$/g, '');
  if (!apiKey) {
    console.error('[contact] RESEND_API_KEY não configurada no ambiente da Vercel');
    return res.status(503).json({ error: 'Serviço de e-mail não configurado' });
  }

  const ip =
    (req.headers['x-forwarded-for'] || '').split(',')[0].trim() ||
    req.socket?.remoteAddress ||
    'unknown';

  if (rateLimited(ip)) {
    return res.status(429).json({ error: 'Muitas tentativas. Aguarde um minuto.' });
  }

  const body = parseBody(req);

  // honeypot: bot preencheu o campo oculto → responde sucesso sem enviar nada
  if (clean(body.site, 100)) {
    return res.status(200).json({ ok: true });
  }

  const nome = clean(body.nome, LIMITS.nome);
  const email = clean(body.email, LIMITS.email);
  const whatsapp = clean(body.whatsapp, LIMITS.whatsapp);
  const mensagem = clean(body.mensagem, LIMITS.mensagem);
  const rawAssunto = body.assunto || body.escopo;
  const assunto = Array.isArray(rawAssunto)
    ? rawAssunto.slice(0, LIMITS.escopoMax).map(s => clean(s, LIMITS.escopoItem)).filter(Boolean)
    : [];

  if (nome.length < 2) return res.status(400).json({ error: 'Informe seu nome' });
  if (!EMAIL_RE.test(email)) return res.status(400).json({ error: 'Email inválido' });
  if (mensagem.length < 10) return res.status(400).json({ error: 'Detalhe um pouco mais a mensagem' });

  const recebidoEm = new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' });
  const { text, html } = buildEmail({ nome, email, whatsapp, assunto, mensagem, recebidoEm });

  try {
    const resend = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [TO_EMAIL],
        reply_to: email,
        subject: `[Landing Page] ${nome}${assunto.length ? ` — ${assunto.join(', ')}` : ''}`,
        text,
        html
      })
    });

    if (!resend.ok) {
      const detail = await resend.text().catch(() => '');
      console.error('[contact] Resend respondeu', resend.status, detail);
      return res.status(502).json({ error: 'Não foi possível enviar agora. Tente novamente.' });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('[contact] erro inesperado:', err);
    return res.status(500).json({ error: 'Erro interno ao enviar a mensagem' });
  }
};
