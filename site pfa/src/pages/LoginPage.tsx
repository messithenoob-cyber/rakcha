import { useState, type FormEvent } from 'react'
import { useAuth } from '../context/AuthContext'

function readableError(error: unknown) {
  return error instanceof Error ? error.message : 'Une erreur est survenue.'
}

function isAcceptedEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.com$/i.test(value.trim())
}

const phoneCountries = [
  { code: 'TN', name: 'Tunisie (+216)', dialCode: '+216', digits: 8 },
  { code: 'FR', name: 'France (+33)', dialCode: '+33', digits: 9 },
  { code: 'DZ', name: 'Algérie (+213)', dialCode: '+213', digits: 9 },
  { code: 'MA', name: 'Maroc (+212)', dialCode: '+212', digits: 9 },
  { code: 'US', name: 'États-Unis (+1)', dialCode: '+1', digits: 10 },
  { code: 'CA', name: 'Canada (+1)', dialCode: '+1', digits: 10 },
  { code: 'GB', name: 'Royaume-Uni (+44)', dialCode: '+44', digits: 10 },
  { code: 'DE', name: 'Allemagne (+49)', dialCode: '+49', digits: 10 },
  { code: 'IT', name: 'Italie (+39)', dialCode: '+39', digits: 10 },
  { code: 'ES', name: 'Espagne (+34)', dialCode: '+34', digits: 9 },
  { code: 'PT', name: 'Portugal (+351)', dialCode: '+351', digits: 9 },
  { code: 'BE', name: 'Belgique (+32)', dialCode: '+32', digits: 9 },
  { code: 'CH', name: 'Suisse (+41)', dialCode: '+41', digits: 9 },
  { code: 'NL', name: 'Pays-Bas (+31)', dialCode: '+31', digits: 9 },
  { code: 'SE', name: 'Suède (+46)', dialCode: '+46', digits: 9 },
  { code: 'NO', name: 'Norvège (+47)', dialCode: '+47', digits: 8 },
  { code: 'DK', name: 'Danemark (+45)', dialCode: '+45', digits: 8 },
  { code: 'FI', name: 'Finlande (+358)', dialCode: '+358', digits: 9 },
  { code: 'IE', name: 'Irlande (+353)', dialCode: '+353', digits: 9 },
  { code: 'GR', name: 'Grèce (+30)', dialCode: '+30', digits: 10 },
  { code: 'TR', name: 'Turquie (+90)', dialCode: '+90', digits: 10 },
  { code: 'RU', name: 'Russie (+7)', dialCode: '+7', digits: 10 },
  { code: 'UA', name: 'Ukraine (+380)', dialCode: '+380', digits: 9 },
  { code: 'BR', name: 'Brésil (+55)', dialCode: '+55', digits: 11 },
  { code: 'MX', name: 'Mexique (+52)', dialCode: '+52', digits: 10 },
  { code: 'AR', name: 'Argentine (+54)', dialCode: '+54', digits: 10 },
  { code: 'CL', name: 'Chili (+56)', dialCode: '+56', digits: 9 },
  { code: 'CO', name: 'Colombie (+57)', dialCode: '+57', digits: 10 },
  { code: 'PE', name: 'Pérou (+51)', dialCode: '+51', digits: 9 },
  { code: 'AU', name: 'Australie (+61)', dialCode: '+61', digits: 9 },
  { code: 'NZ', name: 'Nouvelle-Zélande (+64)', dialCode: '+64', digits: 9 },
  { code: 'CN', name: 'Chine (+86)', dialCode: '+86', digits: 11 },
  { code: 'JP', name: 'Japon (+81)', dialCode: '+81', digits: 10 },
  { code: 'KR', name: 'Corée du Sud (+82)', dialCode: '+82', digits: 10 },
  { code: 'IN', name: 'Inde (+91)', dialCode: '+91', digits: 10 },
  { code: 'PK', name: 'Pakistan (+92)', dialCode: '+92', digits: 10 },
  { code: 'BD', name: 'Bangladesh (+880)', dialCode: '+880', digits: 10 },
  { code: 'TH', name: 'Thaïlande (+66)', dialCode: '+66', digits: 9 },
  { code: 'VN', name: 'Vietnam (+84)', dialCode: '+84', digits: 9 },
  { code: 'ID', name: 'Indonésie (+62)', dialCode: '+62', digits: 10 },
  { code: 'MY', name: 'Malaisie (+60)', dialCode: '+60', digits: 9 },
  { code: 'SG', name: 'Singapour (+65)', dialCode: '+65', digits: 8 },
  { code: 'PH', name: 'Philippines (+63)', dialCode: '+63', digits: 10 },
  { code: 'AE', name: 'Émirats arabes unis (+971)', dialCode: '+971', digits: 9 },
  { code: 'SA', name: 'Arabie saoudite (+966)', dialCode: '+966', digits: 9 },
  { code: 'QA', name: 'Qatar (+974)', dialCode: '+974', digits: 8 },
  { code: 'EG', name: 'Égypte (+20)', dialCode: '+20', digits: 10 },
  { code: 'ZA', name: 'Afrique du Sud (+27)', dialCode: '+27', digits: 9 },
  { code: 'NG', name: 'Nigeria (+234)', dialCode: '+234', digits: 10 },
  { code: 'KE', name: 'Kenya (+254)', dialCode: '+254', digits: 9 },
  { code: 'GH', name: 'Ghana (+233)', dialCode: '+233', digits: 9 },
]

