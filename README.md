# Marina OS — Um celular, muitas histórias 📱

Simulador de iPhone feito em React + Vite. Tudo é fictício e fica no próprio projeto (sem login, sem banco de dados).

## 1. Instalar e rodar
1. Instale o [Node.js](https://nodejs.org) (versão LTS).
2. Abra a pasta do projeto no terminal.
3. Rode `npm install` e depois `npm run dev`.
4. Abra o endereço mostrado (normalmente http://localhost:5173).

## 2. Onde colocar as fotos (arquivo principal)
Abra **`src/config/personalization.js`** e cole o link de cada imagem entre as aspas:
- **Papel de parede:** `wallpaper: "https://..."`
- **6 fotos da galeria:** dentro de `gallery: [ ... ]`, uma por linha.
- **Fotos dos contatos:** em `contacts`: `ebs` (também é a foto do Tinder), `dairma`, `nomads`, `fariasBrito`, `carlo` (grupo Carlo Acutis), `tribo` (grupo Tribo de Judá).
- **Participantes da Tribo de Judá:** em `people`, um link por nome.

Dica: use o link direto da imagem (termina em .jpg/.png). Pode hospedar em imgur, Google Fotos (link público) ou colocar o arquivo na pasta `public/` e usar `"/minhafoto.jpg"`. Foto vazia = espaço reservado cinza.

## 3. Alterar o código de desbloqueio
Em `personalization.js`, mude `unlockCode: "ebs"`. É só uma brincadeira visual, sem segurança real.

## 4. Alterar textos, nomes, datas e mensagens
Tudo está em **`src/data/content.js`**: chamadas (`calls`), conversas (`threads`), buscas (`searches`), viagens (`trips`), extrato (`bank`), perfil do Tinder (`profile`), frases do coração (`tinderMsgs`) e notificações da tela de bloqueio (`notifs`).

## 5. Publicar na Vercel
1. Suba o projeto para um repositório no GitHub.
2. Em vercel.com, clique em **Add New → Project** e escolha o repositório.
3. Deixe as configurações padrão (Vite é detectado sozinho) e clique em **Deploy**.
4. Mande o link para a Marina. Para trocar fotos depois, edite o arquivo e faça um novo commit: a Vercel republica sozinha.

## Arquivos que você edita
`src/config/personalization.js` (fotos e senha) e `src/data/content.js` (textos). O resto é estrutura.
