const SectionDivider = () => {
  return (
    <div className="relative w-full h-32 overflow-hidden">

      {/* Fade Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red-950/10 to-transparent" />

      {/* Glow Line */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 w-[60%] h-px bg-gradient-to-r from-transparent via-red-500/40 to-transparent" />

    </div>
  )
}

export default SectionDivider