export function LoginPage() {
  const { firebaseConfigured, phoneCodeSent, signInEmail, signUpEmail, requestPhoneCode, verifyPhoneCode, enterDemo } = useAuth()
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [method, setMethod] = useState<'email' | 'phone'>('email')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [phone, setPhone] = useState('')
  const [phoneCountry, setPhoneCountry] = useState('TN')
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const selectedCountry = phoneCountries.find((country) => country.code === phoneCountry) ?? phoneCountries[0]

  function acceptedPhone() {
    return /^\d+$/.test(phone) && phone.length === selectedCountry.digits
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setBusy(true)
    try {
      if (method === 'email') {
        if (!isAcceptedEmail(email)) {
          setError('Utilise une adresse email avec @ et .com.')
          return
        }
        if (mode === 'login') await signInEmail(email, password)
        else await signUpEmail(email, password)
      } else if (phoneCodeSent) {
        await verifyPhoneCode(code)
      } else {
        if (!acceptedPhone()) {
          setError(`Le numéro doit contenir exactement ${selectedCountry.digits} chiffres pour ${selectedCountry.name}.`)
          return
        }
        await requestPhoneCode(`${selectedCountry.dialCode}${phone}`)
      }
    } catch (submitError) {
      setError(readableError(submitError))
    } finally {
      setBusy(false)
    }
  }

  async function demoLogin() {
    setBusy(true)
    setError('')
    try {
      if (method === 'email' && !isAcceptedEmail(email)) {
        setError('Utilise une adresse email avec @ et .com.')
        return
      }
      if (method === 'phone' && !acceptedPhone()) {
        setError(`Le numéro doit contenir exactement ${selectedCountry.digits} chiffres pour ${selectedCountry.name}.`)
        return
      }
      await enterDemo()
    } catch (demoError) {
      setError(readableError(demoError))
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="tunisia-background min-h-screen px-5 py-8 text-ink sm:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-md flex-col justify-center">
        <div className="mb-8">
          <div className="mb-6 flex items-center gap-3">
            <img className="h-16 w-16 rounded-3xl object-cover" src="/logo.jpg" alt="Rakcha" />
            <div>
              <p className="font-black tracking-tight">RAKCHA</p>
              <p className="text-xs text-ink/55">jaw yabde lena</p>
            </div>
          </div>
          <h1 className="mt-3 text-4xl font-black leading-[0.95] tracking-[-0.05em] sm:text-5xl" dir="rtl">نلعبوا</h1>
          <p className="mt-4 max-w-sm text-sm leading-6 text-ink/65" dir="rtl">لمّ صحابك، العبوا بالكروت، تحدّاو بعضكم وجاوبوا على أسئلة ما تتوقّعوش حتى حدّ شنوّة ينجم يقول فيها</p>
        </div>

        {!firebaseConfigured ? (
          <section className="paper-card p-5 sm:p-6">
            <div className="mb-5 grid grid-cols-2 gap-2">
              <button className={method === 'email' ? 'method-active' : 'method'} onClick={() => setMethod('email')} type="button">Email</button>
              <button className={method === 'phone' ? 'method-active' : 'method'} onClick={() => setMethod('phone')} type="button">Téléphone</button>
            </div>
            {error && <p className="mt-4 rounded-2xl bg-coral/10 p-3 text-sm leading-5 text-coral" role="alert">{error}</p>}
            <form onSubmit={(event) => { event.preventDefault(); void demoLogin() }}>
              {method === 'email' ? (
                <label className="field-label">Email
                  <input className="field-input" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Écris n’importe quel email" pattern="[^\s@]+@[^\s@]+\.com" required />
                </label>
              ) : (
                  <label className="field-label">Numéro de téléphone
                    <select className="field-input" value={phoneCountry} onChange={(event) => { setPhoneCountry(event.target.value); setPhone('') }} disabled={phoneCodeSent} aria-label="Choisir le pays">
                      {phoneCountries.map((country) => <option key={country.code} value={country.code}>{country.name}</option>)}
                    </select>
                    <input className="field-input mt-2" type="tel" inputMode="numeric" value={phone} onChange={(event) => setPhone(event.target.value.replace(/\D/g, '').slice(0, selectedCountry.digits))} placeholder={`Numéro local (${selectedCountry.digits} chiffres)`} required disabled={phoneCodeSent} />
                  </label>
              )}
              <button className="primary-button mt-5 w-full" type="submit" disabled={busy}>{busy ? 'Un instant…' : 'MARIHBE'}</button>
            </form>
          </section>
        ) : (
          <section className="paper-card p-5 sm:p-6">
            <div className="mb-5 flex rounded-2xl bg-ink/5 p-1 text-sm font-bold">
              <button className={mode === 'login' ? 'tab-active' : 'tab'} onClick={() => setMode('login')} type="button">Se connecter</button>
              <button className={mode === 'signup' ? 'tab-active' : 'tab'} onClick={() => setMode('signup')} type="button">Créer un compte</button>
            </div>

            <div className="mb-5 grid grid-cols-2 gap-2">
              <button className={method === 'email' ? 'method-active' : 'method'} onClick={() => setMethod('email')} type="button">Email</button>
              <button className={method === 'phone' ? 'method-active' : 'method'} onClick={() => setMethod('phone')} type="button">Téléphone</button>
            </div>

            <form className="space-y-4" onSubmit={submit}>
              {method === 'email' ? (
                <>
                  <label className="field-label">Adresse email<input className="field-input" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="toi@exemple.com" required /></label>
                  <label className="field-label">Mot de passe<input className="field-input" type="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="6 caractères minimum" minLength={6} required /></label>
                </>
              ) : (
                <>
                  <label className="field-label">Numéro de téléphone
                    <select className="field-input" value={phoneCountry} onChange={(event) => { setPhoneCountry(event.target.value); setPhone('') }} disabled={phoneCodeSent} aria-label="Choisir le pays">
                      {phoneCountries.map((country) => <option key={country.code} value={country.code}>{country.name}</option>)}
                    </select>
                    <input className="field-input mt-2" type="tel" inputMode="numeric" autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value.replace(/\D/g, '').slice(0, selectedCountry.digits))} placeholder={`Numéro local (${selectedCountry.digits} chiffres)`} required disabled={phoneCodeSent} />
                  </label>
                  {phoneCodeSent && <label className="field-label">Code reçu par SMS<input className="field-input tracking-[0.35em]" inputMode="numeric" autoComplete="one-time-code" value={code} onChange={(event) => setCode(event.target.value)} placeholder="123456" minLength={6} required /></label>}
                  <div id="recaptcha-container" />
                </>
              )}

              {error && <p className="rounded-2xl bg-coral/10 p-3 text-sm leading-5 text-coral" role="alert">{error}</p>}
              <button className="primary-button w-full" type="submit" disabled={busy}>{busy ? 'Un instant…' : method === 'phone' && !phoneCodeSent ? 'Envoyer le code' : method === 'phone' ? 'Vérifier le code' : mode === 'login' ? 'Entrer dans la partie' : 'Créer mon compte'}</button>
            </form>
          </section>
        )}

      </div>
    </main>
  )
}
