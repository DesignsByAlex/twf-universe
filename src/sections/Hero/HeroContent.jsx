import Container from "../../components/layout/Container"
import logo from "../../assets/images/logos/twf-logo.png"
import { motion } from "framer-motion"

const HeroContent = () => {
  return (
    <div className="relative z-20 flex items-center justify-center min-h-screen pt-24 text-center">
      <Container>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-4xl mx-auto"
        >

          {/* Logo */}
          <img
            src={logo}
            alt="TWF Logo"
            className="w-[220px] md:w-[300px] mx-auto mb-8 drop-shadow-[0_0_25px_rgba(255,0,0,0.35)]"
          />

          {/* Subtitle */}
          <p className="text-zinc-300 uppercase tracking-[0.45em] text-sm md:text-base mb-6 font-bold">
            Titanium Wrestling Federation
          </p>

          {/* Description */}
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
            A global wrestling universe built for storytelling,
            prestige and immortality.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">

            <button className="bg-red-600 hover:bg-red-500 transition-all duration-300 px-8 py-4 rounded-full font-semibold uppercase tracking-wider shadow-[0_0_30px_rgba(255,0,0,0.35)]">
              Download Book
            </button>

            <button className="border border-zinc-700 hover:border-red-500 hover:text-red-400 transition-all duration-300 px-8 py-4 rounded-full font-semibold uppercase tracking-wider">
              Explore Universe
            </button>

          </div>

        </motion.div>

      </Container>
    </div>
  )
}

export default HeroContent