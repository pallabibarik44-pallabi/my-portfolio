
function Contact() {
  return (
    <section className="relative h-[calc(100vh-80px)] overflow-hidden bg-[#030514] text-white px-6 py-4">

      {/* Background Effects */}
      <div className="absolute inset-0 cyber-grid"></div>
      <div className="absolute inset-0 cyber-glow"></div>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto h-full flex flex-col justify-center">

        {/* Heading */}
        <div className="text-center mb-6">
          <h1 className="text-3xl md:text-4xl font-bold">
            Contact <span className="text-cyan-400">Me</span>
          </h1>

          <p className="text-gray-400 mt-2 text-sm">
            Have a project or opportunity? Let's connect.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid md:grid-cols-2 gap-6 items-center">

          {/* Left Side */}
          <div className="space-y-4">

            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-3">
                Get In <span className="text-cyan-400">Touch</span>
              </h2>

              <p className="text-gray-400 leading-7 text-sm md:text-base">
                I am looking for opportunities as a Frontend / MERN
                Stack Developer. Feel free to contact me for
                opportunities, projects, or collaborations.
              </p>
            </div>

            {/* Email Card */}
            <a
              href="mailto:pallabibarik44@gmail.com"
              className="block border border-cyan-500/30 bg-slate-900/70 rounded-xl p-4 hover:border-cyan-400 transition"
            >
              <p className="text-cyan-400 text-sm mb-1">Email Me</p>
              <p className="text-sm md:text-base break-all">
                pallabibarik44@gmail.com
              </p>
            </a>

            {/* Location Card */}
            <div className="border border-purple-500/30 bg-slate-900/70 rounded-xl p-4">
              <p className="text-purple-400 text-sm mb-1">Location</p>
              <p className="text-sm md:text-base">Noida, India</p>
            </div>

            {/* Availability Card */}
            <div className="border border-cyan-500/30 bg-slate-900/70 rounded-xl p-4">
              <p className="text-cyan-400 text-sm mb-1">Availability</p>
              <p className="text-sm md:text-base">
                Open to Job Opportunities
              </p>
            </div>

          </div>

          {/* Right Side - Contact Form */}
          <div className="border border-cyan-500/30 bg-slate-900/80 rounded-2xl p-5 md:p-6 shadow-lg shadow-cyan-500/10">

            <h2 className="text-xl font-bold mb-4">
              Send Me a <span className="text-cyan-400">Message</span>
            </h2>

            <form
              action="https://formsubmit.co/pallabibarik44@gmail.com"
              method="POST"
              className="flex flex-col gap-3"
            >

              <input
                type="hidden"
                name="_subject"
                value="New Portfolio Contact Message"
              />

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                className="w-full p-3 rounded-lg bg-[#030514] border border-gray-700 focus:border-cyan-400 outline-none text-white"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                className="w-full p-3 rounded-lg bg-[#030514] border border-gray-700 focus:border-cyan-400 outline-none text-white"
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                required
                className="w-full p-3 rounded-lg bg-[#030514] border border-gray-700 focus:border-cyan-400 outline-none text-white"
              />

              <textarea
                name="message"
                placeholder="Your Message"
                rows="3"
                required
                className="w-full p-3 rounded-lg bg-[#030514] border border-gray-700 focus:border-cyan-400 outline-none text-white resize-none"
              ></textarea>

              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-cyan-500 text-black font-bold hover:bg-cyan-400 transition duration-300"
              >
                Send Message →
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
