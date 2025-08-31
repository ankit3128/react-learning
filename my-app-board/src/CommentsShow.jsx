import { useState } from "react";
import {useFormik} from 'formik';

   const validate = values => {
   const errors = {};
   if (!values.username) {
     errors.username = 'Required';
   } 
 
   
 
   return errors;
 };

export default function CommentForm({addnewcomment}){

    let [formData, setFormData]=useState({
        username:"",
        remarks:"",
        rating:5
    });
 

    const formik = useFormik({
  initialValues: {
    username: '',
    remarks: '',
   rating: ''
  },
  validate,  // assuming you defined a validate function above
  onSubmit: values => {
    alert(JSON.stringify(values, null, 2));
  },
});

    let handleInputChange=(event)=>{
        setFormData((currData)=>{
            return{...currData,[event.target.name]:event.target.value}
        })
    }

    let handleSubmit=(event)=>{
        console.log(formData);
        addnewcomment(formData);
        event.preventDefault();
            setFormData({
               username:"",
               remarks:"",
               rating:5 
            }
        )
    }
    return(
        <div>
            <h3>COMMENT FORM:</h3>
           <form onSubmit={handleSubmit}>
            <label htmlFor="username">username</label>
             <input placeholder="username" type="text" value={formData.username} onChange={handleInputChange} id="username" name="username"></input>
            <br></br>
            <br></br>
            <label htmlFor="remark">remarks</label>
            <textarea  value={formData.remarks}placeholder="remarks"  onChange={handleInputChange} id="remark" name="remarks">REMARKS</textarea>
            <br></br>
            <br></br>
            <label htmlFor="rating">rating</label>
            <input placeholder="rating" type="number" min={1} max={5}  value={formData.rating}  onChange={handleInputChange} id="rating" name="rating"/>
            <br></br>
            <br></br>
            <button>ADD COMMMENTS</button>
           </form>
        </div>
    )
}