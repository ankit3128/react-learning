 function handelFormSubmit(event){
    event.preventDefault();
    console.log("form was submitted")
 }



export default function Form(){
    return (
        <form onSubmit={handelFormSubmit}>
            <input placeholder="write something" />
            <button >Submit</button>
        </form>
    )
}