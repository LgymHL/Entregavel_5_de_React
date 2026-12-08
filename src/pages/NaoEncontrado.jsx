import { Link } from 'react-router-dom'

function NaoEncontrado() {
  return (
    <div className="py-24 text-center">
      <p className="font-mono text-sm text-zinc-500">404</p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight">Página não encontrada</h1>
      <Link to="/" className="mt-6 inline-block rounded-md border border-zinc-700 px-4 py-2 text-sm hover:border-zinc-500">
        Ir para o início
      </Link>
    </div>
  )
}

export default NaoEncontrado
