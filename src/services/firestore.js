import {

collection,

getDocs

} from "firebase/firestore";

import { db } from "../firebase/firebase";

export async function getAccidents(){

const snapshot=

await getDocs(

collection(db,"accidents")

);

return snapshot.docs.map(doc=>({

id:doc.id,

...doc.data()

}));

}