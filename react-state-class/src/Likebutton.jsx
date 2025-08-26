
import {useState} from "react";


export default function LikeButton(){
   let [isLiked,setisliked]=useState(false);
 let [count,setCount] =useState(0);
   let toggleLike=()=>{
setisliked(!isLiked);
setCount(count+1)
   }
    return(
        <div>
            <p>
                count={count}
            </p>
            <p onClick={toggleLike}>
                {isLiked?(<i class="fa-solid fa-thumbs-up"></i>):
                (<i className="fa-regular fa-thumbs-up"></i>)
                }</p>
        </div>
    )
}

//  another method 
/*export default function LikeButton() {
  const [isLiked, setIsLiked] = useState(false);

  const toggleLike = () => setIsLiked(!isLiked);

  let likeIcon;
  if (isLiked) {
    likeIcon = <i className="fa-solid fa-thumbs-up"></i>;
  } else {
    likeIcon = <i className="fa-regular fa-thumbs-up"></i>;
  }

  return (
    <div>
      <p onClick={toggleLike}>
        {likeIcon}
      </p>
    </div>
  );
}
*/