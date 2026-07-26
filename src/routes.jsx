import {

BrowserRouter,

Routes,

Route

} from "react-router-dom";

import Login from "./pages/Login";

import Signup from "./pages/Signup";

import Profile from "./pages/Profile";

import ReportAccident from "./pages/ReportAccident";

import Dashboard from "./pages/Dashboard";

import ProtectedRoute from "./components/ProtectedRoute";

function App(){

return(

<BrowserRouter>

<Routes>

<Route

path="/login"

element={<Login/>}

/>

<Route

path="/signup"

element={<Signup/>}

/>

<Route

path="/dashboard"

element={

<ProtectedRoute>

<Dashboard/>

</ProtectedRoute>

}

/>

<Route

path="/profile"

element={

<ProtectedRoute>

<Profile/>

</ProtectedRoute>

}

/>

<Route

path="/report"

element={

<ProtectedRoute>

<ReportAccident/>

</ProtectedRoute>

}

/>

</Routes>

</BrowserRouter>

);

}

export default App;