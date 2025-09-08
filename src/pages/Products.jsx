
import ProductGrid from '../components/ProductGrid';
import {products} from '../constants/index'


const Product = () => {
  return (
        <div className="flex flex-wrap mx-16 justify-center my-24 gap-16">
            <ProductGrid key={products}/>
        </div>
  )
}

export default Product
