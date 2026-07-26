import { useState } from "react";

import { auth } from "../firebase/firebase";

import {

createUserWithEmailAndPassword

} from "firebase/auth";

export default function Signup(){

const[email,setEmail]=useState("");

const[password,setPassword]=useState("");

const signup=async(e)=>{

e.preventDefault();

await createUserWithEmailAndPassword(

auth,

email,

password

);

alert("Account Created");

};

return(

<form onSubmit={signup}>

<input

placeholder="Email"

onChange={(e)=>setEmail(e.target.value)}

/>

<input

type="password"

placeholder="Password"

onChange={(e)=>setPassword(e.target.value)}

/>

<button>

Signup

</button>

</form>

);

}