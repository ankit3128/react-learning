import {useState } from "react";
import "./lottery.css"
import { genTicket, sum } from "./helper";
import  Ticket from "./ticket.jsx";


export default function Lottery({n =3, winningSum=15}){
   let [ticket,setTicket] = useState(genTicket(8));   // this is used to generate the random no. of the tickets
   let isWinning= sum(ticket) === winningSum;

    let buyNewTicket=()=>{
        setTicket(genTicket(n));
    }
    return (
        <div>
            <h1>Lottery Game!</h1>
           <Ticket ticket ={ticket}/>
           
         <h3>{isWinning && "congratulation, you won"}</h3>
           <button on onClick={buyNewTicket}>buy new one </button>
        </div>
    )
}