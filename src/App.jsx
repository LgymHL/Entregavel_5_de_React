import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Listagem from './pages/Listagem.jsx'
import Detalhes from './pages/Detalhes.jsx'
import NaoEncontrado from './pages/NaoEncontrado.jsx'

function App() {
  return (
    <Routes>
      {/* Rota "pai" com o Layout: NavBar e Footer aparecem em todas as páginas filhas (via <Outlet />) */}
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="livros" element={<Listagem />} />
        {/* Rota dinâmica: ":id" vira um parâmetro lido com useParams */}
        <Route path="item/:id" element={<Detalhes />} />
        <Route path="*" element={<NaoEncontrado />} />
      </Route>
    </Routes>
  )
}

export default App
