# 🎮 Daly Games

> 🇧🇷 [Português](#-português) | 🇺🇸 [English](#-english)

<p align="center">
  <img src=".github/Home.png" alt="Daly Games - Home" width="800" />
</p>

<p align="center">
  <img src=".github/GameDetail.png" alt="Daly Games - Game Detail" width="800" />
</p>

---

## 🇧🇷 Português

### 📖 Sobre o projeto

O **Daly Games** é um projeto de estudo. A aplicação é um catálogo de jogos onde o usuário pode descobrir um jogo em destaque, explorar uma lista de jogos, pesquisar pelo título e ver os detalhes de cada um.

O objetivo principal é praticar os recursos mais recentes do **Next.js (App Router)**, como Server Components, Suspense/streaming, cache de dados, rotas dinâmicas e metadados dinâmicos para SEO.

### ✨ Funcionalidades

- 🏠 **Página inicial** com um jogo exclusivo em destaque e uma lista de "Jogos para conhecer"
- 🔍 **Busca de jogos** pelo título (`/game/search/[title]`)
- 📄 **Página de detalhes** do jogo (`/game/[id]`) com descrição, plataformas, categorias, data de lançamento e recomendações
- 👤 **Página de perfil** com cards de jogos favoritos editáveis
- ⏳ **Skeletons de carregamento** com `Suspense`
- 🧠 **Metadados dinâmicos** (título, descrição e Open Graph) por jogo
- ⚡ **Cache de dados** com a diretiva `"use cache"` e `cacheLife`

### 🛠️ Tecnologias

- [Next.js 16](https://nextjs.org/) (App Router, Cache Components, Turbopack)
- [React 19](https://react.dev/) + React Compiler
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [React Icons](https://react-icons.github.io/react-icons/)

### 📁 Estrutura

```
src/
├── app/
│   ├── game/
│   │   ├── [id]/            # Detalhes do jogo
│   │   └── search/[title]/  # Resultado da busca
│   ├── profile/             # Perfil do usuário
│   ├── layout.tsx
│   └── page.tsx             # Página inicial
├── Components/              # Componentes reutilizáveis (Header, GameCard, SearchForm...)
└── utils/types/             # Tipagens (GameData)
```

### 🚀 Como executar

1. Clone o repositório e acesse a pasta:

   ```bash
   git clone https://github.com/Pedrohmdn/daly-games.git
   cd daly-games
   ```

2. Instale as dependências:

   ```bash
   yarn
   ```

3. Crie um arquivo `.env.local` na raiz com as variáveis:

   ```env
   NEXT_API_URL=url_da_api_de_jogos
   PROJECT_URL=http://localhost:3000
   ```

4. Rode o servidor de desenvolvimento:

   ```bash
   yarn dev
   ```

5. Acesse [http://localhost:3000](http://localhost:3000) no navegador.

---

## 🇺🇸 English

### 📖 About the project

**Daly Games** is a study project. The application is a game catalog where users can discover a featured game, browse a list of games, search by title, and view the details of each one.

The main goal is to practice the latest **Next.js (App Router)** features, such as Server Components, Suspense/streaming, data caching, dynamic routes, and dynamic metadata for SEO.

### ✨ Features

- 🏠 **Home page** with an exclusive featured game and a "Games to discover" list
- 🔍 **Game search** by title (`/game/search/[title]`)
- 📄 **Game details page** (`/game/[id]`) with description, platforms, categories, release date, and recommendations
- 👤 **Profile page** with editable favorite game cards
- ⏳ **Loading skeletons** using `Suspense`
- 🧠 **Dynamic metadata** (title, description, and Open Graph) per game
- ⚡ **Data caching** with the `"use cache"` directive and `cacheLife`

### 🛠️ Tech stack

- [Next.js 16](https://nextjs.org/) (App Router, Cache Components, Turbopack)
- [React 19](https://react.dev/) + React Compiler
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [React Icons](https://react-icons.github.io/react-icons/)

### 📁 Structure

```
src/
├── app/
│   ├── game/
│   │   ├── [id]/            # Game details
│   │   └── search/[title]/  # Search results
│   ├── profile/             # User profile
│   ├── layout.tsx
│   └── page.tsx             # Home page
├── Components/              # Reusable components (Header, GameCard, SearchForm...)
└── utils/types/             # Types (GameData)
```

### 🚀 Getting started

1. Clone the repository and enter the folder:

   ```bash
   git clone https://github.com/Pedrohmdn/daly-games.git
   cd daly-games
   ```

2. Install the dependencies:

   ```bash
   yarn
   ```

3. Create a `.env.local` file in the root with the variables:

   ```env
   NEXT_API_URL=games_api_url
   PROJECT_URL=http://localhost:3000
   ```

4. Start the development server:

   ```bash
   yarn dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

---
