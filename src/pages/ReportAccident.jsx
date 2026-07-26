import { useState } from "react";

import {

collection,

addDoc,

serverTimestamp

} from "firebase/firestore";

import { db } from "../firebase/firebase";

import { useAuth } from "../context/AuthContext";

export default function ReportAccident(){

const {user}=useAuth();

const[location,setLocation]=useState("");

const[description,setDescription]=useState("");

const submit=async(e)=>{

e.preventDefault();

await addDoc(

collection(db,"accidents"),

{

uid:user.uid,

email:user.email,

location,

description,

status:"Pending",

createdAt:serverTimestamp()

}

);

alert("Reported");

};

return(

<form onSubmit={submit}>

<input

placeholder="Location"

onChange={(e)=>setLocation(e.target.value)}

/>

<textarea

placeholder="Description"

onChange={(e)=>setDescription(e.target.value)}

/>

<button>

Submit

</button>

</form>

);

}