# CondoPrime — Homologação

Projeto front-end demonstrativo de gestão condominial, pronto para subir no GitHub e publicar gratuitamente na Vercel.

## Tecnologias
- React + TypeScript
- Vite
- Lucide Icons
- Recharts
- CSS responsivo

## Rodar no computador
1. Instale o Node.js 20 ou superior.
2. Abra o terminal nesta pasta.
3. Execute:

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`.

## Subir para o GitHub
1. Entre em https://github.com e crie um repositório chamado `condoprime-homologacao`.
2. Não marque README, .gitignore ou licença, pois eles já existem.
3. Nesta pasta, execute:

```bash
git init
git add .
git commit -m "Primeira versão do CondoPrime"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/condoprime-homologacao.git
git push -u origin main
```

Troque `SEU-USUARIO` pelo seu usuário do GitHub.

## Publicar na Vercel
1. Entre em https://vercel.com.
2. Clique em **Add New > Project**.
3. Conecte sua conta GitHub.
4. Importe `condoprime-homologacao`.
5. Framework Preset: **Vite**.
6. Build Command: `npm run build`.
7. Output Directory: `dist`.
8. Clique em **Deploy**.

A Vercel gerará um endereço semelhante a:
`https://condoprime-homologacao.vercel.app`

## Supabase depois
Quando quiser autenticação e banco real:
1. Crie um projeto gratuito em https://supabase.com.
2. Copie a Project URL e a anon key.
3. Na Vercel, vá em Settings > Environment Variables.
4. Cadastre:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Faça novo deploy.

## Situação atual
- Dashboard funcional com dados demonstrativos.
- Navegação entre módulos.
- Layout responsivo.
- Demais módulos preparados como telas de homologação.
- Sem banco de dados e autenticação real nesta primeira versão.
