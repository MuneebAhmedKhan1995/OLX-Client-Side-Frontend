import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getOrCreateChat } from '../../features/action/chatAction';

const ProductCart = ({ product, showAction = false, showGrid = false, onClick }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { loading } = useSelector((state) => state.chat);

  // Safe image URL function
  const getSafeImageUrl = (imageObj) => {
    if (!imageObj) return '/default-image.jpg';
    
    // Cloudinary URL fix
    if (imageObj.imageUrl && imageObj.imageUrl.includes('cloudinary.com')) {
      return imageObj.imageUrl.replace('http://', 'https://');
    }
    
    return imageObj.imageUrl || imageObj.image || '/default-image.jpg';
  };

  const handleStartChat = async (e) => {
    e.stopPropagation();
    
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      const result = await dispatch(getOrCreateChat(product._id)).unwrap();
      if (result.status === 1) {
        navigate('/chats');
      }
    } catch (error) {
      console.error('Failed to start chat:', error);
      alert(error || 'Failed to start chat');
    }
  };

  const handleProductClick = () => {
    if (onClick) {
      onClick();
    } else {
      navigate(`/detailpage/${product._id}`);
    }
  };

  return (
    <div 
      className={`bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transition-transform hover:scale-105 ${
        showGrid ? 'w-full' : 'w-full max-w-sm'
      }`}
      onClick={handleProductClick}
    >
      {/* Product Image - Fixed */}
      <div className="relative h-48 w-full">
        <img 
          src={getSafeImageUrl(product.images?.[0])} 
          alt={product.title}
          className="h-full w-full object-cover"
          loading="lazy" // Lazy loading add karo
          onError={(e) => {
            e.target.src = '/default-image.jpg'; // Fallback image
          }}
        />
        {product.productType === 'premium' && (
          <div className="absolute top-2 right-2 bg-yellow-500 text-white px-2 py-1 rounded text-xs font-bold">
            Premium
          </div>
        )}
      </div>

      {/* Rest of the code same hai */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 truncate">
          {product.title}
        </h3>
        <p className="text-gray-600 text-sm mt-1 line-clamp-2">
          {product.description}
        </p>
        <div className="flex justify-between items-center mt-3">
          <span className="text-xl font-bold text-green-600">
            Rs {product.price}
          </span>
          <span className="text-sm text-gray-500">
            {product.city || 'N/A'}
          </span>
        </div>

        {showAction && (
          <div className="mt-4 flex gap-2">
            <button
              onClick={handleStartChat}
              disabled={loading}
              className={`flex-1 py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 ${
                loading 
                  ? 'bg-gray-400 text-white cursor-not-allowed' 
                  : 'bg-green-600 text-white hover:bg-green-700'
              }`}
            >
              <i className="fa-regular fa-message"></i>
              {loading ? 'Loading...' : 'Chat'}
            </button>
            
            <button
              onClick={handleProductClick}
              className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <i className="fa-regular fa-eye"></i>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCart;