import { useEffect, useState } from 'react'
import { useNavigate } from '../lib/navigation'
import { useAuth } from '../context/AuthContext'

export type NavSection = 'home' | 'clan' | 'ranking' | 'party'

export function TopNav({ active, rtl, onToggleRtl }: { active: NavSection; rtl: boolean; onToggleRtl: () => void }) {
  const { profile, signOut } = useAuth()
  const navigate = useNavigate()
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('tounsi-dark-mode') === 'true')

  useEffect(() => {
    document.documentElement.classList.toggle('dark-mode', darkMode)
    localStorage.setItem('tounsi-dark-mode', String(darkMode))
  }, [darkMode])

  return (
    <header className="sticky top-0 z-20 border-b border-ink/10 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
        <button className="flex items-center gap-3 text-start" type="button" onClick={() => navigate('/')}>
          <img className="h-11 w-11 rounded-2xl object-cover" src="/logo.jpg" alt="Rakcha" />
          <span>
            <span className="block font-black tracking-tight">RAKCHA</span>
            <span className="block text-xs text-ink/50">MARIHBE BIK</span>
          </span>
        </button>

        <nav className="order-3 flex w-full items-center gap-1 rounded-2xl bg-ink/5 p-1 sm:order-2 sm:w-auto" aria-label="Navigation principale">
          <button className={active === 'home' ? 'nav-link nav-link-active' : 'nav-link'} type="button" onClick={() => navigate('/')}>Jeux</button>
          <button className={active === 'clan' ? 'nav-link nav-link-active' : 'nav-link'} type="button" onClick={() => navigate('/clan')}>Clan</button>
          <button className={active === 'ranking' ? 'nav-link nav-link-active' : 'nav-link'} type="button" onClick={() => navigate('/ranking')}>Ranking</button>
        </nav>

        <div className="order-2 flex items-center gap-2 sm:order-3">
          <button className="icon-button" onClick={() => setDarkMode((value) => !value)} type="button" aria-label="Activer ou désactiver le mode sombre">{darkMode ? '☀' : '☾'}</button>
          <button className="secondary-button hidden sm:inline-flex" onClick={() => void signOut()} type="button">Déconnexion</button>
        </div>
      </div>
    </header>
  )
}
