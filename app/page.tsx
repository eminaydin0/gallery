import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { CarGallery } from "@/components/car-gallery"
import { About } from "@/components/about"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <CarGallery />
      <About />
      <Contact />
      <Footer />
    </main>
  )
}
