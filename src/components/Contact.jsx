import emailjs from '@emailjs/browser'
import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { Activity, ArrowUpRight, Briefcase, CodeXml, Mail, MapPin, Send } from 'lucide-react'
import { personalInfo } from '../data/personalInfo'
import { getSafeExternalUrl } from '../utils/projectLinks'
import ResumeDownload from './ResumeDownload'

const emailServiceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() || ''
const emailTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim() || ''
const emailPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() || ''
const emailServiceConfigured = Boolean(emailServiceId && emailTemplateId && emailPublicKey)

const initialValues = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
}

const fields = [
  { name: 'fullName', label: 'Full name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email' },
  { name: 'subject', label: 'Subject', type: 'text', autoComplete: 'off' },
]

const socialProfiles = [
  {
    label: 'GitHub',
    description: 'Code and project work',
    url: personalInfo.profiles.github,
    Icon: CodeXml,
  },
  {
    label: 'LinkedIn',
    description: 'Professional profile',
    url: personalInfo.profiles.linkedin,
    Icon: Briefcase,
  },
  {
    label: 'CareerEzi',
    description: 'Coding activity and progress',
    url: personalInfo.profiles.careerEzi,
    Icon: Activity,
  },
]

function validate(values) {
  const nextErrors = {}
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

  if (!values.fullName.trim()) nextErrors.fullName = 'Please enter your full name.'
  if (!values.email.trim()) {
    nextErrors.email = 'Please enter your email address.'
  } else if (!emailPattern.test(values.email.trim())) {
    nextErrors.email = 'Enter a valid email address.'
  }
  if (!values.subject.trim()) nextErrors.subject = 'Please add a subject.'
  if (!values.message.trim()) nextErrors.message = 'Please write a message.'

  return nextErrors
}

function createMailtoUrl(values) {
  const body = [
    `Name: ${values.fullName.trim()}`,
    `Email: ${values.email.trim()}`,
    `Subject: ${values.subject.trim()}`,
    '',
    values.message.trim(),
  ].join('\n')
  const query = new URLSearchParams({ subject: values.subject.trim(), body })

  return `mailto:${personalInfo.email}?${query.toString()}`
}

function SocialProfileCard({ label, description, url, Icon }) {
  const safeUrl = getSafeExternalUrl(url)

  if (!safeUrl) {
    return (
      <div className="contact-profile-card contact-profile-card-disabled" aria-disabled="true">
        <span className="contact-profile-icon"><Icon size={19} /></span>
        <span className="contact-profile-copy">
          <strong>{label}</strong>
          <small>{description} · URL not configured</small>
        </span>
      </div>
    )
  }

  return (
    <a className="contact-profile-card" href={safeUrl} target="_blank" rel="noopener noreferrer">
      <span className="contact-profile-icon"><Icon size={19} /></span>
      <span className="contact-profile-copy">
        <strong>{label}</strong>
        <small>{description}</small>
      </span>
      <ArrowUpRight className="contact-profile-arrow" size={16} />
    </a>
  )
}

