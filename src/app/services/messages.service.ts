import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  collection,
  collectionData,
  addDoc,
  query,
  orderBy,
  serverTimestamp,
  DocumentReference,
  Timestamp
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';

export interface Message {
  id: string;
  username: string;
  message: string;
  timestamp: Timestamp;
  sentiment?: string[];
}

@Injectable({
  providedIn: 'root',
})
export class MessagesService {
  private readonly firestore = inject(Firestore);
  private readonly messagesCollection = collection(this.firestore, 'messages');

  getMessages(): Observable<Message[]> {
    const q = query(this.messagesCollection, orderBy('timestamp', 'asc'));
    return collectionData(q, { idField: 'id' }) as Observable<Message[]>;
  }

  addMessage(username: string, messageText: string): Promise<DocumentReference> {
    return addDoc(this.messagesCollection, {
      username,
      message: messageText,
      timestamp: serverTimestamp(),
      sentiment: [],
    });
  }
}
