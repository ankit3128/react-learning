
import "./price.css"
export default function Price({oldPrice,newPrice}){
    
    return (
        <div className="par">
            <span className="old-Price">{oldPrice}</span>
            &nbsp; &nbsp;&nbsp;
            <span className="new-Price">{newPrice}</span>
        </div>
    )
    
}