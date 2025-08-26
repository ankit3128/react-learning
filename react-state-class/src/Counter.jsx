
import{useState} from "react";



export default function Counter(){

 let[count,setCount]=useState(10);
 console.log("component is re-executed");
 console.log(`count =${count}`)
  let incCount=()=>{
    setCount(count+1);
    console.log(`new value of count =${count}`)
  }  ;

     
     return(
        <div>
            <h3>count ={count}</h3>
            <button onClick={incCount}>Increase Count</button>
        </div>
     )
}