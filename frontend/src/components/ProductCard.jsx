import { Link } from 'react-router-dom';
import { FaStar, FaRegStar, FaStarHalfAlt } from 'react-icons/fa';

const Rating = ({ value, text }) => {
  return (
    <div className="flex items-center space-x-1 my-2">
      {[1, 2, 3, 4, 5].map((index) => (
        <span key={index} className="text-yellow-400">
          {value >= index ? <FaStar /> : value >= index - 0.5 ? <FaStarHalfAlt /> : <FaRegStar />}
        </span>
      ))}
      <span className="text-gray-500 text-sm ml-2">{text && text}</span>
    </div>
  );
};

const ProductCard = ({ product }) => {
  return (
    <div className="glass rounded-2xl overflow-hidden group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col h-full">
      <Link to={`/product/${product._id}`}>
        <div className="relative h-56 overflow-hidden bg-white flex items-center justify-center p-6">
          <img 
            src={product.image} 
            alt={product.name}
            className="max-h-full object-contain group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      </Link>
      
      <div className="p-5 flex flex-col flex-grow">
        <div className="text-xs font-semibold text-brand-500 mb-1 uppercase tracking-wider">{product.category}</div>
        <Link to={`/product/${product._id}`}>
          <h3 className="text-lg font-bold text-gray-800 line-clamp-2 hover:text-brand-600 transition-colors mb-2">
            {product.name}
          </h3>
        </Link>
        
        <div className="mt-auto">
          <Rating value={product.rating} text={`${product.numReviews} reviews`} />
          
          <div className="flex items-center justify-between mt-4">
            <span className="text-2xl font-black text-gray-900">${product.price}</span>
            <button className="bg-gradient-to-r from-brand-500 to-brand-600 text-white p-2.5 rounded-xl hover:shadow-lg transform hover:scale-105 transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
