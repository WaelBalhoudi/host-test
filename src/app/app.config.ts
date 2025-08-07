import { ApplicationConfig, importProvidersFrom, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideAuth, getAuth } from '@angular/fire/auth';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { loadingInterceptor } from './core/interceptors/loading.interceptor';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { routes } from './app.routes';

const firebaseConfig = {
 //this our firebase configuration
//  apiKey: "AIzaSyBkm00l7T5hoTyv6BTI9IR1imcqbdMyizQ",
//  authDomain: "eldercare-700ce.firebaseapp.com",
//  projectId: "eldercare-700ce",
//  storageBucket: "eldercare-700ce.firebasestorage.app",
//  messagingSenderId: "342098058500",
//  appId: "1:342098058500:web:b2fd6279de67e61d9a0451"
 
 // this my firebase configuration
 
 apiKey: "AIzaSyDWHlx9Z5LYMoJqG-GH0kbQ-zX7D7NSq0c",
  authDomain: "eldercare-6edf0.firebaseapp.com",
  projectId: "eldercare-6edf0",
  storageBucket: "eldercare-6edf0.firebasestorage.app",
  messagingSenderId: "674112907213",
  appId: "1:674112907213:web:8e3b42dfe02ef951cdc684",
  measurementId: "G-EKLGRE13XL"
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(withFetch()),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideClientHydration(withEventReplay()),
    provideHttpClient(withInterceptors([loadingInterceptor])),
    importProvidersFrom(BrowserAnimationsModule), // Fixed Brackets
    provideFirebaseApp(() => initializeApp(firebaseConfig)),
    provideAuth(() => getAuth()), // Fixed Readability
    provideFirestore(() => getFirestore()
  ),
  ]
};
