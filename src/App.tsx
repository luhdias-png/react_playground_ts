import './App.css'
import Contador from './pages/contador/Contador'
import Home from './pages/home/Home'
import Tarefa from './pages/tarefa/Tarefa'

function App() {

  return (
    <>
        <Home  texto='Testando o teste' titulo='Ola meu nobre!'/>
        <Home  texto='Eu sou mais eu meu parceiro' titulo='Im demais'/>
        <Contador/>
        <Tarefa/>
    </>
  )
}

export default App
