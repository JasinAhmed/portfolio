import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { email } from '../data'
import { useHasJs } from '../hooks'
import './Contact.css'

const maxMessageLength = 5000

export default function Contact() {
  const hasJs = useHasJs()
  const [status, setStatus] = useState('idle')
  const [isCopied, setIsCopied] = useState(false)
  const [messageLength, setMessageLength] = useState(0)
  const [sender, setSender] = useState(null)
  const statusRef = useRef(null)
  const isSending = status === 'sending'

  // Ik verplaats de focus naar het resultaat na het versturen.
  useEffect(() => {
    if (status === 'success' || status === 'error') {
      statusRef.current?.focus()
    }
  }, [status])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setIsCopied(true)
      setTimeout(() => setIsCopied(false), 3000)
    } catch {
      setIsCopied(false)
    }
  }

  // Het formulier komt terug en de focus gaat naar het eerste veld.
  function startOver() {
    flushSync(() => setStatus('idle'))
    document.getElementById('contact-name')?.focus()
  }

  // Zonder JavaScript verstuurt de browser het formulier zelf naar FormSubmit.
  // Met JavaScript verstuur ik het op de achtergrond en blijf je op deze pagina.
  async function handleSubmit(event) {
    event.preventDefault()

    if (isSending) return

    const formData = new FormData(event.currentTarget)
    setStatus('sending')

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${email}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      })
      const result = await response.json()

      // FormSubmit geeft success als tekst ("true") terug.
      if (!response.ok || String(result.success) !== 'true') {
        throw new Error('Form submission failed')
      }

      // Ik onthoud wie het stuurde, zodat het bedankje persoonlijk is.
      setSender({
        firstName: formData.get('name').trim().split(' ')[0],
        email: formData.get('email'),
      })
      setMessageLength(0)
      setStatus('success')
    } catch {
      // Bij een fout blijven de ingevulde gegevens staan.
      setStatus('error')
    }
  }

  return (
    <section className="contact">
      <h1>Contact</h1>

      <p>
        Have an internship opportunity or a question about my work?
        Leave a message and I’ll get back to you by email.
      </p>

      <p>
        <a href={`mailto:${email}`}>{email}</a>

        {/* Kopiëren kan alleen met JavaScript, dus de knop komt er pas dan bij. */}
        {hasJs && 'clipboard' in navigator && (
          <>
            <button type="button" onClick={copyEmail} data-magnetic>Copy</button>
            <output>{isCopied && 'Copied to clipboard'}</output>
          </>
        )}
      </p>

      {/* Na het versturen vervangt een bedankje het formulier. */}
      {status === 'success' ? (
        <section>
          {/* Een vinkje dat zichzelf tekent. Decoratief, zonder titel. */}
          <svg viewBox="0 0 120 90" width="72" height="54">
            <path d="M8 50c12 6 22 18 30 32C52 54 78 24 112 8" pathLength="1" />
          </svg>

          <h2 ref={statusRef} tabIndex={-1}>
            Thanks, {sender.firstName}.
          </h2>

          <p>
            Your message is on its way to my inbox.
            I’ll reply to <strong>{sender.email}</strong> as soon as I can.
          </p>

          <button type="button" onClick={startOver}>
            Send another message
          </button>
        </section>
      ) : (
      /* FormSubmit stuurt elk bericht door naar mijn e-mail. */
      <form
        method="POST"
        action={`https://formsubmit.co/${email}`}
        onSubmit={handleSubmit}
      >
        <input type="hidden" name="_subject" value="New message from your portfolio" />
        <input type="hidden" name="_template" value="table" />

        {/* Dit verborgen veld vangt spambots: mensen laten het leeg. */}
        <p hidden>
          <label>
            Leave this field empty
            <input name="_honey" />
          </label>
        </p>

        <p>All fields are required.</p>

        <p>
          <label htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={100}
            required
          />
          <small>Please fill in your name.</small>
        </p>

        <p>
          <label htmlFor="contact-email">Email address</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
          />
          <small>Please fill in an email address, like name@example.com.</small>
        </p>

        <p>
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            maxLength={maxMessageLength}
            required
            onInput={(event) => setMessageLength(event.currentTarget.value.length)}
          />
          <small>Please write a message.</small>
          {hasJs && <small>{messageLength} / {maxMessageLength}</small>}
        </p>

        <button type="submit" disabled={isSending}>
          {isSending ? 'Sending' : 'Send message'}
        </button>

        {status === 'error' && (
          <p ref={statusRef} tabIndex={-1}>
            <strong>Not sent.</strong> Your details are still here.
            Try again or email me at <a href={`mailto:${email}`}>{email}</a>.
          </p>
        )}
      </form>
      )}
    </section>
  )
}
