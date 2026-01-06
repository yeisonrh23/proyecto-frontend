import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Hero from './components/hero'
import CardsContainer from './components/cards-container'
import Cards from './components/cards-container'
/*importaciones*/
/*creamos los componentes de hero y cards, cards-container*/ 
function App() {
  
  return (
    <main className="flex justify-center text-Grey-500">
    <section className="w-[296px] my-[80px] xl:w-[1110px]
    ">
      <Hero />/*llamada de componente hero */
      <CardsContainer/>/*llamada de componente hero */
      </section>
    </main>
  )
}
/*fourmulario principal en donde llamamos a los otros componentes como cards y cards-container
tenemos que importar estos mismos*/ 
export default App
/*tambien tenemos que instalar tailwind desde la consola y agregar y verificar las dependencias en el
archivo package.json*/