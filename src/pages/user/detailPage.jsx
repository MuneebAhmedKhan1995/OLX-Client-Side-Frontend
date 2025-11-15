import React, { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getDetailProducts } from '../../features/action/productAction';
import { getOrCreateChat } from '../../features/action/chatAction'; // ✅ ADD THIS IMPORT
import { handleError, handleSuccess } from '../../component/common/tosters';
import { clearMessage } from '../../features/slices/productSlice';
import Loader from '../../component/common/loader';

export default function DetailPage() {
  const [image, setImage] = useState("")
  const [number, setnumber] = useState("Show phone number")
  const { currentUser } = useSelector((state) => state.auth)

  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(getDetailProducts(id))
  }, [id, dispatch])

  const { currentProduct, message, messageType, loading } = useSelector((state) => state.product)
  const product = currentProduct?.product
  const user = currentProduct?.userData;
  
  const [selectedImage, setSelectedImage] = useState(product?.images[0]);
  const [showQuantity, setShowQuantity] = useState(1);
  const [currentIndex, setCurrentIndex] = useState(0);
  const imageCount = product?.images?.length || 0;

  const handleNumber = () => {
    if (currentUser?.email) {
      setnumber(user?.user?.phone);
    } else {
      navigate('/login')
    }
  }

  // ✅ NEW FUNCTION FOR STARTING CHAT
  // const handleStartChat = async () => {
  //   if (!currentUser) {
  //     navigate('/login');
  //     return;
  //   }

  //   try {
  //     console.log('Starting chat for product:', product?._id);
  //     const result = await dispatch(getOrCreateChat(product?._id)).unwrap();
      
  //     console.log('Chat creation result:', result);
      
  //     if (result.status === 1) {
  //       // Successfully chat create hone par chats page par redirect karo
  //       navigate('/chats');
  //     } else {
  //       alert(result.message || 'Failed to start chat');
  //     }
  //   } catch (error) {
  //     console.error('Chat creation error:', error);
  //     alert(error?.message || 'Failed to start chat');
  //   }
  // };

  // ✅ UPDATED CHAT FUNCTION - Better error handling
