import HeroBackground from "./HeroBackground"
import HeroContent from "./HeroContent"
import heroBg from "../../assets/images/backgrounds/hero-bg.png"
import Particles from "../../components/ui/Particles"
import AmbientLights from "../../components/ui/AmbientLights"

const Hero = () => {
  return (
    <section
      className="relative min-h-screen overflow-hidden"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <HeroBackground />
      <Particles />
      <AmbientLights />
      <HeroContent />
    </section>
  )
}

export default Hero