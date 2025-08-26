
import Product from"./product.jsx"





function ProductTab(){
  let styles={
    display:"flex",
    flexWrap:"wrap",
    justifyContent:"center",
    alignItems:"center",
  }
 
  
 return (
   <div style={styles}>
    <Product title="mouse" idx={0}/>
    <Product title="pencil" idx={1}/>
    <Product title="pen" idx={2}/>
    <Product title="keyboard" idx={3}/>
   </div>
      
  )
}

export default ProductTab;