import { Outlet } from 'react-router-dom'
import NavBar from './NavBar.jsx'

// Layout padrão: NavBar e rodapé fixos, e o <Outlet /> renderiza a página da rota atual
function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <NavBar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 pb-16 pt-24">
        <Outlet />
      </main>
      <footer className="border-t border-zinc-800 py-6 text-center text-xs text-zinc-500">
        Entregável 5 · React Router e SPA
      </footer>
    </div>
  )
}

export default Layout