function Contact() {
  const reduceMotion = useReducedMotion()
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)
  const [mailtoUrl, setMailtoUrl] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => {
      if (!current[name]) return current
      const nextErrors = { ...current }
      delete nextErrors[name]
      return nextErrors
    })
    setStatus(null)
    setMailtoUrl('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    setStatus(null)
    setMailtoUrl('')

    if (Object.keys(nextErrors).length > 0) return

    const emailDraft = createMailtoUrl(values)
    setMailtoUrl(emailDraft)

    if (!emailServiceConfigured) {
      setStatus({
        type: 'fallback',
        message: 'Email sending is not configured. Open the prefilled draft below to send your message from your email app.',
      })
      return
    }

    setStatus({ type: 'sending', message: 'Sending your message…' })

    try {
      const response = await emailjs.send(
        emailServiceId,
        emailTemplateId,
        {
          to_email: personalInfo.email,
          from_name: values.fullName.trim(),
          reply_to: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        },
        emailPublicKey,
      )

      if (response.status === 200) {
        setStatus({ type: 'success', message: 'Your message was sent successfully.' })
        setMailtoUrl('')
      } else {
        setStatus({
          type: 'error',
          message: 'The email service did not confirm delivery. Use the email draft fallback below.',
        })
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'The email service could not send your message. Use the email draft fallback below.',
      })
    }
  }

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact-heading">
          <div className="section-heading">
            <p className="eyebrow"><span className="eyebrow-line" /> Contact & profiles</p>
            <h2 id="contact-heading">Let&apos;s make <span>something useful.</span></h2>
          </div>
          <p className="contact-intro">
            Have an opportunity, idea or question? Reach out directly or leave a message.
          </p>
        </div>

        <motion.div
          className="contact-layout"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: reduceMotion ? 0 : 0.45 }}
        >
          <aside className="contact-sidebar" aria-label="Contact details and social profiles">
            <a className="contact-email-card" href={`mailto:${personalInfo.email}`}>
              <span className="contact-email-icon"><Mail size={20} /></span>
              <span>
                <small>Email me</small>
                <strong>{personalInfo.email}</strong>
              </span>
              <ArrowUpRight size={17} />
            </a>

            <div className="contact-location-card">
              <span className="contact-location-icon"><MapPin size={19} /></span>
              <span>
                <small>Location</small>
                <strong>{personalInfo.location}</strong>
              </span>
            </div>

            <div className="contact-profile-list">
              <p className="contact-subheading">Find me online</p>
              {socialProfiles.map((profile) => (
                <SocialProfileCard key={profile.label} {...profile} />
              ))}
            </div>

            <div className="resume-card">
              <div className="resume-card-copy">
                <p className="contact-subheading">Resume</p>
                <span>Download a copy of my resume.</span>
              </div>
              <ResumeDownload />
            </div>
          </aside>

          <div className="contact-form-panel">
            <div className="contact-form-heading">
              <span className="contact-form-icon"><Send size={18} /></span>
              <div>
                <h3>Send a message</h3>
                <p>Your details are used only to prepare or send this message.</p>
              </div>
            </div>

            <form className="contact-form" noValidate onSubmit={handleSubmit}>
              <div className="contact-form-grid">
                {fields.map((field) => (
                  <label className="contact-field" key={field.name}>
                    <span>{field.label} <span className="required-mark" aria-hidden="true">*</span></span>
                    <input
                      id={`contact-${field.name}`}
                      name={field.name}
                      type={field.type}
                      autoComplete={field.autoComplete}
                      value={values[field.name]}
                      onChange={handleChange}
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors[field.name])}
                      aria-describedby={errors[field.name] ? `error-${field.name}` : undefined}
                    />
                    {errors[field.name] && (
                      <span className="contact-field-error" id={`error-${field.name}`}>
                        {errors[field.name]}
                      </span>
                    )}
                  </label>
                ))}
                <label className="contact-field contact-field-message">
                  <span>Message <span className="required-mark" aria-hidden="true">*</span></span>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="5"
                    value={values.message}
                    onChange={handleChange}
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                  />
                  {errors.message && (
                    <span className="contact-field-error" id="error-message">{errors.message}</span>
                  )}
                </label>
              </div>

              <button className="button contact-submit" type="submit" disabled={status?.type === 'sending'}>
                {status?.type === 'sending' ? 'Sending…' : 'Submit message'} <Send size={16} />
              </button>

              {status && (
                <p className={`contact-form-status contact-form-status-${status.type}`} role={status.type === 'error' ? 'alert' : 'status'} aria-live={status.type === 'error' ? 'assertive' : 'polite'}>
                  {status.message}
                </p>
              )}
              {mailtoUrl && (
                <a className="contact-mailto-fallback" href={mailtoUrl}>
                  Open email draft <ArrowUpRight size={15} />
                </a>
              )}
              <p className="contact-privacy-note">
                {emailServiceConfigured
                  ? 'Messages are sent through the configured email service; this portfolio does not store them.'
                  : 'No email service is configured, so the form prepares a mailto draft instead of claiming the message was sent.'}
              </p>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
