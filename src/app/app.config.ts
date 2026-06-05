import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

import { routes } from './app.routes';

const firebaseConfig = {
  apiKey: "AIzaSyCaetd8TIXp4YJ7DpkzBYV6lXF7NFnJOrw",
  authDomain: "scenic-city-mb-8371.firebaseapp.com",
  projectId: "scenic-city-mb-8371",
  storageBucket: "scenic-city-mb-8371.firebasestorage.app",
  messagingSenderId: "140590649605",
  appId: "1:140590649605:web:da219dce218c843b24676c"
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideFirebaseApp(() => initializeApp(firebaseConfig)),
    provideFirestore(() => getFirestore())
  ]
};
