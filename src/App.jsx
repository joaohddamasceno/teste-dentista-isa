import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import VideoIntro from './components/VideoIntro.jsx'
import ProcessTimeline from './components/ProcessTimeline.jsx'
import CaseStudies from './components/CaseStudies.jsx'
import FeaturedPost from './components/FeaturedPost.jsx'
import Services from './components/Services.jsx'
import Testimonials from './components/Testimonials.jsx'
import Location from './components/Location.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppFloat from './components/WhatsAppFloat.jsx'

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-petrol focus:px-5 focus:py-3 focus:text-bone"
      >
        Pular para o conteúdo
      </a>

      <Header />

      <main id="main">
        <Hero />
        <About />
        <VideoIntro />
        <ProcessTimeline />
        <CaseStudies />
        <FeaturedPost />
        <Services />
        <Testimonials />
        <Location />
        <Contact />
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  )
}
