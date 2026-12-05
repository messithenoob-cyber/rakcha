import {
  doc,
  getDoc,
  runTransaction,
  serverTimestamp,
  writeBatch,
} from 'firebase/firestore'
import type { User } from 'firebase/auth'
import { db } from './firebase'
import { SEED_CARDS } from '../data/seedCards'
import type { GameId, UserProfile } from '../types/domain'

export const emptyGamePoints = (): Record<GameId, number> => ({
  tala3ni: 0,
  a9na3ni: 0,
  t7al7iz: 0,
  'mouch-kifi': 0,
  '3awed': 0,
  'ey-walla-le': 0,
})

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  if (!db) return null
  const snapshot = await getDoc(doc(db, 'users', uid))
  return snapshot.exists() ? (snapshot.data() as UserProfile) : null
}

export async function reserveUsername(
  user: User,
  username: string,
): Promise<UserProfile> {
  if (!db) throw new Error('FIREBASE_NOT_CONFIGURED')

  const cleanUsername = username.trim()
  const usernameLower = cleanUsername.toLocaleLowerCase('fr-FR')
  const usernameRef = doc(db, 'usernames', usernameLower)
  const profileRef = doc(db, 'users', user.uid)

  const profile: UserProfile = {
    uid: user.uid,
    username: cleanUsername,
    usernameLower,
    email: user.email,
    phoneNumber: user.phoneNumber,
    photoURL: user.photoURL,
    totalPoints: 0,
    gamePoints: emptyGamePoints(),
    clanId: null,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    lastSeenAt: serverTimestamp(),
  }

  await runTransaction(db, async (transaction) => {
    const reserved = await transaction.get(usernameRef)
    if (reserved.exists() && reserved.data().uid !== user.uid) {
      throw new Error('USERNAME_TAKEN')
    }
    transaction.set(usernameRef, {
      uid: user.uid,
      username: cleanUsername,
      usernameLower,
      createdAt: serverTimestamp(),
    })
    transaction.set(profileRef, profile, { merge: true })
  })

  return profile
}

export async function seedStarterCards(createdBy: string): Promise<void> {
  const firestore = db
  if (!firestore) throw new Error('FIREBASE_NOT_CONFIGURED')
  const batch = writeBatch(firestore)

  SEED_CARDS.forEach((card, index) => {
    const id = `${card.gameId}-${String(index + 1).padStart(2, '0')}`
    batch.set(doc(firestore, 'cards', id), {
      ...card,
      createdBy,
      createdAt: serverTimestamp(),
    })
  })

  await batch.commit()
}
