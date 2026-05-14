const About = () => {
  return (
    <section className="bg-slate-900 text-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-cyan-400 mb-10">
          About Me
        </h2>
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <p className="text-slate-300 leading-relaxed">
              I am a passionate full-stack developer focused on building scalable and modern web applications using React, Node.js, and MongoDB.
            </p>
          </div>
          <div className="bg-slate-800 p-8 rounded-2xl">
            <h3 className="text-2xl font-semibold mb-4">
              Skills
            </h3>
            <ul className="space-y-2 text-slate-300">
              <li>React.js</li>
              <li>Node.js</li>
              <li>Express.js</li>
              <li>MongoDB</li>
              <li>Tailwind CSS</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
export default About;