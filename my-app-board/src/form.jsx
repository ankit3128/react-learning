import { use } from "react";
import { useState } from "react"

export default function Form(){
    // let [fullname, setfullname]=useState("");
    let [formDatas, setFormData]=useState({
        fullname:"",
        username:""
    })
    // let handleNameChange=(event)=>{
    //     console.log(event.target.value);
    //     setfullname(event.target.value)
    // }

    let handleInputChange=(event)=>{
        let fieldname=event.target.name;
        let newValue=event.target.value;

        setFormData((currData)=>{
            currData[fieldname]=newValue;
            return{...currData};
        })
    }

    let handleSubmit=(event)=>{
        console.log(formDatas)
        event.preventDefault();
        setFormData({
            username:"", 
            fullname:""
        })
    }
    return (
    <form onSubmit={handleSubmit}>
        <label htmlFor="fullname">Fullname</label>
        <input placeholder="enter name" type="text" value={formDatas.fullname} id="fullname" name="fullname" onChange={handleInputChange}></input>
        <button >submit</button>

        <br></br>
        <label htmlFor="username">Username</label>
        <input placeholder="enter username" type="text" value={formDatas.username}  id="username" name="username" onChange={handleInputChange}></input>
        <button >submit</button>
    </form>)
}