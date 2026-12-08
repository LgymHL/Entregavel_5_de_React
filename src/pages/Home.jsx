import { Link } from 'react-router-dom'
import { livros } from '../data/livros.js'
import CapaLivro from '../components/CapaLivro.jsx'
import { IconeSetaDireita } from '../components/Icones.jsx'

function Home() {
  const categorias = new Set(livros.map((l) => l.categoria)).size

  return (
    <div className="space-y-16">
      <section className="max-w-2xl pt-8">
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Livros essenciais para quem programa.</h1>
        <p className="mt-4 text-zinc-400">
          Uma Single Page Application com React Router: a navegação troca de página sem recarregar o navegador.
        </p>
        <Link
          to="/livros"
          className="mt-8 inline-flex items-center gap-2 rounded-md bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-white"
        >
          Ver catálogo <IconeSetaDireita />
        </Link>
      </section>

      <dl className="grid grid-cols-3 divide-x divide-zinc-800 border-y border-zinc-800">
        {[
          { valor: livros.length, rotulo: 'livros' },
          { valor: categorias, rotulo: 'categorias' },
          { valor: 0, rotulo: 'recarregamentos' },
        ].map((item) => (
          <div key={item.rotulo} className="px-4 py-6">
            <dt className="text-xs text-zinc-500">{item.rotulo}</dt>
            <dd className="mt-1 text-2xl font-semibold tabular-nums">{item.valor}</dd>
          </div>
        ))}
      </dl>

      <section>
        <h2 className="mb-4 text-sm text-zinc-500">Em destaque</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {livros.slice(0, 3).map((livro) => (
            <Link key={livro.id} to={`/item/${livro.id}`} className="transition hover:opacity-80">
              <CapaLivro livro={livro} />
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
