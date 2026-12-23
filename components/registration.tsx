'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/reveal'
import { cn } from '@/lib/utils'

type Fields = { name: string; email: string; phone: string }
type Errors = Partial<Record<keyof Fields, string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^\+?[\d\s\-()]+$/

function validate(values: Fields): Errors {
  const errors: Errors = {}
  const name = values.name.trim()
  if (!name) errors.name = 'Please enter your full name.'
  else if (name.length < 2) errors.name = 'Name must be at least 2 characters.'

  const email = values.email.trim()
  if (!email) errors.email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(email)) errors.email = 'Enter a valid email, like name@example.com.'

  const phone = values.phone.trim()
  const digits = phone.replace(/\D/g, '')
  if (!phone) errors.phone = 'Please enter your phone number.'
  else if (!PHONE_RE.test(phone) || digits.length < 10 || digits.length > 15)
    errors.phone = 'Enter a valid phone number with 10–15 digits.'

  return errors
}

const fieldConfig: {
  id: keyof Fields
  label: string
  type: string
  autoComplete: string
  placeholder: string
  inputMode?: 'email' | 'tel' | 'text'
}[] = [
  { id: 'name', label: 'Full Name', type: 'text', autoComplete: 'name', placeholder: 'Your full name' },
  {
    id: 'email',
    label: 'Email Address',
    type: 'email',
    autoComplete: 'email',
    placeholder: 'name@example.com',
    inputMode: 'email',
  },
  {
    id: 'phone',
    label: 'Phone Number',
    type: 'tel',
    autoComplete: 'tel',
    placeholder: '+91 98765 43210',
    inputMode: 'tel',
  },
]

export function Registration() {
  const [values, setValues] = useState<Fields>({ name: '', email: '', phone: '' })
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({})
  const [submitted, setSubmitted] = useState(false)
  const [success, setSuccess] = useState(false)

  const errors = validate(values)
  const visibleError = (key: keyof Fields) =>
    (touched[key] || submitted) && errors[key] ? errors[key] : undefined

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
    const result = validate(values)
    const firstInvalid = (Object.keys(result) as (keyof Fields)[])[0]
    if (firstInvalid) {
      document.getElementById(`field-${firstInvalid}`)?.focus()
      return
    }
    setSuccess(true)
  }

  function reset() {
    setValues({ name: '', email: '', phone: '' })
    setTouched({})
    setSubmitted(false)
    setSuccess(false)
  }

  return (
    <section id="register" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="Registration"
            title="Start Your Coding Journey Today."
            description="Begin with Python fundamentals in Week 1 and build toward DSA from Week 13 — one consistent day at a time."
          />
          <Reveal className="hidden flex-col gap-3 lg:flex">
            {['12 weeks of structured Python', 'Daily coding practice', 'DSA from Week 13'].map(
              (t) => (
                <p key={t} className="flex items-center gap-3 text-foreground">
                  <CheckCircle2 className="size-5 text-primary" aria-hidden />
                  {t}
                </p>
              ),
            )}
          </Reveal>
        </div>

        <Reveal className="relative rounded-3xl border border-border bg-card p-6 shadow-2xl shadow-primary/10 sm:p-8">
          <AnimatePresence mode="wait" initial={false}>
            {success ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                role="status"
                className="flex flex-col items-center gap-5 py-10 text-center"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }}
                  className="flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                >
                  <CheckCircle2 className="size-8" aria-hidden />
                </motion.span>
                <p className="max-w-sm text-balance text-xl font-semibold leading-snug text-foreground">
                  {"You're on your way! Your registration has been received successfully."}
                </p>
                <button
                  type="button"
                  onClick={reset}
                  className="min-h-11 rounded-full px-4 text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-primary"
                >
                  Register another person
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                noValidate
                onSubmit={handleSubmit}
                className="flex flex-col gap-5"
                aria-label="Course registration"
              >
                {fieldConfig.map((f) => {
                  const err = visibleError(f.id)
                  return (
                    <div key={f.id} className="flex flex-col gap-2">
                      <label htmlFor={`field-${f.id}`} className="text-sm font-medium text-foreground">
                        {f.label}{' '}
                        <span className="text-primary" aria-hidden>
                          *
                        </span>
                      </label>
                      <input
                        id={`field-${f.id}`}
                        name={f.id}
                        type={f.type}
                        inputMode={f.inputMode}
                        autoComplete={f.autoComplete}
                        placeholder={f.placeholder}
                        required
                        aria-required
                        aria-invalid={Boolean(err)}
                        aria-describedby={err ? `error-${f.id}` : undefined}
                        value={values[f.id]}
                        onChange={(e) => setValues((v) => ({ ...v, [f.id]: e.target.value }))}
                        onBlur={() => setTouched((t) => ({ ...t, [f.id]: true }))}
                        className={cn(
                          'min-h-12 rounded-xl border bg-background px-4 text-base text-foreground placeholder:text-muted-foreground/70 transition-shadow focus-visible:outline-none focus-visible:ring-4',
                          err
                            ? 'border-destructive focus-visible:ring-destructive/15'
                            : 'border-input focus-visible:border-primary focus-visible:ring-primary/15',
                        )}
                      />
                      <AnimatePresence initial={false}>
                        {err ? (
                          <motion.p
                            id={`error-${f.id}`}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="flex items-center gap-1.5 overflow-hidden text-sm text-destructive"
                          >
                            <AlertCircle className="size-4 shrink-0" aria-hidden />
                            {err}
                          </motion.p>
                        ) : null}
                      </AnimatePresence>
                    </div>
                  )
                })}

                <motion.button
                  type="submit"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="group mt-2 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Join the Course
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-1"
                    aria-hidden
                  />
                </motion.button>
                <p className="text-center text-xs text-muted-foreground">All fields are required.</p>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  )
}
