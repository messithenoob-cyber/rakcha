import { useState, type FormEvent } from 'react'
import { useAuth } from '../context/AuthContext'

export function UsernameSetupPage() {
  const { completeUsername, signOut } = useAuth()
  const [username, setUsername] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const clean = username.trim()
    if (!/^[\p{L}\p{N}_-]{3,20}$/u.test(clean)) {
      setError('Utilise 3 à 20 lettres, chiffres, tirets ou underscores.')
      return
    }
    setBusy(true)
    setError('')
    try {
      await completeUsername(clean)
    } catch (submitError) {
      setError(submitError instanceof Error && submitError.message === 'USERNAME_TAKEN' ? 'Ce pseudo est déjà pris.' : 'Impossible de réserver ce pseudo.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="tunisia-background min-h-screen px-5 py-8 text-ink sm:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-md flex-col justify-center">
        <img className="mb-6 h-20 w-20 rounded-3xl object-cover" src="/logo.jpg" alt="Rakcha" />
        <p className="eyebrow"></p>
        <h1 className="mt-3 text-4xl font-black leading-none tracking-[-0.05em]">اسمك</h1>
        <p className="mt-4 text-sm leading-6 text-ink/65">باش يكون ظاهر لأصحابك، ولازم يكون اسم مميّز وما يستعملوش حدّ آخر. تنجم تلعب بالاسم هذا في جميع الغرف</p>
        <form className="paper-card mt-7 space-y-4 p-5 sm:p-6" onSubmit={submit}>
          <label className="field-label">
            Pseudo
            <input className="field-input" autoFocus autoComplete="nickname" value={username} onChange={(event) => setUsername(event.target.value)} placeholder="Jalel_7" maxLength={20} required />
          </label>
          {error && <p className="rounded-2xl bg-coral/10 p-3 text-sm leading-5 text-coral" role="alert">{error}</p>}
          <button className="primary-button w-full" type="submit" disabled={busy}>{busy ? 'Réservation…' : 'Réserver mon pseudo'}</button>
          <button className="secondary-button w-full" type="button" onClick={() => void signOut()}>Utiliser un autre compte</button>
        </form>
      </div>
    </main>
  )
}
