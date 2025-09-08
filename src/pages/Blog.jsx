
import BlogGrid from '../components/BlogGrid';
import {products} from '../constants/index'


const Blog = () => {
  return (
        <div className="flex flex-wrap mx-16 justify-center my-24 gap-16">
            <BlogGrid key={products}/>
        </div>
  )
}

export default Blog
