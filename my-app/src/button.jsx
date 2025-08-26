function printHello(){
    console.log("hello")
}
function bye(){
    console.log("bye")
}
function handleDbClick(){
    console.log("you clicked two time ");
}





export default function Button(){
    return (
        <div>
            <p onMouseOver={bye}> Lorem ipsum dolor, sit amet consectetur adipisicing elit. Doloribus nulla, quam reiciendis nam voluptatibus, nihil soluta aspernatur quos sed nemo esse vero repellat facere fugiat magni incidunt eveniet velit a.</p>
            <button onClick={printHello}>Click me!</button>
            <button onDoubleClick={handleDbClick}>Double click mee</button>
       
        </div>
    )
}