import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <Link to={`/products/${product.id}`} key={product.id}>
      <div className="shadow-xl rounded-md cursor-pointer p-4 hover:shadow-2xl transition">
        <h1 className="text-lg font-semibold">{product.title}</h1>
        {product.image && (
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-48 object-cover rounded-md mt-2"
          />
        )}
        <p className="text-gray-600 mt-2">${product.price}</p>
      </div>
    </Link>
  );
};

export default ProductCard;
