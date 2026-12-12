// b3 build-along: test the Tea Club security rules against the Firestore emulator.
import { readFileSync } from "node:fs";
import { initializeTestEnvironment, assertSucceeds, assertFails } from "@firebase/rules-unit-testing";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";

const testEnv = await initializeTestEnvironment({
  projectId: "demo-teaclub",
  firestore: { rules: readFileSync("firestore.rules", "utf8"), host: "127.0.0.1", port: 8080 },
});
const alice = testEnv.authenticatedContext("alice").firestore();
const bob = testEnv.authenticatedContext("bob").firestore();
const anon = testEnv.unauthenticatedContext().firestore();

const results = [];
async function check(label, p) { try { await p; results.push(["PASS", label]); } catch (e) { results.push(["FAIL", label + " :: " + e.message]); } }

await check("alice writes her own profile", assertSucceeds(setDoc(doc(alice, "users/alice"), { displayName: "A", preferredBlend: "sencha_100g", tier: "free" })));
await check("alice reads her own profile", assertSucceeds(getDoc(doc(alice, "users/alice"))));
await check("bob cannot read alice's profile", assertFails(getDoc(doc(bob, "users/alice"))));
await check("a signed-out visitor cannot read alice's profile", assertFails(getDoc(doc(anon, "users/alice"))));
await check("alice creates an order with her own uid", assertSucceeds(setDoc(doc(alice, "orders/T000101"), { uid: "alice", items: ["assam_breakfast_100g"], value: 8.5, currency: "GBP" })));
await check("alice cannot create an order in bob's name", assertFails(setDoc(doc(alice, "orders/T000102"), { uid: "bob", items: ["matcha_40g"], value: 13, currency: "GBP" })));
await check("bob cannot read alice's order", assertFails(getDoc(doc(bob, "orders/T000101"))));
await check("alice cannot edit her order after it is placed", assertFails(updateDoc(doc(alice, "orders/T000101"), { value: 0.01 })));

for (const [s, l] of results) console.log(s.padEnd(5), l);
console.log(results.filter(r => r[0] === "PASS").length + " of " + results.length + " expectations held");
await testEnv.cleanup();
process.exit(0);
