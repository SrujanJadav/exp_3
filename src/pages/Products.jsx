
import { Link } from "react-router-dom";
export default function Products(){
  return (
    <div style={{padding:20}}>
      <h2>Products</h2>
      {[1,2,3].map(i=>(
        <div key={i}>
          <Link to={"/products/"+i}>Product {i}</Link>
        </div>
      ))}
    </div>
  )
}
