import Container from "../../components/layout/Container"
import brandsData from "../../data/brandsData"
import BrandCard from "./BrandCard"
import Reveal from "../../components/ui/Reveal"

const Brands = () => {
  return (
    <section className="py-32">

      <Container>

        <div className="text-center">

          <h2 className="font-heading text-5xl uppercase tracking-widest md:text-6xl">
            Global Brands
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-zinc-400">
            Every promotion inside TWF has its own identity, culture and philosophy.
          </p>

        </div>

        <Reveal>
          <div className="mt-20 grid gap-10 md:grid-cols-2 xl:grid-cols-4">

            {brandsData.map((brand) => (
              <BrandCard
                key={brand.name}
                name={brand.name}
                description={brand.description}
                color={brand.color}
                logo={brand.logo}
              />
            ))}

          </div>
        </Reveal>

      </Container>

    </section>
  )
}

export default Brands