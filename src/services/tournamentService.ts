import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  updateDoc,
  doc,
  setDoc,
  DocumentSnapshot,
} from "firebase/firestore";
import { db } from "./firebase"; // ✅ Make sure your firebase.ts exports "db"
import { Tournament, Match } from "../types/tournament";

const TOURNAMENTS = "tournaments";

/**
 * Create a new tournament document in Firestore
 */
export async function createTournament(tournament: Tournament): Promise<string> {
  try {
    const docRef = await addDoc(collection(db, "tournaments"), tournament);
    console.log("Tournament created with ID:", docRef.id);
    return docRef.id;
  } catch (error) {
    console.error("Error creating tournament:", error);
    throw error;
  }
}


/**
 * Fetch all tournaments
 */
export async function getTournaments(): Promise<Tournament[]> {
  const querySnapshot = await getDocs(collection(db, TOURNAMENTS));
  return querySnapshot.docs.map((docSnap) => ({
    id: docSnap.id,
    ...(docSnap.data() as Tournament),
  }));
}

/**
 * Fetch a single tournament by ID
 */
export async function getTournament(id: string): Promise<Tournament | null> {
  const ref = doc(db, TOURNAMENTS, id);
  const snap = (await getDoc(ref)) as DocumentSnapshot<Tournament>;

  if (!snap.exists()) return null;

  return {
    id: snap.id,
    ...snap.data()!,
  };
}

/**
 * Update a single match within a tournament
 */
export async function updateMatch(tournamentId: string, match: Match): Promise<void> {
  const ref = doc(db, TOURNAMENTS, tournamentId);
  await updateDoc(ref, {
    [`matches.${match.id}`]: match,
  });
}

/**
 * Replace or save the entire tournament document
 */
export async function saveTournament(tournament: Tournament): Promise<void> {
  const ref = doc(db, TOURNAMENTS, tournament.id!);
  await setDoc(ref, tournament);
}
