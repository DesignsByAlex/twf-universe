const navLinks = [
  "Universe",
  "Brands",
  "Events",
  "Championships",
  "Download",
]

const NavLinks = () => {
  return (
    <div className="hidden lg:flex items-center gap-10">

      {navLinks.map((link) => (
        <a
          key={link}
          href="#"
          className="relative text-sm uppercase tracking-[0.25em] text-zinc-300 transition duration-300 hover:text-red-500"
        >
          {link}
        </a>
      ))}

    </div>
  )
}

export default NavLinks