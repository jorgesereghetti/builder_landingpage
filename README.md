# Landing Page — Jorge Sereghetti Neto

Landing page pessoal de **Jorge Sereghetti Neto**, Builder de Agentes de IA e Automação.
Site estático (HTML + Tailwind CDN + JS vanilla) com uma serverless function para o formulário de contato.

🔗 **Contato:** jorgesereghetti@gmail.com

---

## Estrutura

```
.
├── api/
│   └── contact.js              # Serverless function — recebe o form e envia e-mail (Resend)
├── public/                     # Tudo que vai para o navegador
│   ├── index.html
│   └── assets/
│       ├── css/style.css
│       └── js/main.js
├── .env.example                # Modelo das variáveis de ambiente (sem chaves reais)
├── .gitignore
├── package.json
├── vercel.json                 # Output dir, headers de segurança e cache
└── README.md
```

---

## Formulário de contato

O formulário coleta e estrutura os seguintes campos:

| Campo | Obrigatório | Observação |
|---|---|---|
| **Nome** | sim | mínimo 2 caracteres |
| **Email** | sim | validado no cliente e no servidor; usado como `reply-to` |
| **WhatsApp** | não | |
| **Escopo** | não | multi-seleção: `Agentes`, `Agente SDR`, `Automação`, `RAG`, `Dashboard`, `Outro` |
| **Mensagem · Contexto** | sim | mínimo 10 caracteres, máximo 4000 |

### Fluxo

1. `public/assets/js/main.js` valida os campos e faz `POST /api/contact` em JSON.
2. `api/contact.js` valida de novo no servidor, aplica rate limit e checa o honeypot.
3. A mensagem é formatada (HTML + texto puro) e enviada via **Resend** para `CONTACT_TO_EMAIL`.
4. O `reply-to` é o e-mail de quem escreveu — basta responder o e-mail recebido.

### Proteções

- **Honeypot** — campo oculto `site`; se preenchido, a requisição é descartada silenciosamente.
- **Rate limit** — máximo 5 envios por IP por minuto (best-effort, por instância).
- **Validação dupla** — cliente e servidor, com limites de tamanho em todos os campos.
- **Escape de HTML** — todo conteúdo do usuário é escapado antes de entrar no e-mail.
- **Fallback** — se a API falhar, a interface oferece um link `mailto:` já preenchido.

---

## Variáveis de ambiente

Nenhuma chave vive no código. Copie `.env.example` para `.env` no desenvolvimento local
e cadastre as mesmas variáveis na Vercel.

| Variável | Obrigatória | Default | Descrição |
|---|---|---|---|
| `RESEND_API_KEY` | **sim** | — | Chave da API do [Resend](https://resend.com/api-keys) |
| `CONTACT_TO_EMAIL` | não | `jorgesereghetti@gmail.com` | Destinatário das mensagens |
| `CONTACT_FROM_EMAIL` | não | `Landing Page <onboarding@resend.dev>` | Remetente |

> ⚠️ O arquivo `.env` está no `.gitignore`. Nunca commite chaves reais.

---

## Deploy na Vercel

1. **Criar a chave no Resend**
   - Acesse [resend.com](https://resend.com) e crie a conta com `jorgesereghetti@gmail.com`.
   - Em **API Keys**, gere uma chave (começa com `re_`) e copie.
   - Sem domínio próprio verificado, o Resend só entrega para o e-mail do dono da conta —
     como o destino é o seu próprio Gmail, funciona de imediato.

2. **Importar o repositório**
   - Em [vercel.com/new](https://vercel.com/new), importe `jorgesereghetti/jorge-sereghetti-landing`.
   - Framework Preset: **Other**. Build Command: vazio. Output Directory: `public` (já vem do `vercel.json`).

3. **Cadastrar as variáveis** — em *Settings → Environment Variables*, para os três ambientes
   (Production, Preview, Development):
   ```
   RESEND_API_KEY      = re_xxxxxxxxxxxxxxxx
   CONTACT_TO_EMAIL    = jorgesereghetti@gmail.com
   CONTACT_FROM_EMAIL  = Landing Page <onboarding@resend.dev>
   ```

4. **Deploy** — clique em *Deploy*. Cada `git push` na `main` publica automaticamente.

5. **Testar** — abra o site, envie uma mensagem pelo formulário e confira o e-mail.

### Domínio próprio (opcional)

Com um domínio verificado no Resend, troque `CONTACT_FROM_EMAIL` para
`Jorge Sereghetti <contato@seudominio.com>` — melhora a entregabilidade e evita a caixa de spam.

---

## Desenvolvimento local

```bash
npm i -g vercel     # uma vez
vercel dev          # sobe site + /api/contact em http://localhost:3000
```

Para apenas visualizar o site (sem o formulário funcionando):

```bash
npx serve public
```

---

## Stack

Tailwind CSS (CDN) · JavaScript vanilla · Vercel Serverless Functions · Resend

## Licença

MIT
