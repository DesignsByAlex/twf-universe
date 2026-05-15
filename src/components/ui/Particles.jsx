const particles = [...Array(20)]

const Particles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">

      {particles.map((_, index) => (
        <div
          key={index}
          className="absolute rounded-full bg-red-500/20 blur-xl animate-pulse"
          style={{
            width: `${Math.random() * 8 + 4}px`,
            height: `${Math.random() * 8 + 4}px`,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDuration: `${Math.random() * 4 + 3}s`,
          }}
        />
      ))}

    </div>
  )
}

export default Particles