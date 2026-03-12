import React from "react"
import axios from "axios"
import {useNavigate} from "react-router-dom"

function Booking(){

const navigate=useNavigate()

const book=async()=>{

const res=await axios.post(
"http://localhost:3000/api/book",
{
user_id:1,
train_id:1
}
)

localStorage.setItem(
"pnr",
res.data.pnr
)

navigate("/confirmation")

}

return(

<div className="card">

<h2>Passenger Details</h2>

<input placeholder="Name"/>
<input placeholder="Age"/>

<button onClick={book}>
Confirm Booking
</button>

</div>

)

}

export default Booking