# Serviços Jurídicos & Consultoria de Crédito

Site institucional (React + Vite), 100% frontend — sem backend, sem banco de dados.
O formulário de contato monta a mensagem e abre direto o WhatsApp configurado.

## Rodar localmente

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
```

Gera a pasta `dist/` pronta para hospedar em qualquer lugar estático.

## Deploy no Vercel

1. Suba esta pasta para um repositório no GitHub.
2. No Vercel: **Add New Project** → importe o repositório.
3. Configurações do projeto:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - Não é necessário configurar nenhuma variável de ambiente.
4. Deploy.

## Trocar o número de WhatsApp

Edite `src/data/services.js`:

```js
export const WHATSAPP_NUMBER = "5521969235528"; // DDI+DDD+número, só dígitos
export const WHATSAPP_DISPLAY = "+55 21 96923-5528"; // como aparece no site
```

## Domínio próprio

Depois do deploy, em **Project Settings → Domains** no Vercel, adicione seu domínio
comprado e siga as instruções de DNS que o próprio Vercel mostra (geralmente um
registro CNAME ou A apontando para a Vercel).
