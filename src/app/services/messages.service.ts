import { Injectable, inject } from '@angular/core';
import { FirebaseApp } from '@angular/fire/app';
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
import { getAI, getGenerativeModel, GoogleAIBackend, SchemaType } from 'firebase/ai';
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
  private readonly app = inject(FirebaseApp);
  private readonly firestore = inject(Firestore);
  private readonly messagesCollection = collection(this.firestore, 'messages');

  private readonly ai = getAI(this.app, { backend: new GoogleAIBackend() });
  private readonly model = getGenerativeModel(this.ai, {
    model: 'gemini-2.5-flash',
    generationConfig: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: SchemaType.OBJECT,
        properties: {
          sentiment: {
            type: SchemaType.ARRAY,
            items: {
              type: SchemaType.STRING
            }
          }
        },
        required: ['sentiment']
      }
    }
  });

  getMessages(): Observable<Message[]> {
    const q = query(this.messagesCollection, orderBy('timestamp', 'asc'));
    return collectionData(q, { idField: 'id' }) as Observable<Message[]>;
  }

  async addMessage(username: string, messageText: string): Promise<DocumentReference> {
    let sentiment: string[] = [];
    try {
      const prompt = `Analyze the sentiment of this message: "${messageText}". Extract 1 to 3 sentiment labels that fit the message, such as "positive", "negative", "excited", "thoughtful", "questioning", "informative", "critical", "friendly", "neutral". Return them in the "sentiment" array.`;
      const result = await this.model.generateContent(prompt);
      const text = result.response.text();
      const parsed = JSON.parse(text);
      if (parsed && Array.isArray(parsed.sentiment)) {
        sentiment = parsed.sentiment;
      }
    } catch (e) {
      console.error('Failed to generate sentiment using Gemini:', e);
    }

    return addDoc(this.messagesCollection, {
      username,
      message: messageText,
      timestamp: serverTimestamp(),
      sentiment,
    });
  }
}

