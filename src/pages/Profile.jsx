import { useAuth } from "../context/AuthContext";

export default function Profile(){

const {user}=useAuth();

return(

<div>

<h2>Profile</h2>

<p>{user.email}</p>

<p>{user.uid}</p>

</div>

);

}