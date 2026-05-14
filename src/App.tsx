import { Navbar } from "@/components/sections/navbar"
import { Hero } from "@/components/sections/hero"
import { Services } from "@/components/sections/services"
import { About } from "@/components/sections/about"
import { Portfolio } from "@/components/sections/portfolio"
import { CTA } from "@/components/sections/cta"
import { FAQ } from "@/components/sections/faq"
import { Contact } from "@/components/sections/contact"
import { Footer } from "@/components/sections/footer"
{/* Chatbot removed as per request */ }

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground dark">
      {/* Decorative layout lines */}
      <div className="layout-lines" aria-hidden="true" />

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main>
        <Hero />
        <Services />
        <About />
        <Portfolio />
        <CTA />
        <FAQ />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

    </div>
  )
}

export default App

