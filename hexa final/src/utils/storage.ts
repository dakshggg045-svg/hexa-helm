import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy,
  onSnapshot,
  Timestamp 
} from 'firebase/firestore';
import { db } from './firebase';

// Admin password (in production, use Firebase Auth)
export const ADMIN_PASSWORD = 'hexahelm2024';

// Session storage key for admin auth
const ADMIN_AUTH_KEY = 'hexahelm_admin_auth';

export interface Message {
  id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  source: 'contact' | 'home';
  userId?: string;
  createdAt: string;
  read: boolean;
}

export interface Booking {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  details: string;
  userId?: string;
  createdAt: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
}

// ==================== MESSAGES ====================

export async function getMessages(): Promise<Message[]> {
  try {
    const messagesRef = collection(db, 'messages');
    const q = query(messagesRef, orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate?.()?.toISOString() || doc.data().createdAt
    })) as Message[];
  } catch (error) {
    console.error('Error getting messages:', error);
    return [];
  }
}

export async function saveMessage(message: Omit<Message, 'id' | 'createdAt' | 'read'>): Promise<Message | null> {
  try {
    const messagesRef = collection(db, 'messages');
    const newMessage = {
      ...message,
      createdAt: Timestamp.now(),
      read: false,
    };
    
    const docRef = await addDoc(messagesRef, newMessage);
    
    return {
      ...message,
      id: docRef.id,
      createdAt: new Date().toISOString(),
      read: false,
    };
  } catch (error) {
    console.error('Error saving message:', error);
    return null;
  }
}

export async function markMessageRead(id: string): Promise<void> {
  try {
    const messageRef = doc(db, 'messages', id);
    await updateDoc(messageRef, { read: true });
  } catch (error) {
    console.error('Error marking message read:', error);
  }
}

export async function deleteMessage(id: string): Promise<void> {
  try {
    const messageRef = doc(db, 'messages', id);
    await deleteDoc(messageRef);
  } catch (error) {
    console.error('Error deleting message:', error);
  }
}

// ==================== BOOKINGS ====================

export async function getBookings(): Promise<Booking[]> {
  try {
    const bookingsRef = collection(db, 'bookings');
    const q = query(bookingsRef, orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate?.()?.toISOString() || doc.data().createdAt
    })) as Booking[];
  } catch (error) {
    console.error('Error getting bookings:', error);
    return [];
  }
}

export async function saveBooking(booking: Omit<Booking, 'id' | 'createdAt' | 'status'>): Promise<Booking | null> {
  try {
    const bookingsRef = collection(db, 'bookings');
    const newBooking = {
      ...booking,
      createdAt: Timestamp.now(),
      status: 'pending' as const,
    };
    
    const docRef = await addDoc(bookingsRef, newBooking);
    
    return {
      ...booking,
      id: docRef.id,
      createdAt: new Date().toISOString(),
      status: 'pending',
    };
  } catch (error) {
    console.error('Error saving booking:', error);
    return null;
  }
}

export async function updateBookingStatus(id: string, status: Booking['status']): Promise<void> {
  try {
    const bookingRef = doc(db, 'bookings', id);
    await updateDoc(bookingRef, { status });
  } catch (error) {
    console.error('Error updating booking status:', error);
  }
}

export async function deleteBooking(id: string): Promise<void> {
  try {
    const bookingRef = doc(db, 'bookings', id);
    await deleteDoc(bookingRef);
  } catch (error) {
    console.error('Error deleting booking:', error);
  }
}

// ==================== ADMIN AUTH ====================
// (Still uses sessionStorage for simple auth - consider Firebase Auth for production)

export function isAdminAuthenticated(): boolean {
  return sessionStorage.getItem(ADMIN_AUTH_KEY) === 'true';
}

export function setAdminAuthenticated(value: boolean): void {
  if (value) {
    sessionStorage.setItem(ADMIN_AUTH_KEY, 'true');
  } else {
    sessionStorage.removeItem(ADMIN_AUTH_KEY);
  }
}

// ==================== REAL-TIME LISTENERS ====================

export function onMessagesChange(callback: (messages: Message[]) => void): () => void {
  const messagesRef = collection(db, 'messages');
  const q = query(messagesRef, orderBy('createdAt', 'desc'));

  const unsubscribe = onSnapshot(q, (snapshot) => {
    const messages = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate?.()?.toISOString() || doc.data().createdAt
    })) as Message[];
    callback(messages);
  }, (error) => {
    console.error('Error listening to messages:', error);
  });

  return unsubscribe;
}

export function onBookingsChange(callback: (bookings: Booking[]) => void): () => void {
  const bookingsRef = collection(db, 'bookings');
  const q = query(bookingsRef, orderBy('createdAt', 'desc'));

  const unsubscribe = onSnapshot(q, (snapshot) => {
    const bookings = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate?.()?.toISOString() || doc.data().createdAt
    })) as Booking[];
    callback(bookings);
  }, (error) => {
    console.error('Error listening to bookings:', error);
  });

  return unsubscribe;
}
