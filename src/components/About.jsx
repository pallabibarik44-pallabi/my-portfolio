
function About() {
  return (
    <section className="about-page h-[calc(100vh-80px)] overflow-hidden flex items-center">

      {/* Decorative top colors */}
      <div className="about-decoration top-decoration">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className="about-container w-full">


        {/* Intro Section */}
        <div className="about-hero">

          {/* Profile Photo */}
          <div className="profile-photo-area">
            <div className="photo-frame">
              <img
                src="/profile.jpg"
                alt="Pallabi Barik"
                className="profile-photo"
              />
            </div>

            <div className="smile-sticker">☺</div>
            <div className="star-sticker">✦</div>
          </div>

          {/* Introduction */}
          <div className="intro-area">

            <h1 className="hello-heading">
              Hello! <span>✦</span>
            </h1>

            <div className="intro-cloud">
              <p>
                Hello! I'm Pallabi Barik, a passionate MERN Stack
                Developer with a Master's degree in Computer
                Applications. I enjoy creating modern, responsive
                and user-friendly web applications using React,
                JavaScript and other web technologies.
              </p>

              <p>
                I love learning new technologies, solving problems
                and turning creative ideas into meaningful digital
                experiences. I'm looking forward to starting my
                professional journey as a developer.
              </p>
            </div>

          </div>
        </div>

        {/* About and Contact */}
        <div className="about-details">

          {/* About Me */}
          <div className="detail-column">

            <h2 className="section-heading green-heading">
              About Me
            </h2>

            <div className="detail-row">
              <span className="detail-icon">🎓</span>
              <span className="detail-label">Education</span>
              <span className="detail-value">
                Master of Computer Applications
              </span>
            </div>

            <div className="detail-row">
              <span className="detail-icon">🏫</span>
              <span className="detail-label">College</span>
              <span className="detail-value">
                College of IT and Management Education
              </span>
            </div>

            <div className="detail-row">
              <span className="detail-icon">📅</span>
              <span className="detail-label">Year</span>
              <span className="detail-value">2024</span>
            </div>

            <div className="detail-row">
              <span className="detail-icon">💻</span>
              <span className="detail-label">Role</span>
              <span className="detail-value">
                MERN Stack Developer
              </span>
            </div>

          </div>

          {/* Contact */}
          <div className="detail-column">

            <h2 className="section-heading purple-heading">
              Let's Connect
            </h2>

            <a
              href="https://github.com/pallabibarik44-pallabi"
              target="_blank"
              rel="noreferrer"
              className="contact-row"
            >
              <span className="contact-icon">🐙</span>
              <span>GitHub Profile ↗</span>
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="contact-row"
            >
              <span className="contact-icon">💼</span>
              <span>LinkedIn ↗</span>
            </a>

            <a
              href="mailto:pallabibarik44@gmail.com"
              className="contact-row"
            >
              <span className="contact-icon">✉️</span>
              <span>pallabibarik44@gmail.com</span>
            </a>

            <div className="contact-row">
              <span className="contact-icon">🚀</span>
              <span>Open to Developer Opportunities</span>
            </div>

          </div>

        </div>

      </div>

      {/* Bottom decorations */}
      <div className="about-decoration bottom-decoration">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>

    </section>
  );
}

export default About;
