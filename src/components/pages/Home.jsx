import Navbar from '../Navbar.jsx'
import Hero from '../Hero'
import About from '../About'
import Education from '../Education'
import Skills from '../Skills'
import Experience from '../Experience'
import Projects from '../Projects'
import Contact from '../Contact'
import Footer from '../Footer'

export default function Home() {
  return (
    <div>
      <Navbar />
      <main>
        <section id="home"><Hero /></section>
        <section id="about"><About /></section>
        <section id="education"><Education /></section>
        <section id="skills"><Skills /></section>
        <section id="experience"><Experience /></section>
        <section id="projects"><Projects /></section>
        <section id="contact"><Contact /></section>
      </main>
      <Footer />
    </div>
  )
}
