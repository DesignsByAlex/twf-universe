const AmbientLights = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">

      {/* Top Red Glow */}
      <div className="absolute top-[-200px] left-[-100px] w-[500px] h-[500px] bg-red-600/20 rounded-full blur-[140px]" />

      {/* Right Glow */}
      <div className="absolute top-[20%] right-[-200px] w-[450px] h-[450px] bg-red-500/10 rounded-full blur-[120px]" />

      {/* Bottom Ambient */}
      <div className="absolute bottom-[-250px] left-[30%] w-[600px] h-[600px] bg-red-700/10 rounded-full blur-[180px]" />

    </div>
  )
}

export default AmbientLights