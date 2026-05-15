const navLinks = [
  "Universe",
  "Brands",
  "Events",
  "Championships",
  "Download",
]

const MobileMenu = ({ isOpen, setIsOpen }) => {
  return (
    <div
      className={`fixed inset-0 z-40 bg-black/95 backdrop-blur-xl transition-all duration-500 ${
        isOpen
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
      }`}
    >

      <div className="flex flex-col items-center justify-center h-full gap-10">

        {navLinks.map((link) => (
          <a
            key={link}
            href="#"
            onClick={() => setIsOpen(false)}
            className="text-3xl uppercase tracking-[0.3em] text-zinc-200 hover:text-red-500 transition duration-300"
          >
            {link}
          </a>
        ))}

      </div>

    </div>
  )
}

export default MobileMenu