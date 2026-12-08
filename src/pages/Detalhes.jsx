import { Link, useNavigate, useParams } from 'react-router-dom'
import { livros } from '../data/livros.js'
import CapaLivro from '../components/CapaLivro.jsx'
import { IconeBusca, IconeSetaDireita, IconeSetaEsquerda } from '../components/Icones.jsx'

function Detalhes() {
  // useParams captura o ":id" da URL (/item/:id). O valor sempre chega como string.
  const { id } = useParams()
  const navigate = useNavigate()
  const livro = livros.find((l) => l.id === Number(id))

  if (!livro) {
    return (
      <div className="flex flex-col items-center py-20 text-center">
        <IconeBusca className="h-6 w-6 text-zinc-500" />
        <h1 className="mt-4 text-lg font-medium">Livro não encontrado</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Não existe livro com o ID <code className="font-mono text-zinc-300">{id}</code>.
        </p>
        <Link to="/livros" className="mt-6 rounded-md border border-zinc-700 px-4 py-2 text-sm hover:border-zinc-500">
          Voltar ao catálogo
        </Link>
      </div>
    )
  }

  const anterior = livros.find((l) => l.id === livro.id - 1)
  const proximo = livros.find((l) => l.id === livro.id + 1)

  return (
    <article className="space-y-8">
      <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-200">
        <IconeSetaEsquerda /> Voltar
      </button>

      <div className="grid gap-8 md:grid-cols-[240px_1fr]">
        <div className="max-w-[240px]">
          <CapaLivro livro={livro} grande />
        </div>

        <div className="space-y-4">
          <p className="font-mono text-xs text-zinc-500">/item/{id}</p>
          <h1 className="text-3xl font-semibold tracking-tight">{livro.titulo}</h1>
          <p className="text-sm text-zinc-400">{livro.autor} · {livro.ano} · {livro.categoria}</p>
          <p className="max-w-prose leading-relaxed text-zinc-300">{livro.resumo}</p>
        </div>
      </div>

      <nav className="flex justify-between border-t border-zinc-800 pt-6 text-sm">
        {anterior ? (
          <Link to={`/item/${anterior.id}`} className="flex items-center gap-1.5 text-zinc-400 hover:text-zinc-100">
            <IconeSetaEsquerda /> {anterior.titulo}
          </Link>
        ) : <span />}
        {proximo && (
          <Link to={`/item/${proximo.id}`} className="flex items-center gap-1.5 text-zinc-400 hover:text-zinc-100">
            {proximo.titulo} <IconeSetaDireita />
          </Link>
        )}
      </nav>
    </article>
  )
}

export default Detalhes
