import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { IconeFechar, IconeMenu } from './Icones.jsx'

const links = [
  { to: '/', rotulo: 'Início', end: true },
  { to: '/livros', rotulo: 'Livros' },
  { to: '/item/1', rotulo: 'Destaque' },
]

// NavLink recebe uma função em className com { isActive } para estilizar o link da rota atual
const classeLink = ({ isActive }) =>
  `block rounded-md px-3 py-1.5 text-sm transition ${
    isActive ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-400 hover:text-zinc-100'
  }`

function NavBar() {
  const [aberto, setAberto] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-20 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
        <Link to="/" className="text-sm font-semibold tracking-tight">devbooks</Link>

        {/* Botão do menu (só aparece no mobile) */}
        <button
          onClick={() => setAberto(!aberto)}
          className="rounded-md p-1.5 text-zinc-400 hover:text-zinc-100 md:hidden"
          aria-label="Abrir menu"
          aria-expanded={aberto}
        >
          {aberto ? <IconeFechar className="h-5 w-5" /> : <IconeMenu className="h-5 w-5" />}
        </button>

        {/* Menu desktop */}
        <ul className="hidden gap-1 md:flex">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.end} className={classeLink}>{l.rotulo}</NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Menu mobile */}
      {aberto && (
        <ul className="space-y-1 border-t border-zinc-800 px-5 pb-4 pt-2 md:hidden">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.end} className={classeLink} onClick={() => setAberto(false)}>
                {l.rotulo}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}

export default NavBar