const handleStartChat = async () => {
  if (!currentUser) {
    navigate('/login');
    return;
  }

  try {
    console.log('Starting chat for product:', product?._id);
    
    // ✅ Check if product exists
    if (!product?._id) {
      alert('Product information not available');
      return;
    }

    const result = await dispatch(getOrCreateChat(product._id)).unwrap();
    
    console.log('Chat creation result:', result);
    
    if (result.status === 1) {
      // Successfully chat create hone par chats page par redirect karo
      navigate('/chats');
    } else {
      alert(result.message || 'Failed to start chat');
    }
  } catch (error) {
    console.error('Chat creation error:', error);
    
    // ✅ Better error message based on error type
    if (error?.status === 401) {
      alert('Please login again to start chat');
      navigate('/login');
    } else if (error?.message?.includes('JSON')) {
      alert('Server error. Please try again later.');
    } else {
      alert(error?.message || 'Failed to start chat');
    }
  }
};
  const handleLeft = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? imageCount - 1 : prev - 1
    );
  };

  const handleRight = () => {
    setCurrentIndex((prev) =>
      prev === imageCount - 1 ? 0 : prev + 1
    );
  }

  useEffect(() => {
    if (messageType == 1) {
      handleSuccess(message)
    }
    else if (messageType == 0) {
      handleError(message)
    }
    if (messageType !== null) {
      dispatch(clearMessage());
    }
  }, [message, messageType, dispatch])

  return (
    <div className='w-screen min-h-screen bg-white flex flex-col items-center py-6 relative'>
      {loading && <Loader />}
      
      {/* Main Content Container */}
      <div className='w-[95%] lg:w-[90%] xl:w-[80%] flex flex-col lg:flex-row gap-6'>
        
        {/* Left Section - Images & Details */}
        <div className='w-full lg:w-3/5 flex flex-col gap-6'>
          
          {/* Image Gallery */}
          <div className='w-full bg-gray-50 rounded-2xl shadow-sm overflow-hidden border border-gray-200'>
            <div className="w-full relative overflow-hidden rounded-2xl">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {product?.images?.map((image, key) => (
                  <div key={key} className="w-full flex-shrink-0">
                    <img
                      src={image.imageUrl}
                      alt={`${product?.title} - Image ${key + 1}`}
                      className="w-full h-[450px] object-contain cursor-pointer bg-white"
                    
                    />
                  </div>
                ))}
              </div>

              {/* Navigation Arrows */}
              {imageCount > 1 && (
                <>
                  <button
                    onClick={handleLeft}
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
                  >
                    <i className="fa-solid fa-chevron-left text-sm"></i>
                  </button>

                  <button
                    onClick={handleRight}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
                  >
                    <i className="fa-solid fa-chevron-right text-sm"></i>
                  </button>
                </>
              )}

              {/* Image Counter */}
              {imageCount > 1 && (
                <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-3 py-1 rounded-full text-xs">
                  {currentIndex + 1} / {imageCount}
                </div>
              )}
            </div>
          </div>

          {/* Product Details */}
          <div className='bg-white rounded-2xl shadow-sm p-6 border border-gray-200'>
            <div className='flex flex-col gap-5'>
              <div className='flex flex-col gap-3 border-b border-gray-100 pb-5'>
                <p className='text-2xl font-bold text-gray-900'>Rs {product?.price?.toLocaleString()}</p>
                <p className='text-lg font-medium text-gray-800 leading-snug'>{product?.title}</p>
                <div className='flex items-center gap-2 text-gray-600'>
                  <i className='fa-solid fa-location-dot text-red-500 text-sm'></i>
                  <span className='text-sm'>{user?.user?.city}</span>
                </div>
              </div>
              
              <div className='flex flex-col gap-3'>
                <p className='text-lg font-semibold text-gray-900'>Description</p>
                <p className='text-sm text-gray-700 leading-relaxed'>{product?.description}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section - Seller Info & Actions */}
        <div className='w-full lg:w-2/5 flex flex-col gap-6'>
          
          {/* Seller Info Card */}
          <div className='bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden'>
            <div className="p-5">
              <div 
                className="flex items-center justify-between py-3 cursor-pointer hover:bg-gray-50 rounded-lg px-2 transition-colors"
                onClick={() => navigate(`/public-profile/${product?.postedBy}`)}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center shadow-md">
                    <i className="fa-solid fa-user text-white text-lg"></i>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Posted by</p>
                    <p className="text-base font-semibold text-gray-900">{`${user?.user?.firstName} ${user?.user?.lastName}`}</p>
                  </div>
                </div>
                <div>
                  <i className="fa-solid fa-chevron-right text-gray-400 text-sm"></i>
                </div>
              </div>
              
              <div className='w-full h-px bg-gray-100 my-4'></div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                    <i className="fa-solid fa-calendar-days text-blue-500 text-sm"></i>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Member Since</p>
                    <p className="text-sm font-medium text-gray-900">{user?.user?.createdAt}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                    <i className="fa-solid fa-rectangle-ad text-green-500 text-sm"></i>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Active Ads</p>
                    <p className="text-sm font-medium text-gray-900">{user?.products}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className='bg-white rounded-2xl shadow-sm border border-gray-200 p-5 sticky top-6'>
            <div className='flex flex-col gap-3'>
              <button 
                className='w-full bg-blue-600 hover:bg-blue-700 text-white text-base font-medium py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2'
                onClick={handleNumber}
              >
                <i className='fa-solid fa-phone text-sm'></i>
                <span className='text-sm'>{number}</span>
              </button>
              
              {/* ✅ UPDATED CHAT BUTTON */}
              <button 
                className='w-full border border-gray-300 hover:border-blue-500 text-gray-700 hover:text-blue-600 text-base font-medium py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 hover:bg-blue-50'
                onClick={handleStartChat}
              >
                <i className='fa-solid fa-comment text-sm'></i>
                <span className='text-sm'>Start Chat</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}