'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { X } from 'lucide-react'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { FlowButton } from '@/components/ui/flow-button'
import { T, dict, useLang } from '@/lib/i18n'

interface EmailFormProps {
  source: 'entwurf-hero' | 'entwurf-cta'
}

type Status = 'idle' | 'loading' | 'success' | 'error' | 'duplicate'

const CLOSE_AFTER_SUCCESS_MS = 2000

/**
 * The call to action and its request dialog. The dialog renders outside
 * .studio, so it takes palette and face from the :root tokens (globals.css).
 */
export function EmailForm({ source }: EmailFormProps) {
  const t = dict[useLang()]
  const id = useId()
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [email, setEmail] = useState('')
  const [emailConfirm, setEmailConfirm] = useState('')
  const [emailMismatch, setEmailMismatch] = useState(false)
  const [mismatchCount, setMismatchCount] = useState(0)
  const [status, setStatus] = useState<Status>('idle')
  const nameRef = useRef<HTMLInputElement | null>(null)
  const confirmRef = useRef<HTMLInputElement | null>(null)
  const resultRef = useRef<HTMLDivElement | null>(null)
  const closeTimer = useRef(0)

  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  // The form (and the focused button) is replaced by the result: move focus to it.
  useEffect(() => {
    if (status === 'success' || status === 'duplicate') resultRef.current?.focus()
  }, [status])

  function handleOpenChange(newOpen: boolean) {
    window.clearTimeout(closeTimer.current)
    setOpen(newOpen)
    if (newOpen) {
      setName('')
      setCompany('')
      setEmail('')
      setEmailConfirm('')
      setEmailMismatch(false)
      setStatus('idle')
    }
  }

  function handleConfirmBlur() {
    setEmailMismatch(Boolean(emailConfirm) && emailConfirm !== email)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (status === 'loading') return

    if (email !== emailConfirm) {
      setEmailMismatch(true)
      setMismatchCount((n) => n + 1)
      confirmRef.current?.focus()
      return
    }

    setStatus('loading')

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, company, email, source }),
      })

      const data = await res.json()

      if (!res.ok) {
        setStatus('error')
        return
      }

      if (data.message === 'Already registered!') {
        setStatus('duplicate')
      } else {
        setStatus('success')
        closeTimer.current = window.setTimeout(() => setOpen(false), CLOSE_AFTER_SUCCESS_MS)
      }
    } catch {
      setStatus('error')
    }
  }

  const loading = status === 'loading'
  const labelClass = 'mb-1.5 block text-sm font-medium text-[var(--st-ink)]'
  const inputClass =
    'w-full min-h-12 rounded-lg border border-[var(--st-mute)]/70 bg-[var(--st-surface)] px-4 py-3 text-base text-[var(--st-ink)] placeholder:text-[var(--st-mute)]/90 transition-colors duration-200 hover:border-[var(--st-mute)] focus-visible:border-[var(--st-ink)] aria-[invalid=true]:border-[var(--st-error)]'

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <FlowButton tone="dark" size="lg" onClick={() => handleOpenChange(true)}>
        <T k="cta" />
      </FlowButton>

      <DialogContent
        showCloseButton={false}
        initialFocus={nameRef}
        overlayClassName="bg-[var(--st-ink)]/45"
        className="studio-dialog max-h-[calc(100dvh-2rem)] gap-0 overflow-y-auto rounded-2xl bg-[var(--st-surface)] p-6 text-[var(--st-ink)] shadow-[0_40px_90px_-30px_rgba(3,8,30,0.6)] ring-[var(--st-line)] sm:max-w-md"
      >
        <DialogClose
          aria-label={t.formClose}
          className="absolute right-2 top-2 flex size-11 cursor-pointer items-center justify-center rounded-full text-[var(--st-mute)] transition-colors duration-200 hover:bg-[var(--st-ink)]/8 hover:text-[var(--st-ink)]"
        >
          <X size={20} aria-hidden />
        </DialogClose>

        {status === 'success' || status === 'duplicate' ? (
          <div ref={resultRef} tabIndex={-1} className="px-2 py-8 text-center outline-none">
            <DialogTitle className="sr-only">{t.formTitle}</DialogTitle>
            {status === 'success' && (
              <span className="st-check mx-auto mb-5 flex size-14 items-center justify-center rounded-full bg-[var(--st-ink)] text-white">
                <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </span>
            )}
            <p role="status" className="text-lg font-medium leading-snug text-[var(--st-ink)]">
              {status === 'success' ? t.formSuccess : t.formDuplicate}
            </p>
            {status === 'duplicate' && (
              <DialogClose className="mt-6 inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full bg-[var(--st-ink)] px-6 text-base font-medium text-white transition-transform duration-200 active:scale-[0.97] motion-reduce:active:scale-100">
                {t.formClose}
              </DialogClose>
            )}
          </div>
        ) : (
          <>
            <DialogHeader className="pe-10">
              <DialogTitle className="text-2xl font-medium leading-tight text-[var(--st-ink)]">{t.formTitle}</DialogTitle>
              <DialogDescription className="text-base leading-relaxed text-[var(--st-mute)]">
                {t.formText}
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} aria-busy={loading} className="mt-6 space-y-4">
              <div>
                <label htmlFor={`${id}-name`} className={labelClass}>{t.formName}</label>
                <input
                  ref={nameRef}
                  id={`${id}-name`}
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.formNamePh}
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor={`${id}-company`} className={labelClass}>{t.formCompany}</label>
                <input
                  id={`${id}-company`}
                  type="text"
                  autoComplete="organization"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder={t.formCompanyPh}
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor={`${id}-email`} className={labelClass}>{t.formEmail}</label>
                <input
                  id={`${id}-email`}
                  type="email"
                  autoComplete="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (emailMismatch) setEmailMismatch(false)
                  }}
                  placeholder={t.formEmailPh}
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor={`${id}-confirm`} className={labelClass}>{t.formConfirm}</label>
                <input
                  ref={confirmRef}
                  id={`${id}-confirm`}
                  type="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  value={emailConfirm}
                  onChange={(e) => {
                    setEmailConfirm(e.target.value)
                    if (emailMismatch) setEmailMismatch(false)
                  }}
                  onBlur={handleConfirmBlur}
                  placeholder={t.formConfirmPh}
                  required
                  aria-invalid={emailMismatch}
                  aria-describedby={emailMismatch ? `${id}-mismatch` : undefined}
                  className={inputClass}
                />
                {emailMismatch && (
                  <p key={mismatchCount} id={`${id}-mismatch`} role="alert" className="st-shake mt-1.5 text-sm font-medium text-[var(--st-error)]">
                    {t.formMismatch}
                  </p>
                )}
              </div>

              {/* Stays enabled while the form is incomplete, so the browser can
                  point at the field that is missing. Only a running request
                  blocks it, and the button keeps its size meanwhile. */}
              <button
                type="submit"
                aria-disabled={loading}
                className="mt-2 flex min-h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[var(--st-ink)] px-6 py-3 text-base font-medium text-white transition-[transform,opacity] duration-200 hover:opacity-90 active:scale-[0.98] aria-disabled:cursor-wait aria-disabled:opacity-80 motion-reduce:active:scale-100"
              >
                {loading && <span aria-hidden className="st-spinner" />}
                {loading ? t.formSending : t.formSubmit}
              </button>

              {status === 'error' && (
                <p role="alert" className="text-center text-sm font-medium text-[var(--st-error)]">{t.formError}</p>
              )}
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
