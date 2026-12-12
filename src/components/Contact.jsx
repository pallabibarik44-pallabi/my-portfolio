
function Contact() {
  return (
    <section className="min-h-screen bg-slate-950 text-white py-20 px-6">

      <h1 className="text-4xl font-bold text-center mb-4">
        Contact <span className="text-cyan-400">Me</span>
      </h1>

      <p className="text-gray-400 text-center mb-12">
        Feel free to contact me for job opportunities.
      </p>

      <div className="max-w-xl mx-auto bg-slate-900 p-8 rounded-2xl border border-slate-700">

        <form className="flex flex-col gap-5">

          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-4 rounded-lg bg-slate-800 border border-slate-700 outline-none focus:border-cyan-400"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-4 rounded-lg bg-slate-800 border border-slate-700 outline-none focus:border-cyan-400"
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            className="w-full p-4 rounded-lg bg-slate-800 border border-slate-700 outline-none focus:border-cyan-400"
          ></textarea>

          <button
            type="button"
            className="bg-cyan-400 text-slate-950 font-bold py-3 rounded-lg hover:bg-cyan-300"
          >
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;
