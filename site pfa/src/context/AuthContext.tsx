import {
  ConfirmationResult,
  RecaptchaVerifier,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPhoneNumber,
  signOut as firebaseSignOut,
  type User,
} from 'firebase/auth'
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { auth, firebaseConfigured } from '../lib/firebase'
import { emptyGamePoints, getUserProfile, reserveUsername } from '../lib/firestore'
import type { UserProfile } from '../types/domain'

const DEMO_STORAGE_KEY = 'tounsi-demo-profile'

export type SessionUser = {
  uid: string
  email: string | null
  phoneNumber: string | null
  photoURL: string | null
  isDemo?: boolean
}

export type AuthContextValue = {
  user: SessionUser | null
  profile: UserProfile | null
  loading: boolean
  firebaseConfigured: boolean
  phoneCodeSent: boolean
  signInEmail: (email: string, password: string) => Promise<void>
  signUpEmail: (email: string, password: string) => Promise<void>
  requestPhoneCode: (phone: string) => Promise<void>
  verifyPhoneCode: (code: string) => Promise<void>
  enterDemo: () => Promise<void>
  completeUsername: (username: string) => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)
let recaptchaVerifier: RecaptchaVerifier | null = null
let confirmationResult: ConfirmationResult | null = null

function requireAuth() {
  if (!auth) throw new Error('FIREBASE_NOT_CONFIGURED')
  return auth
}

function toSessionUser(user: User): SessionUser {
  return {
    uid: user.uid,
    email: user.email,
    phoneNumber: user.phoneNumber,
    photoURL: user.photoURL,
  }
}

function getAuthError(error: unknown): Error {
  const code = typeof error === 'object' && error && 'code' in error ? String(error.code) : ''
  const messages: Record<string, string> = {
    'auth/invalid-credential': 'Email, téléphone ou mot de passe incorrect.',
    'auth/invalid-email': 'Cette adresse email est invalide.',
    'auth/email-already-in-use': 'Cette adresse email est déjà utilisée.',
    'auth/weak-password': 'Choisis un mot de passe d’au moins 6 caractères.',
    'auth/invalid-verification-code': 'Le code SMS est incorrect.',
    'auth/invalid-phone-number': 'Le numéro de téléphone est invalide.',
    'auth/too-many-requests': 'Trop de tentatives. Réessaie dans quelques instants.',
    'auth/quota-exceeded': 'La limite SMS est atteinte pour le moment.',
  }
  return new Error(messages[code] ?? 'Une erreur Firebase est survenue.')
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [phoneCodeSent, setPhoneCodeSent] = useState(false)

  useEffect(() => {
    if (!firebaseConfigured) {
      const stored = localStorage.getItem(DEMO_STORAGE_KEY)
      if (stored) {
        const storedProfile = JSON.parse(stored) as UserProfile
        setProfile(storedProfile)
        setUser({
          uid: storedProfile.uid,
          email: storedProfile.email,
          phoneNumber: storedProfile.phoneNumber,
          photoURL: storedProfile.photoURL,
          isDemo: true,
        })
      }
      setLoading(false)
      return
    }

    if (!auth) {
      setLoading(false)
      return
    }

    return onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser ? toSessionUser(nextUser) : null)
      setProfile(nextUser ? await getUserProfile(nextUser.uid) : null)
      setLoading(false)
    })
  }, [])

  const value = useMemo<AuthContextValue>(() => ({
    user,
    profile,
    loading,
    firebaseConfigured,
    phoneCodeSent,
    async signInEmail(email, password) {
      try {
        await signInWithEmailAndPassword(requireAuth(), email.trim(), password)
      } catch (error) {
        throw getAuthError(error)
      }
    },
    async signUpEmail(email, password) {
      try {
        await createUserWithEmailAndPassword(requireAuth(), email.trim(), password)
      } catch (error) {
        throw getAuthError(error)
      }
    },
    async requestPhoneCode(phone) {
      try {
        const firebaseAuth = requireAuth()
        if (!recaptchaVerifier) {
          recaptchaVerifier = new RecaptchaVerifier(firebaseAuth, 'recaptcha-container', {
            size: 'invisible',
          })
        }
        confirmationResult = await signInWithPhoneNumber(firebaseAuth, phone.trim(), recaptchaVerifier)
        setPhoneCodeSent(true)
      } catch (error) {
        throw getAuthError(error)
      }
    },
    async verifyPhoneCode(code) {
      if (!confirmationResult) throw new Error('Demande d’abord un code SMS.')
      try {
        await confirmationResult.confirm(code.trim())
        confirmationResult = null
        setPhoneCodeSent(false)
      } catch (error) {
        throw getAuthError(error)
      }
    },
    async enterDemo() {
      const demoUid = `demo-${Date.now()}`
      setUser({
        uid: demoUid,
        email: 'demo@tounsi.local',
        phoneNumber: null,
        photoURL: null,
        isDemo: true,
      })
      setProfile(null)
    },
    async completeUsername(username) {
      if (!user) throw new Error('SESSION_REQUIRED')
      if (user.isDemo) {
        const cleanUsername = username.trim()
        const nextProfile: UserProfile = {
          uid: user.uid,
          username: cleanUsername,
          usernameLower: cleanUsername.toLocaleLowerCase('fr-FR'),
          email: user.email,
          phoneNumber: user.phoneNumber,
          photoURL: user.photoURL,
          totalPoints: 0,
          gamePoints: emptyGamePoints(),
          clanId: null,
        }
        localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(nextProfile))
        setProfile(nextProfile)
        return
      }
      const firebaseUser = auth?.currentUser
      if (!firebaseUser) throw new Error('SESSION_REQUIRED')
      const nextProfile = await reserveUsername(firebaseUser, username)
      setProfile(nextProfile)
    },
    async signOut() {
      if (user?.isDemo) localStorage.removeItem(DEMO_STORAGE_KEY)
      if (auth && !user?.isDemo) await firebaseSignOut(auth)
      setUser(null)
      setProfile(null)
      setPhoneCodeSent(false)
    },
  }), [loading, phoneCodeSent, profile, user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth doit être utilisé dans AuthProvider')
  return context
}
