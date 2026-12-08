import { Link } from 'react-router-dom'
import { livros } from '../data/livros.js'
import CapaLivro from '../components/CapaLivro.jsx'

function Listagem() {
  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight">Catálogo</h1>
      <p className="mt-1 text-sm text-zinc-500">{livros.length} livros</p>

      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
        {livros.map((livro) => (
          <Link key={livro.id} to={`/item/${livro.id}`} className="group">
            <div className="transition group-hover:-translate-y-1">
              <CapaLivro livro={livro} />
            </div>
            <p className="mt-2 text-xs tabular-nums text-zinc-500">{livro.ano}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Listagem
