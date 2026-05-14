const Hero = () => {
  return (
    <section className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-cyan-400 text-xl mb-4">
            Hello, I'm
          </h2>
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            ALAVALAPATI KAVYA REDDY
          </h1>
          <p className="text-slate-400 text-lg mb-8">
            Full Stack Developer building modern and responsive web applications.
          </p>
          <div className="flex gap-4">
            <button className="bg-cyan-400 text-black px-6 py-3 rounded-xl font-semibold">
              View Projects
            </button>
            <button className="border border-cyan-400 px-6 py-3 rounded-xl">
              Contact Me
            </button>
          </div>
        </div>
        <div className="flex justify-center">
          <div className="w-72 h-72 rounded-full bg-cyan-400"></div>
        </div>
      </div>
    </section>
  );
};
export default Hero;