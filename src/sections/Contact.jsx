import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { SITE, EMAILJS } from "../constants/data";
import SectionHeading from "../components/ui/SectionHeading";
import MagneticButton from "../components/ui/MagneticButton";
import { fadeUp, staggerContainer } from "../animations/variants";

const inputClass =
  "w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#ff4d00]/50 transition-colors duration-300 backdrop-blur-md";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      if (EMAILJS.serviceId === "YOUR_SERVICE_ID") {
        await new Promise((r) => setTimeout(r, 1000));
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
        return;
      }

      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
          to_email: SITE.email,
        },
        EMAILJS.publicKey
      );
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 px-6 md:px-12 lg:px-16">
      <SectionHeading
        tag="Contact"
        title="Transmit Signal"
        subtitle="Have a project, internship opportunity, or collaboration in mind? Reach out."
      />

      <motion.div
        className="grid lg:grid-cols-2 gap-12 max-w-5xl"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <motion.div variants={fadeUp} custom={0}>
          <p className="text-gray-400 mb-6 leading-relaxed">
            I&apos;m always open to discussing AI engineering roles, hackathons, and innovative
            product ideas. Drop a message and I&apos;ll respond within 24 hours.
          </p>
          <a
            href={`mailto:${SITE.email}`}
            className="text-[#ff4d00] font-medium hover:underline"
          >
            {SITE.email}
          </a>
        </motion.div>

        <motion.form variants={fadeUp} custom={1} onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            value={form.name}
            onChange={handleChange}
            className={inputClass}
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            value={form.email}
            onChange={handleChange}
            className={inputClass}
          />
          <textarea
            name="message"
            placeholder="Your Message"
            required
            rows={5}
            value={form.message}
            onChange={handleChange}
            className={`${inputClass} resize-none`}
          />
          <MagneticButton
            type="submit"
            variant="primary"
            className="w-full md:w-auto"
          >
            {status === "sending" ? "Transmitting..." : "Send Message"}
          </MagneticButton>
          {status === "success" && (
            <p className="text-green-400 text-sm">Message sent successfully!</p>
          )}
          {status === "error" && (
            <p className="text-red-400 text-sm">Failed to send. Please email directly.</p>
          )}
          {EMAILJS.serviceId === "YOUR_SERVICE_ID" && status !== "success" && (
            <p className="text-white/30 text-xs">
              Configure EmailJS keys in src/constants/data.js for live delivery.
            </p>
          )}
        </motion.form>
      </motion.div>
    </section>
  );
}
