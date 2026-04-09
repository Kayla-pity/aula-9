import './App.module.css'
import CartaoUsuario from './components/CartaoUsuario'
import ListaInvisivel from './components/ListaInvisivel'
import PainelAlunos from './components/PainelAlunos'
import ContadorTravado from './components/ContadorTravado'
import TituloDuplos from './components/TituloDuplos'
import ListagemAntiga from './components/ListagemAntiga'
import AlertaPerigoso from './components/AlertaPerigoso'
import BuscaSegura from './components/BuscaSegura'
import Mural from './components/Mural'
import PuxadorInfinito from './components/PuxadorInfinito'
import CaixaVermelha from './components/CaixaVermelha'
import AtualizaOcupacao from './components/AtualizaOcupacao'
import Catalogo from './components/Catalogo'

import PainelVip from './components/PainelVip'
import DepositoDuplo from './components/DepositoDuplo'




function App() {

  return (
    <>
        <ContadorTravado />
        <CartaoUsuario nomePerfil={"Kayla"} idade={17}/>
        <ListaInvisivel />
          <PainelAlunos />
          <TituloDuplos />
            <ListagemAntiga />
              <AlertaPerigoso />
              <BuscaSegura />
              <Mural />
              <PuxadorInfinito  />
              <CaixaVermelha />
              <AtualizaOcupacao />
              <Catalogo produtos ={[{id: 1, nome: "camisa"}]}/>
              <PainelVip />
              <DepositoDuplo />
    </>
  )
}

export default App
