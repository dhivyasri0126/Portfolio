import { useEffect, useState } from "react";
import { FaGithub, FaLinkedin, FaCode } from "react-icons/fa6";
import { profile } from "../data/profile";

const socialLinks = [
  { icon: <FaGithub />, label: "GitHub", href: profile.socials.github },
  { icon: <FaLinkedin />, label: "LinkedIn", href: profile.socials.linkedin },
  { icon: <FaCode />, label: "LeetCode", href: profile.socials.leetcode },
];

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("sent") === "1") {
      setStatus("Thanks! Your message has been sent.");
    }
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    if (!formData.name.trim() || !formData.message.trim()) {
      setStatus("Please add your name and a short message before sending.");
      return;
    }

    setIsSubmitting(true);
    setStatus("Sending your message...");
  };

  return (
    <section id="contact" className="section-shell">
      <div className="section-heading">
        <span className="section-tag">Contact</span>
        <h2>Let&apos;s Connect</h2>
      </div>

      <div className="contact-layout connect-layout">
        <div className="glass-card contact-form-card connect-card">
          <div className="connect-actions">
            {socialLinks.map((item) => (
              <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" className="btn btn-secondary social-connect-btn">
                {item.icon} {item.label}
              </a>
            ))}
            <a href={`mailto:${profile.contactEmail}`} className="btn btn-secondary social-connect-btn">
              Mail Me
            </a>
            <a href={profile.resume} download="Dhivyasri_M.pdf" className="btn btn-primary">Download Resume</a>
          </div>

          <form
            className="contact-form"
            action="https://formsubmit.co/dhivyasri0126@gmail.com"
            method="POST"
            onSubmit={handleSubmit}
          >
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_subject" value="New Portfolio Inquiry" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_next" value={`${window.location.origin}${window.location.pathname}?sent=1`} />

            <div className="contact-form-row">
              <label>
                Name
                <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Your name" required />
              </label>
              <label>
                Email
                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Your email" />
              </label>
            </div>

            <label>
              Message
              <textarea name="message" value={formData.message} onChange={handleChange} rows="5" placeholder="Write your message here..." required />
            </label>

            <button type="submit" className="btn btn-primary contact-submit-btn" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Send Mail"}
            </button>

            {status ? <p className="form-status">{status}</p> : null}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;