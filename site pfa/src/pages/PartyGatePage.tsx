import { useState } from 'react'
import { HomePage } from './HomePage'
import { useNavigate } from '../lib/navigation'

function createInviteCode() {
  return Math.random().toString(36).slice(2, 10).toUpperCase()
}

type GateStep = 'choice' | 'join' | 'created'

export function PartyGatePage() {
  const navigate = useNavigate()
  const [step, setStep] = useState<GateStep>('choice')
  const [inviteCode, setInviteCode] = useState('')
  const [createdCode, setCreatedCode] = useState('')

  function enterGame() {
    window.dispatchEvent(new Event('tounsi-party-gate-complete'))
    navigate('/')
  }

  return (
    <div className="relative min-h-screen">
      <HomePage />
      <div className="fixed inset-0 z-30 grid place-items-center bg-ink/45 px-5 py-8 backdrop-blur-sm">
        <section className="paper-card w-full max-w-sm p-6 shadow-2xl sm:p-7" role="dialog" aria-modal="true" aria-labelledby="party-gate-title">
          {step === 'choice' && (
            <>
              <p className="eyebrow">Bienvenue dans le jeu</p>
              <h1 id="party-gate-title" className="mt-2 text-3xl font-black" dir="rtl">تحب تعمل Party؟</h1>
              <p className="mt-3 text-sm leading-6 text-ink/65" dir="rtl">اختار تعمل party جديدة ولا تدخل بكود الدعوة.</p>
              <div className="mt-6 grid gap-3">
                <button className="primary-button w-full" type="button" onClick={() => { setCreatedCode(createInviteCode()); setStep('created') }}>Créer une party</button>
                <button className="secondary-button w-full" type="button" onClick={() => setStep('join')}>Rejoindre une party</button>
              </div>
            </>
          )}

          {step === 'join' && (
            <>
              <p className="eyebrow">Rejoindre une party</p>
              <h1 id="party-gate-title" className="mt-2 text-3xl font-black">Code d’invitation</h1>
              <p className="mt-3 text-sm leading-6 text-ink/65">Entre le code envoyé par ton ami.</p>
              <form className="mt-6" onSubmit={(event) => { event.preventDefault(); if (inviteCode.trim().length === 8) enterGame() }}>
                <label className="field-label" htmlFor="invite-code">Code
                  <input id="invite-code" className="field-input text-center uppercase tracking-[0.3em]" value={inviteCode} onChange={(event) => setInviteCode(event.target.value.toUpperCase().slice(0, 8))} placeholder="ABCD1234" minLength={8} maxLength={8} required autoFocus />
                </label>
                <button className="primary-button mt-4 w-full" type="submit" disabled={inviteCode.trim().length !== 8}>Entrer dans le jeu</button>
              </form>
              <button className="secondary-button mt-3 w-full" type="button" onClick={() => setStep('choice')}>Retour</button>
            </>
          )}

          {createdCode && (
            <>
              <p className="eyebrow">Party créée</p>
              <h1 id="party-gate-title" className="mt-2 text-3xl font-black">Invite tes amis</h1>
              <p className="mt-3 text-sm leading-6 text-ink/65">Partage ce code, puis entre dans le jeu.</p>
              <div className="mt-6 rounded-2xl border-2 border-dashed border-ink/25 bg-ink/5 px-4 py-5 text-center text-3xl font-black tracking-[0.3em]">{createdCode}</div>
              <button className="primary-button mt-5 w-full" type="button" onClick={enterGame}>Entrer dans le jeu</button>
            </>
          )}
        </section>
      </div>
    </div>
  )
}
