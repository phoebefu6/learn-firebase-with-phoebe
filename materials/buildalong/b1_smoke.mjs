// b1 build-along: connect the Tea Club web companion code to the Firestore emulator and write one document.
import { initializeApp } from "firebase/app";
import { getFirestore, connectFirestoreEmulator, doc, setDoc, getDoc } from "firebase/firestore";
const app = initializeApp({ projectId: "demo-teaclub", apiKey: "demo-key", appId: "1:000000000000:web:teaclub" });
const db = getFirestore(app);
connectFirestoreEmulator(db, "127.0.0.1", 8080);
await setDoc(doc(db, "catalogue", "assam_breakfast_100g"), { name: "Assam Breakfast tin", priceGBP: 8.5, priceJPY: 1800 });
const snap = await getDoc(doc(db, "catalogue", "assam_breakfast_100g"));
console.log("read back from the emulator:", JSON.stringify(snap.data()));
process.exit(0);
