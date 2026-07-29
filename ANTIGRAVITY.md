# BRIEFING DE EXECUÇÃO — Redesign "Pixel Arcade"

> **Para o agente do Antigravity.** Leia este arquivo inteiro antes de tocar em qualquer código.
> A parte criativa já está resolvida. Sua tarefa é **portar**, não redesenhar.

---

## 1. Fonte da verdade

**`design/pixel-arcade.reference.html`**

Esse arquivo é o output final e aprovado do Claude Design (projeto `77d7382e-f18f-4c72-8ad2-307750ce280b`,
arquivo `Landing Page (Pixel Arcade).html`). Ele é **self-contained** e abre no navegador
com o visual 100% correto — abra e veja antes de começar.

### REGRAS INEGOCIÁVEIS

| # | Regra |
|---|---|
| 1 | **NÃO altere** `design/pixel-arcade.reference.html`. É read-only, é o gabarito. |
| 2 | **NÃO "melhore" o design.** Nada de trocar cores, fontes, espaçamentos, sombras, tamanhos, animações ou copy. Se algo parece "estranho" (ex.: `image-rendering:pixelated`, `-webkit-font-smoothing:none`, `transition ... steps()`), é **intencional** — é estética 8-bit. |
| 3 | **NÃO introduza frameworks.** Sem Tailwind, sem React, sem build step, sem npm install. O design é HTML + CSS + JS vanilla puro. O Tailwind CDN atual **sai**. |
| 4 | **NÃO reescreva o JS do design.** Copie os blocos como estão. A única exceção está na Seção 4 (formulário). |
| 5 | **Copie o CSS byte a byte.** Todo o conteúdo de `<style>` vai para `style.css` sem reformatar, sem reordenar, sem "organizar". |
| 6 | Preserve os textos em **pt-BR com acentuação** exatamente como estão (`PRODUÇÃO`, `SÃO PAULO`, `PROTÓTIPO`, `INTELIGÊNCIA ARTIFICIAL`...). Arquivos em **UTF-8 sem BOM**. |

---

## 2. Estrutura alvo

O projeto já roda na Vercel com `outputDirectory: "public"` e uma função serverless em `api/`.
Mantenha essa estrutura. O redesign **substitui** os 3 arquivos de front-end:

```
public/index.html          ← markup do reference + <head> do projeto (ver Seção 3)
public/assets/css/style.css ← conteúdo do <style> do reference, verbatim
public/assets/js/main.js    ← conteúdo do <script> do reference, verbatim + fetch real (Seção 4)
api/contact.js             ← NÃO TOCAR. Já funciona.
vercel.json                ← NÃO TOCAR.
```

O conteúdo antigo (tema roxo/Tailwind) é descartado por completo. Se quiser guardar, mova para
`_legacy/` — não deixe conviver com o novo.

### Como montar `public/index.html`

1. Copie do reference tudo que está entre `<body>` e `</body>`, **inclusive** o `<canvas id="stars">`,
   as divs `.scan` e `.vig`, o `.mask` (modal) e a `.sbar` (status bar) — todos ficam **fora** de `.wrap`,
   exatamente na ordem original.
2. Substitua o `<style>` inline por:
   `<link rel="stylesheet" href="/assets/css/style.css">`
3. Substitua o `<script>` inline por (no fim do body, antes de `</body>`):
   `<script src="/assets/js/main.js" defer></script>`
   → Como o JS usa `defer`, ele roda após o DOM montar. Não envolva nada em `DOMContentLoaded`.
4. Mantenha o `<link>` das Google Fonts do reference **sem alterar**:
   `Press+Start+2P` + `Pixelify+Sans:wght@400;500;600;700`.
   Essas duas fontes são o design inteiro. Sem elas, quebra.

---

## 3. `<head>` — o que preservar do projeto atual

O reference tem um `<head>` mínimo (era só um mockup). O `public/index.html` **atual** tem SEO real.
Antes de sobrescrever, abra o arquivo atual e **transporte para o novo head**:

- `<meta name="description" ...>`
- qualquer `<link rel="icon">` / `apple-touch-icon`
- qualquer meta `og:` / `twitter:` existente
- `<html lang="pt-BR">`

Mas **use o `<title>` do reference**: `Jorge Sereghetti Neto — Builder AI Agents`.

Remova do head antigo: o `<script src="cdn.tailwindcss.com">`, o bloco `tailwind.config`,
as fontes Inter/Space Grotesk/Material Symbols, e a classe `class="dark"` do `<html>`.
Nada disso é mais usado.

---

## 4. Formulário — ÚNICA alteração funcional permitida

No reference, o submit é **falso** (`setTimeout` de 900ms). No site real ele precisa chamar
`POST /api/contact`, que já existe e já funciona.

### 4.1 Contrato da API (`api/contact.js` — já implementado, não mude)

`POST /api/contact`, `Content-Type: application/json`, body:

```json
{
  "nome":     "string  (obrigatório, mín. 2 chars, máx. 120)",
  "email":    "string  (obrigatório, precisa passar em /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/)",
  "whatsapp": "string  (opcional, máx. 40)",
  "mensagem": "string  (obrigatório, MÍNIMO 10 CHARS, máx. 4000)",
  "escopo":   ["array de strings (opcional, máx. 10 itens de 60 chars)"],
  "site":     "honeypot — deve ir SEMPRE vazio"
}
```

