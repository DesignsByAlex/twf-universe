const AboutCard = ({ title, description }) => {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-md transition duration-300 hover:-translate-y-2 hover:border-red-500/40">

      <h3 className="font-heading text-3xl uppercase tracking-wider">
        {title}
      </h3>

      <p className="mt-4 text-zinc-400 leading-relaxed">
        {description}
      </p>

    </div>
  )
}

export default AboutCard