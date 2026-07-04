import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'
import { personalInfo } from './data/portfolio'
import { fadeInUp } from './motionVariants'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Name is required'
    if (!form.email.trim()) next.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) next.email = 'Invalid email'
    if (!form.subject.trim()) next.subject = 'Subject is required'
    if (!form.message.trim()) next.message = 'Message is required'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`From: ${form.name} (${form.email})\n\n${form.message}`)}`
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-24">
      <motion.h2
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mb-12 text-center text-3xl font-bold"
      >
        Get In <span className="text-[#38BDF8]">Touch</span>
      </motion.h2>
      <div className="grid gap-12 lg:grid-cols-2">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-6"
        >
          <div className="flex items-center gap-4">
            <FaEnvelope className="text-[#38BDF8]" size={20} />
            <a href={`mailto:${personalInfo.email}`} className="text-gray-300 hover:text-[#38BDF8]">
              {personalInfo.email}
            </a>
          </div>
          {personalInfo.phones.map((phone) => (
            <div key={phone} className="flex items-center gap-4">
              <FaPhone className="text-[#38BDF8]" size={20} />
              <span className="text-gray-300">{phone}</span>
            </div>
          ))}
          <div className="flex items-center gap-4">
            <FaMapMarkerAlt className="text-[#38BDF8]" size={20} />
            <span className="text-gray-300">{personalInfo.location}</span>
          </div>
        </motion.div>

        <motion.form
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={1}
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          {['name', 'email', 'subject'].map((field) => (
            <div key={field}>
              <input
                type={field === 'email' ? 'email' : 'text'}
                name={field}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                value={form[field]}
                onChange={handleChange}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-[#38BDF8]"
              />
              {errors[field] && <p className="mt-1 text-sm text-red-400">{errors[field]}</p>}
            </div>
          ))}
          <div>
            <textarea
              name="message"
              rows={5}
              placeholder="Message"
              value={form.message}
              onChange={handleChange}
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-[#38BDF8]"
            />
            {errors.message && <p className="mt-1 text-sm text-red-400">{errors.message}</p>}
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-[#2563EB] py-3 font-semibold transition hover:bg-[#1d4ed8]"
          >
            Send Message
          </button>
        </motion.form>
      </div>
    </div>
  )
}
