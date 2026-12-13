
import { useState } from "react";

function Contact() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    const formData = new FormData(e.target);

    const data = Object.fromEntries(formData.entries());

    data.access_key = "9bc27ccb-74cf-48d6-9931-cc03b121c7ad";
    data.subject = "New Portfolio Contact Message";

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      const result = await response.json();

      if (result.success) {
        setStatus("Message sent successfully! Thank you for contacting me.");
        e.target.reset();
      } else {
        setStatus("Message could not be sent. Please try again.");
      }
    } catch (error) {
      setStatus("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative h-[calc(100vh-80px)] overflow-hidden bg-[#030514] text-white px-6 py-4">

      <div className="absolute inset-0 cyber-grid"></div>
      <div className="absolute inset-0 cyber-glow"></div>

      <div className="relative z-10 max-w-6xl mx-auto h-full flex flex-col justify-center">

        <div className="text-center mb-6">
          <h1 className="text-3xl md:text-4xl font-bold">
            Contact <span className="text-cyan-400">Me</span>
          </h1>

          <p className="text-gray-400 mt-2 text-sm">
            Have a project or opportunity? Let's connect.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 items-center">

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

            <a
              href="mailto:pallabibarik44@gmail.com"
              className="block border border-cyan-500/30 bg-slate-900/70 rounded-xl p-4 hover:border-cyan-400 transition"
            >
              <p className="text-cyan-400 text-sm mb-1">Email Me</p>
              <p className="text-sm md:text-base break-all">
                pallabibarik44@gmail.com
              </p>
            </a>

            <div className="border border-purple-500/30 bg-slate-900/70 rounded-xl p-4">
              <p className="text-purple-400 text-sm mb-1">Location</p>
              <p className="text-sm md:text-base">Noida, India</p>
            </div>

            <div className="border border-cyan-500/30 bg-slate-900/70 rounded-xl p-4">
              <p className="text-cyan-400 text-sm mb-1">Availability</p>
              <p className="text-sm md:text-base">
                Open to Job Opportunities
              </p>
            </div>

          </div>

          <div className="border border-cyan-500/30 bg-slate-900/80 rounded-2xl p-5 md:p-6 shadow-lg shadow-cyan-500/10">

            <h2 className="text-xl font-bold mb-4">
              Send Me a <span className="text-cyan-400">Message</span>
            </h2>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-3"
            >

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
                disabled={loading}
                className="w-full py-3 rounded-lg bg-cyan-500 text-black font-bold hover:bg-cyan-400 transition duration-300 disabled:opacity-50"
              >
                {loading ? "Sending..." : "Send Message →"}
              </button>

              {status && (
                <p className="text-center text-sm text-cyan-400 mt-2">
                  {status}
                </p>
              )}

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
