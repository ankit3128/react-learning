import "./Product.css"
import Price from "./price.jsx"



export default Product; 


function Product({title,idx}){
  let oldPrices=["12,789","400","899","900"]
  let newPrices =["10,000","350","600",'450']

  let description=[
    "easy to use",
    "grey color",
    "blue color",
    "wireless"
  ]

    return(
        <div className="Product" >
   <h3>{title}</h3>
      <p>{description[idx]}</p>
        <Price oldPrice= {oldPrices[idx]} newPrice={newPrices[idx]}/>
        </div>
    )
}
