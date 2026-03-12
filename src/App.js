import React from "react"
import {BrowserRouter as Router,Routes,Route} from "react-router-dom"

import Navbar from "./components/Navbar"
import Signup from "./components/Signup"
import Login from "./components/Login"
import Dashboard from "./components/Dashboard"
import SearchTrain from "./components/SearchTrain"
import TrainList from "./components/TrainList"
import Booking from "./components/Booking"
import Confirmation from "./components/Confirmation"

function App(){

return(

<Router>

<Navbar/>

<Routes>

<Route path="/" element={<Login/>}/>
<Route path="/signup" element={<Signup/>}/>
<Route path="/dashboard" element={<Dashboard/>}/>
<Route path="/search" element={<SearchTrain/>}/>
<Route path="/trains" element={<TrainList/>}/>
<Route path="/booking" element={<Booking/>}/>
<Route path="/confirmation" element={<Confirmation/>}/>

</Routes>

</Router>

)

}

export default App