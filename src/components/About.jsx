
function About() {
  return (
    <section className="min-h-screen bg-slate-950 text-white px-10 py-20">

      <div className="max-w-5xl mx-auto">

        <h1 className="text-4xl font-bold text-center mb-12">
          About <span className="text-cyan-400">Me</span>
        </h1>

        <div className="bg-slate-900 p-10 rounded-2xl border border-slate-800">

          <h2 className="text-3xl font-semibold mb-5">
            Pallavi Barik
          </h2>

          <h3 className="text-xl text-cyan-400 mb-6">
            MERN Stack Developer
          </h3>

          <p className="text-gray-400 leading-8 text-lg">
            I am a passionate MERN Stack Developer with a
            Master's degree in Computer Applications.

            I have knowledge of HTML, CSS, JavaScript,
            React.js, Node.js, Express.js and MongoDB.

            I enjoy building responsive and user-friendly
            web applications. I am looking for an opportunity
            to start my career as a developer.
          </p>

        </div>

      </div>

    </section>
  );
}

export default About;
