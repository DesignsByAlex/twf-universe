import { useState } from "react"
import { Menu, X } from "lucide-react"

import Container from "../../components/layout/Container"
import NavLinks from "./NavLinks"
import MobileMenu from "./MobileMenu"

import logo from "../../assets/images/logos/twf-logo.png"

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50">

        <div className="backdrop-blur-md bg-black/30 border-b border-white/10">

          <Container>

            <div className="flex items-center justify-between h-20">

              {/* Logo */}
              <a href="/" className="flex items-center">

                <img
                  src={logo}
                  alt="TWF Logo"
                  className="w-20 md:w-24 object-contain"
                />

              </a>

              {/* Desktop Navigation */}
              <NavLinks />

              {/* Desktop CTA */}
              <button className="hidden lg:flex items-center justify-center px-6 py-3 rounded-full bg-red-600 hover:bg-red-500 transition-all duration-300 uppercase tracking-wider text-sm font-semibold shadow-[0_0_25px_rgba(255,0,0,0.35)]">

                Join The Universe

              </button>

              {/* Mobile Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden relative z-50 text-white"
              >
                {isOpen ? <X size={32} /> : <Menu size={32} />}
              </button>

            </div>

          </Container>

        </div>

      </header>

      {/* Mobile Menu */}
      <MobileMenu isOpen={isOpen} setIsOpen={setIsOpen} />
    </>
  )
}

export default Navbar