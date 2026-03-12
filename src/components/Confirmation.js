import React from "react"

function Confirmation(){

const pnr=localStorage.getItem("pnr")

return(

<div className="card">

<h2>Booking Confirmed</h2>

<p>PNR: {pnr}</p>

<p>Status: Confirmed</p>

</div>

)

}

export default Confirmation