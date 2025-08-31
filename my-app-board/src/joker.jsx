
import {useEffect, useState} from "react";
export default function Joker(){
   const url="https://official-joke-api.appspot.com/random_joke";
       let [joke,setJoke] =useState({});
   
     const getNewJoke =async()=>{
        

         let res = await fetch(url)
         let jres=await res.json();
         console.log(jres)
         setJoke({setup :jres.setup,punchline:jres.punchline})
     }
      useEffect(()=>{ async function getFirstJoke(){
         let res = await fetch(url)
         let jres=await res.json();
         console.log(jres)
         setJoke({setup :jres.setup,punchline:jres.punchline})
      } getFirstJoke()
    },[])

     return(
        <div>
            <h3>jokes</h3>
            <h2>{joke.setup}</h2>
            <h2>{joke.punchline}</h2>
            <button onClick={getNewJoke}> New </button>
        
        </div>
     )
}