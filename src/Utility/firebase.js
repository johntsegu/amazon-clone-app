import firebase from "firebase/compat/app";
import { getAuth } from "firebase/auth";
import "firebase/compat/firestore";
import "firebase/compat/auth";

// Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyAkZQ9v4xUgJQ4nwLAD4n9-ZQxsNlQZkOA",
//   authDomain: "clone-d825b.firebaseapp.com",
//   projectId: "clone-d825b",
//   storageBucket: "clone-d825b.firebasestorage.app",
//   messagingSenderId: "867925935053",
//   appId: "1:867925935053:web:20ddcf2cbfbd56164cba84",
//   measurementId: "G-188CNDSVF8",
// };
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAidqF7A_O7o5HWAype5TmZHgbQKJVp3jU",
  authDomain: "clone-ccb4d.firebaseapp.com",
  projectId: "clone-ccb4d",
  storageBucket: "clone-ccb4d.firebasestorage.app", // fixed: use .appspot.com
  messagingSenderId: "336815056059",
  appId: "1:336815056059:web:cc2292c8663b0a2094759e",
};


// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = app.firestore();



