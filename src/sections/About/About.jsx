import Container from "../../components/layout/Container"
import AboutCard from "./AboutCard"

const About = () => {
  return (
    <section className="py-32">

      <Container>

        <div className="text-center">

          <h2 className="font-heading text-5xl uppercase tracking-widest md:text-6xl">
            What Is TWF?
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-zinc-400">
            Titanium Wrestling Federation is a global wrestling universe built to connect promotions, championships and storytelling into one massive ecosystem.
          </p>

        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-3">

          <AboutCard
            title="Global Universe"
            description="Multiple wrestling brands connected under one cinematic universe."
          />

          <AboutCard
            title="Prestige & Legacy"
            description="Championships, honor and history shape every superstar’s legacy."
          />

          <AboutCard
            title="Cinematic Storytelling"
            description="Every rivalry, event and moment is designed to feel larger than life."
          />

        </div>

      </Container>

    </section>
  )
}

export default About