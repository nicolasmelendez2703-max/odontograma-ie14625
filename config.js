// Configuración pública del proyecto Firebase (no es secreta; el acceso lo controlan las reglas de Firestore).
export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBf_C6H3H1oE8xj3m1cJLVAwmM9vtXyRDY",
  authDomain: "odontograma-ie14625.firebaseapp.com",
  projectId: "odontograma-ie14625",
  storageBucket: "odontograma-ie14625.firebasestorage.app",
  messagingSenderId: "95993298918",
  appId: "1:95993298918:web:223ad3a3f63816b5aee027"
};
export const ALLOWED_EMAIL = "nicolasmelendez2703@gmail.com";
// Dirección del intermediario del escáner (Cloudflare Worker). Vacío = botón oculto.
export const SCAN_URL = "";
// Versión oficial.
export const ENV = { suffix: "", ls: "cpod14625_", appName: "", label: "", version: "1.0.3" };
