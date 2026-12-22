import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getApp, getApps, initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBw8lBiwbpYRmCYDBXURKwPU_KHd0X1EQo",
  authDomain: "aplus-computer.firebaseapp.com",
  projectId: "aplus-computer",
  storageBucket: "aplus-computer.firebasestorage.app",
  messagingSenderId: "636754140259",
  appId: "1:636754140259:web:b21083e63ca17875d9ec56",
  measurementId: "G-GFL45RTNLZ",
};

const firebaseApp =
  getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

export function getFirebaseAuth() {
  return getAuth(firebaseApp);
}

export function getFirebaseDb() {
  return getFirestore(firebaseApp);
}

export async function getFirebaseAnalytics() {
  if (typeof window === "undefined" || !(await isSupported())) {
    return null;
  }

  return getAnalytics(firebaseApp);
}
