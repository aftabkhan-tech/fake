import React from 'react'
import Hero from '../components/Hero'
import About from '../components/About'
import Skills from '../components/Skills'
import Project from '../components/Project'
import Work from '../components/Work'
import Forms from '../components/Forms'
import Footer from '../components/footer/Footer'


const Home = () => {
  return (
    <div>
      <section id='home'>
        <Hero/>
      </section>
      <section id='about'>
        <About/>
      </section>
      <section id='skill'>
        <Skills/>
      </section>
      <section id='project'>
        <Project/>
      </section>
      <section id='work'>
        <Work/>
      </section>
      <section id='form'>
        <Forms/>
      </section>
      <Footer/>
    </div>
  )
}

export default Home
