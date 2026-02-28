
import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Servicios from './section/Servicios'
import Hero from './section/Hero'
import Flota from './section/Flota'

const App = () => {
  return (
    <div className='app'>
      <Header />
      <div>
        <section id='hero'>
          <Hero/>
        </section>
        <section id='servicios'>
          <Servicios />
        </section>
        <div>
          <section id='flota'>
            <Flota/>
          </section>
        </div>
      </div>
      <Footer />

    </div>
  )
}

export default App