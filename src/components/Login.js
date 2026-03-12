import React,{useState} from "react"
import axios from "axios"
import {useNavigate} from "react-router-dom"

function Login(){

const [email,setEmail]=useState("")
const [password,setPassword]=useState("")

const navigate=useNavigate()

const login=async(e)=>{

e.preventDefault()

const res=await axios.post(
"http://localhost:3000/api/login",
{email,password}
)

if(res.data==="Login Success"){
navigate("/dashboard")
}else{
alert("Invalid Login")
}

}

return(

<form onSubmit={login} className="card">

<h2>Login</h2>

<input
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Password"
onChange={(e)=>setPassword(e.target.value)}
/>

<button>Login</button>

</form>

)

}

export default Login