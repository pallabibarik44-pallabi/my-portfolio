
function Home() {
    return (
        <section className="min-h-screen bg-slate-950 text-white flex items-center px-10 md:px-20">

            <div className="max-w-2xl">

                <h3 className="text-xl text-cyan-400 mb-3">
                    Hello, I'm
                </h3>

                <h1 className="text-5xl md:text-7xl font-bold mb-4">
                    Pallavi Barik
                </h1>

                <h2 className="text-2xl md:text-3xl font-semibold mb-6">
                    MERN Stack Developer
                </h2>

                <p className="text-gray-400 text-lg leading-8 mb-8">
                    I am a passionate developer skilled in HTML,
                    CSS, JavaScript, React, Node.js, Express and MongoDB.
                    I love building responsive and user-friendly web applications.
                </p>

                <div className="flex gap-4">


                    <a
                        href="/resume.pdf"
                        download="Pallavi_Barik_Resume.pdf"
                        className="inline-block bg-cyan-400 text-slate-950 px-7 py-3 rounded-lg font-semibold hover:bg-cyan-300 transition"
                    >
                        Download Resume
                    </a>


                    <button className="border border-cyan-400 text-cyan-400 px-7 py-3 rounded-lg hover:bg-cyan-400 hover:text-slate-950">
                        Contact Me
                    </button>

                </div>

            </div>

        </section>
    );
}

export default Home;
