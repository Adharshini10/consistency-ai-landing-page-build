'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { SectionHeading, fadeUp, stagger } from '@/components/reveal'
import { cn } from '@/lib/utils'

const faqs = [
  {
    q: 'What is Consistency.AI?',
    a: 'Consistency.AI is a structured coding-learning program focused on Python, problem-solving and Data Structures & Algorithms, built around regular coding practice and continuous improvement.',
  },
  {
    q: 'How long is the Python learning phase?',
    a: 'The Python phase runs for 12 weeks — Days 1 to 84 — moving from fundamentals and syntax through OOP, modules, advanced concepts and revision.',
  },
  {
    q: 'When does DSA start?',
    a: 'DSA starts in Week 13, after you complete the Python foundation. From there you move into Data Structures & Algorithms and structured problem-solving practice.',
  },
  {
    q: 'What is the weekly learning schedule?',
    a: 'Monday to Friday are for learning and coding practice, Saturday is Interview Preparation Day, and Sunday is for aptitude practice.',
  },
  {
    q: 'Do I need prior Python knowledge?',
    a: 'The Python phase begins with Python Fundamentals and Syntax in Weeks 1–2, so the curriculum starts from the basics.',
  },
  {
    q: 'How can I join the course?',
    a: 'Fill in the registration form on this page with your full name, email address and phone number, then select “Join the Course”.',
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="bg-card py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <SectionHeading
          eyebrow="06 — Before you begin"
          title="A few things to know before you take the first step."
          description="Straight answers about the program structure, the weekly routine, and how to join."
        />

        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger}
          className="flex flex-col gap-3"
        >
          {faqs.map((item, i) => {
            const isOpen = open === i
            const panelId = `faq-panel-${i}`
            const buttonId = `faq-button-${i}`
            return (
              <motion.li
                key={item.q}
                variants={fadeUp}
                className={cn(
                  'rounded-2xl border transition-colors duration-300',
                  isOpen ? 'border-primary/30 bg-background' : 'border-border bg-card',
                )}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex min-h-14 w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left text-base font-semibold text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-lg"
                  >
                    {item.q}
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25 }}
                      className={cn(
                        'flex size-8 shrink-0 items-center justify-center rounded-full transition-colors',
                        isOpen ? 'bg-primary text-primary-foreground' : 'bg-primary/10 text-primary',
                      )}
                      aria-hidden
                    >
                      <Plus className="size-4" />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 leading-relaxed text-muted-foreground">{item.a}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </motion.li>
            )
          })}
        </motion.ul>
      </div>
    </section>
  )
}
