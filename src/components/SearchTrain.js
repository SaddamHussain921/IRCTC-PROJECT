import React,{useState} from "react"
import axios from "axios"
import {useNavigate} from "react-router-dom"

function SearchTrain(){

const [source,setSource]=useState("")
const [destination,setDestination]=useState("")

const navigate=useNavigate()

const search=async()=>{

const res=await axios.get(
`http://localhost:3000/api/trains?source=${source}&destination=${destination}`
)

localStorage.setItem(
"trains",
JSON.stringify(res.data)
)

navigate("/trains")

}

return(

<div className="card">

<h2>Search Train</h2>

<input
placeholder="Source"
onChange={(e)=>setSource(e.target.value)}
/>

<input
placeholder="Destination"
onChange={(e)=>setDestination(e.target.value)}
/>

<button onClick={search}>Search</button>

</div>

)

}

export default SearchTrain