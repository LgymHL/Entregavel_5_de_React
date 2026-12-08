// Capa tipográfica: título, autor e uma faixa de cor no lugar de imagem
function CapaLivro({ livro, grande = false }) {
  return (
    <div className={`relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-md border border-zinc-800 bg-zinc-900 ${grande ? 'p-6' : 'p-4'}`}>
      <span className={`absolute inset-y-0 left-0 w-1 ${livro.lombada}`} aria-hidden="true" />
      <span className="text-[10px] uppercase tracking-widest text-zinc-500">{livro.categoria}</span>
      <div>
        <p className={`font-serif leading-tight text-zinc-100 ${grande ? 'text-2xl' : 'text-lg'}`}>{livro.titulo}</p>
        <p className="mt-2 text-xs text-zinc-500">{livro.autor}</p>
      </div>
    </div>
  )
}

export default CapaLivro
