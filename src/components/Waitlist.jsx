import { useState } from 'react'
import content from '../content.js'

const STORAGE_KEY = 'nextdraft-waitlist'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readWaitlist() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === null) return { emails: [], readFailed: false }

    const parsed = JSON.parse(stored)
    if (!Array.isArray(parsed)) return { emails: [], readFailed: true }

    const emails = [...new Set(
      parsed
        .filter((value) => typeof value === 'string')
        .map((value) => value.trim().toLowerCase())
        .filter(Boolean),
    )]

    return { emails, readFailed: false }
  } catch {
    return { emails: [], readFailed: true }
  }
}

function Waitlist() {
  const copy = content.waitlist
  const [waitlist, setWaitlist] = useState(readWaitlist)
  const [email, setEmail] = useState('')
  const [feedback, setFeedback] = useState(() => (
    waitlist.readFailed ? copy.storageError : ''
  ))
  const [feedbackType, setFeedbackType] = useState(() => (
    waitlist.readFailed ? 'error' : ''
  ))

  function handleSubmit(event) {
    event.preventDefault()

    const normalizedEmail = email.trim().toLowerCase()
    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setFeedback(copy.error)
      setFeedbackType('validation-error')
      return
    }

    const stored = readWaitlist()
    setWaitlist(stored)
    if (stored.readFailed) {
      setFeedback(copy.storageError)
      setFeedbackType('error')
      return
    }

    if (stored.emails.includes(normalizedEmail)) {
      setFeedback(copy.duplicate)
      setFeedbackType('status')
      return
    }

    const updatedEmails = [...stored.emails, normalizedEmail]
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEmails))
      setWaitlist({ emails: updatedEmails, readFailed: false })
      setEmail('')
      setFeedback(copy.done)
      setFeedbackType('success')
    } catch {
      setFeedback(copy.storageError)
      setFeedbackType('error')
    }
  }

  return (
    <section className="waitlist-section" id={copy.id}>
      <div className="signup-inner page-width">
        <div className="signup-decoration" aria-hidden="true"><span>ND</span><i /><i /><i /></div>
        <div className="signup-copy">
          <h2>{copy.heading}</h2>
          <p className="waitlist-description">{copy.description}</p>
          <form className="waitlist-form" noValidate onSubmit={handleSubmit}>
            <label htmlFor="waitlist-email">{copy.emailLabel}</label>
            <div className="waitlist-form-row">
              <input
                id="waitlist-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                placeholder={copy.emailPlaceholder}
                aria-invalid={feedbackType === 'validation-error'}
                aria-describedby="waitlist-feedback waitlist-count"
                onChange={(event) => {
                  setEmail(event.target.value)
                  setFeedback('')
                  setFeedbackType('')
                }}
              />
              <button className="button button-primary" type="submit">{copy.submit}</button>
            </div>
          </form>
          <p
            className={`waitlist-feedback${feedbackType ? ` is-${feedbackType}` : ''}`}
            id="waitlist-feedback"
            role={feedbackType.includes('error') ? 'alert' : 'status'}
            aria-live="polite"
          >
            {feedback}
          </p>
          <p className="waitlist-count" id="waitlist-count">
            {copy.count.replace('{count}', String(waitlist.emails.length))}
          </p>
          <small className="waitlist-note">{copy.privacyNotice}</small>
        </div>
      </div>
    </section>
  )
}

export default Waitlist