Respostas: `200 {ok:true}` · `400 {error}` validação · `429 {error}` rate limit (5/min por IP)
· `503 {error}` sem `RESEND_API_KEY` · `502/500 {error}`.
**Sempre exiba `error` da resposta quando não for 200** — as mensagens já vêm em pt-BR.

### 4.2 Ajustes no markup do form (mínimos, sem mexer no visual)

Os `name=` do reference **não batem** com a API. Renomeie apenas os atributos `name`:

| Reference | Trocar para |
|---|---|
| `name="name"`  | `name="nome"` |
| `name="email"` | `name="email"` (mantém) |
| `name="msg"`   | `name="mensagem"` |

Adicione **dois** campos, mantendo o estilo idêntico aos existentes (`.inp` + `<span class="lbl">`):

1. **WhatsApp** — visível, opcional, entre EMAIL e ESCOPO:
   ```html
   <label style="display:grid;gap:9px"><span class="lbl">WHATSAPP</span><input name="whatsapp" class="inp" placeholder="(11) 90000-0000"></label>
   ```
2. **Honeypot** — invisível, dentro do form:
   ```html
   <input name="site" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">
   ```

No `<textarea name="mensagem">` adicione `required minlength="10"` (a API rejeita < 10 chars;
melhor barrar antes de enviar).

### 4.3 Substitua o bloco `/* ---------- form ---------- */` por esta lógica

Mantenha **intacto** o handler de `#scopes` (toggle dos chips via `data-on`). Troque só o `onsubmit`:

- `e.preventDefault()`
- Ler `escopo`: `[...document.querySelectorAll('#scopes button[data-on="1"]')].map(b => b.textContent.trim())`
- Montar o JSON com `nome`, `email`, `whatsapp`, `mensagem`, `escopo`, `site`
- Desabilitar o botão de submit e trocar seu texto para `ENVIANDO...` durante o request
- `fetch('/api/contact', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload)})`
- **Sucesso (`res.ok`)**: `#fst` → `★ BRIEFING RECEBIDO · RESPOSTA EM < 24H`, cor `var(--green)`,
  `opacity=1`, `form.reset()`, e zerar os chips (`data-on="0"`)
- **Erro**: `#fst` → a mensagem de `error` do JSON (fallback: `FALHA NO ENVIO · TENTE NOVAMENTE`),
  cor `var(--red)`, `opacity=1`. **Não** limpe o formulário — o usuário perderia o que digitou.
- **Rede caiu / exceção**: `try/catch`, mesma cor `var(--red)`, mensagem
  `SEM CONEXÃO · TENTE NOVAMENTE`
- Em qualquer desfecho: reabilitar o botão e restaurar o texto `ENVIAR ▶`

O elemento de status `#fst` já existe no reference com `class="lbl"` e `opacity:0` — use ele,
não crie outro. Nenhuma mudança de CSS é necessária aqui.

---

## 5. Checklist de verificação (rode antes de dizer "pronto")

Abra `public/index.html` servido localmente (`npm run dev` → `vercel dev`) e confira **lado a lado**
com `design/pixel-arcade.reference.html` aberto direto no navegador. Devem ser **visualmente idênticos**.

- [ ] Campo de estrelas (`canvas#stars`) animando ao fundo, atrás de tudo
- [ ] Scanlines + vignette por cima da página inteira (não capturam clique)
- [ ] Fontes: títulos em `Press Start 2P`, corpo em `Pixelify Sans` — **nenhum fallback sans-serif**
- [ ] Terminal `#term` digitando o script e reiniciando em loop
- [ ] Marquee rolando e pausando no hover
- [ ] 8 stages renderizados; filtros `TODOS/PRODUÇÃO/INTERNO/PROTÓTIPO` alteram lista, `#lvlCount` e `#lvlPath`
- [ ] Clique num stage abre o modal com métricas + stack; fecha no ✕, no backdrop e no `Esc`
- [ ] Quests clicáveis abrem o modal do projeto correspondente (a 4ª, `TI`, tem `go:null` → não abre)
- [ ] Contadores animam (8, 7, 94.6%) e barras de idioma preenchem ao entrar na viewport
- [ ] Nav destaca a seção ativa; status bar embaixo mostra `~/SEÇÃO` e `SCORE nn%` ao rolar
- [ ] Mobile (< 900px): links do nav somem; (< 700px): texto central da status bar some
- [ ] Sem scroll horizontal em 360px de largura
- [ ] Console do navegador **sem erros**
- [ ] Form: envio real chega no e-mail; erro de validação aparece em vermelho sem limpar os campos

---

## 6. Fora de escopo — não faça

- Não crie página nova, rota nova ou componentização.
- Não mexa em `api/contact.js`, `vercel.json`, `package.json`, `.env.example`.
- Não adicione analytics, cookie banner, service worker ou dependências.
- Não altere textos, números de contato, links de LinkedIn/GitHub ou a lista de projetos.
- Não rode `git push` nem deploy. Commit local, sim; publicar é decisão do Jorge.
