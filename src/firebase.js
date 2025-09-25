

import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCxU0p8pD55mAE8d8OTuTLQG4V2jrbiURE",
  authDomain: "netflix-clone-37b7e.firebaseapp.com",
  projectId: "netflix-clone-37b7e",
  storageBucket: "netflix-clone-37b7e.firebasestorage.app",
  messagingSenderId: "1013339449762",
  appId: "1:1013339449762:web:1b252f2623ff7b3db0aafb"
};

const app = initializeApp(firebaseConfig);
const auth= getAuth(app)
const db = getFirestore(app)

const signUp=async (name,email,password)=>{
    try {
        const response=await createUserWithEmailAndPassword(auth,email,password);
        const user=response.user;
        await addDoc(collection(db,"user"),{
            uid:user.uid,
            name,
            authProvider:"local",
            email,
        })
    } catch (error) {
        console.log(error);
        alert(error);
    }

}

const Login=async (email,password)=>{
    try {
        signInWithEmailAndPassword(auth,email,password)
    } catch (error) {
        console.log(error);
        alert(error);
    }
}


const logOut=()=>{
    signOut( auth)
}
export {auth,db,Login ,logOut,signUp}
