import React from "react"
import {useNavigate} from "react-router-dom"

function TrainList(){

const navigate=useNavigate()

const trains=JSON.parse(localStorage.getItem("trains"))

return(

<div className="card">

<h2>Available Trains</h2>

{trains?.map((train)=>(

<div key={train.id}>

<h3>{train.train_name}</h3>

<button
onClick={()=>navigate("/booking")}
>
Book
</button>

</div>

))}

</div>

)

}

export default TrainList