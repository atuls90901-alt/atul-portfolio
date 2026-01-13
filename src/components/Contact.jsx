import { motion } from "framer-motion"
import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa"
import emailjs from "emailjs-com"
import { useRef, useState } from "react"

export default function Contact() {
  const form = useRef()
  const [success, setSuccess] = useState(false)

  const sendEmail = (e) => {
    e.preventDefault()

    emailjs
      .sendForm(
        "service_0dc4wtx",
        "template_kxf6s12",
        form.current,
        "0A0bbyB1l3I0WN5HK"
      )
      .then(
        () => {
          setSuccess(true)
          form.current.reset()
          setTimeout(() => setSuccess(false), 4000)
        },
        () => {
          alert("Something went wrong 😢")
        }
      )
  }

  return (
    <section id="contact" className="max-w-6xl mx-auto py-24 md:py-32 px-6">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-3xl md:text-4xl font-bold text-center mb-14 md:mb-20"
      >
        Let’s Work Together
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-10 md:gap-16">

        {/* Left Info */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="glass p-6 md:p-10 rounded-2xl text-center md:text-left"
        >
          <h3 className="text-xl md:text-2xl font-semibold mb-4">
            Have a project or job?
          </h3>
          <p className="text-gray-400 mb-6 md:mb-8 text-sm md:text-base">
            I’m open for full-time roles, freelance work, and startup projects.  
            Feel free to reach out — I reply within 24 hours.
          </p>

          <div className="space-y-5">
            <div className="flex items-center justify-center md:justify-start gap-4 text-sm md:text-lg">
              <FaEnvelope className="text-blue-400" />
              <span>atuls90901@gmail.com</span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-4 text-sm md:text-lg">
              <FaLinkedin className="text-blue-400" />
              <span>https://www.linkedin.com/in/atul-c-275510108/</span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-4 text-sm md:text-lg">
              <FaGithub className="text-blue-400" />
              <span>https://github.com/atuls90901-alt</span>
            </div>
          </div>
        </motion.div>

        {/* Form */}
        <motion.form
          ref={form}
          onSubmit={sendEmail}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="glass p-6 md:p-10 rounded-2xl space-y-5"
        >
          {/* Success Message */}
          {success && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 rounded-lg bg-green-500/20 text-green-400 border border-green-500 text-sm"
            >
              ✅ Message sent successfully
            </motion.div>
          )}

          <input
            name="from_name"
            type="text"
            placeholder="Your Name"
            required
            className="w-full p-3 md:p-4 bg-black/40 rounded-lg border border-white/10 focus:outline-none focus:border-blue-500"
          />
          <input
            name="from_email"
            type="email"
            placeholder="Your Email"
            required
            className="w-full p-3 md:p-4 bg-black/40 rounded-lg border border-white/10 focus:outline-none focus:border-blue-500"
          />
          <textarea
            name="message"
            rows="4"
            placeholder="Your Message"
            required
            className="w-full p-3 md:p-4 bg-black/40 rounded-lg border border-white/10 focus:outline-none focus:border-blue-500"
          />

          <button
            type="submit"
            className="w-full py-3 md:py-4 bg-blue-500 rounded-lg hover:bg-blue-600 transition"
          >
            Send Message
          </button>
        </motion.form>

      </div>
    </section>
  )
}
