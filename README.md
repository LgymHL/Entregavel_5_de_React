# Entregável 5 – React Router e SPA

**DevBooks**: aplicação multi-página (SPA) com **React Router**, NavBar responsiva com link ativo e Tailwind CSS.

## Rotas

| Rota | Página | Descrição |
| --- | --- | --- |
| `/` | Home | Apresentação e números do catálogo |
| `/livros` | Listagem | Cards com todos os livros |
| `/item/:id` | Detalhes | Rota dinâmica: lê o `id` com `useParams` e mostra o livro |
| `*` | 404 | Qualquer rota inexistente |

## O que foi feito

- **Parte 1 – Exercício guiado:** `react-router-dom` instalado; `BrowserRouter` no `main.jsx` e `Routes`/`Route` no `App.jsx`.
- **Parte 2 – Mini projeto:** páginas Home, Listagem e Detalhes; NavBar **fixa no topo** e **responsiva** (menu hambúrguer no mobile); `NavLink` com classe de ativo; `Layout` com `<Outlet />` (rotas aninhadas) para não repetir NavBar e rodapé.
- **Parte 3 – Desafio:** rota dinâmica `/item/:id`; a página de Detalhes usa `useParams` para capturar o ID, exibe-o na tela e trata IDs inexistentes.

## Estrutura

```
src/
├── main.jsx               # BrowserRouter
├── App.jsx                # Routes / Route (aninhadas)
├── data/livros.js
├── components/
│   ├── Layout.jsx         # NavBar + <Outlet /> + Footer
│   └── NavBar.jsx         # NavLink com estado ativo, menu mobile
└── pages/
    ├── Home.jsx
    ├── Listagem.jsx
    ├── Detalhes.jsx       # useParams
    └── NaoEncontrado.jsx
```

## Como rodar

```bash
npm install
npm run dev
```

## Parte 4 – Reflexão

**Qual a diferença entre o roteamento tradicional do HTML (vários arquivos .html) e o roteamento de uma SPA com React Router?**

No **roteamento tradicional**, cada página é um arquivo `.html` diferente (ou gerado pelo servidor). Ao clicar em um link, o navegador faz uma nova requisição, descarta a página atual e baixa e processa tudo de novo: HTML, CSS, JavaScript, cabeçalho, rodapé. O estado da página (formulários, variáveis em memória) se perde e há uma "piscada" de carregamento a cada navegação.

Numa **SPA com React Router**, o servidor entrega um único `index.html` e o bundle JavaScript uma vez só. Ao clicar em um `Link`/`NavLink`, o React Router intercepta o clique, atualiza a URL com a **History API** (`pushState`) sem pedir uma nova página ao servidor e renderiza apenas o componente correspondente à rota. Partes comuns, como a NavBar dentro do `Layout`, permanecem montadas e só o conteúdo do `<Outlet />` muda. O resultado é uma navegação instantânea e fluida, que preserva o estado, permite rotas dinâmicas (`/item/:id`) e mantém o botão Voltar e os links compartilháveis funcionando.

A contrapartida é que o servidor precisa ser configurado para devolver o `index.html` em qualquer rota (SPA fallback); senão, acessar `/livros` diretamente resultaria em 404.
