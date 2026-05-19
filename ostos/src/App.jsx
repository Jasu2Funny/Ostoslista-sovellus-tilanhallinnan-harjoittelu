import { useState } from 'react'
import './App.css'
import Header from './components/header'
import Shoppinglist from './components/shoppinglist'

function App() {
  const [ostokset, setOstokset] = useState([])

  const lisaaOstos = (teksti) => {
    setOstokset(prev => [...prev, {text: teksti, addedAt: Date.now()}])
  }

  const poistaOstos = (index) => {
    setOstokset(prev => prev.filter((_, i) => i !== index))
  }

  return (
    <div className="App">
      <Header />
      <Shoppinglist items={ostokset} lisaaOstos={lisaaOstos} poistaOstos={poistaOstos} />
    </div>
  )
}


export default App