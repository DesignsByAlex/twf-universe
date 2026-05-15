import { motion } from "framer-motion"

const BrandCard = ({ name, description, color, logo }) => {
  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.02 }}
      transition={{ duration: 0.35 }}
      className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${color} p-8 min-h-[340px] flex flex-col justify-between`}
    >

      {/* Glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-red-500/10 blur-3xl" />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">

        {/* Logo */}
        <div className="flex items-center justify-center flex-1">
          <img
            src={logo}
            alt={name}
            className="max-h-24 w-auto object-contain opacity-90 transition duration-500 group-hover:scale-110"
          />
        </div>

        {/* Text */}
        <div className="mt-8">

          <h3
            className={`font-heading uppercase text-white leading-tight transition duration-300 group-hover:text-red-400
            ${
              name === "LUCHA UNDERGROUND"
                ? "text-2xl tracking-[0.12em]"
                : "text-3xl tracking-[0.2em]"
            }`}
          >
            {name}
          </h3>

          <p className="mt-4 text-zinc-400 leading-relaxed text-sm">
            {description}
          </p>

        </div>

      </div>

    </motion.div>
  )
}

export default BrandCard