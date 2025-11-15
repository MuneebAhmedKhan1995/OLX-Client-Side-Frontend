import React, { useEffect, useState } from 'react';
import ProductCart from '../../component/user/ProductCart';
import { useDispatch, useSelector } from 'react-redux';
import {
  getMyProducts,
  getprofile,
  updateMyProduct,
  updateProfile,
} from '../../features/action/userAction';
import { handleError, handleSuccess } from '../../component/common/tosters';
import { clearMessage } from '../../features/slices/userSlice';
import { getAllUserCategories, getPublicProfile } from '../../features/action/productAction';
import Loader from '../../component/common/loader';
import UserDropdown from '../../component/user/userDropDown';
import { useParams } from 'react-router-dom';

export default function Profile() {
  const dispatch = useDispatch();
  const userId = useParams('id')
  
  useEffect(() => {
    dispatch(getPublicProfile(userId.id || ""));
  }, [dispatch]);
  
  const url = window.location.href;
  const [copySuccess, setCopySuccess] = useState('');

  const handleCopyClick = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopySuccess('Copied!');
    } catch (err) {
      setCopySuccess('Failed to copy!');
      console.error('Failed to copy text: ', err);
    }
    setTimeout(() => {
      setCopySuccess('');
    }, 2000);
  };

  const { currentUser, products, message, messageType, loading } = useSelector(
    (state) => state.product
  );

  useEffect(() => {
    if (messageType === 1) handleSuccess(message);
    else if (messageType === 0) handleError(message);
    if (messageType !== null) dispatch(clearMessage());
  }, [message, messageType, dispatch]);

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex flex-col items-center py-8 px-4 scroll-smooth relative">
      {loading && <Loader />}
      
      <div className="w-full max-w-6xl grid lg:grid-cols-[350px_1fr] grid-cols-1 gap-8">
        
        {/* === PROFILE INFO SIDEBAR === */}
        <div className="flex flex-col items-center">
          {/* Profile Image Container */}
          <div className="w-full bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-6 shadow-xl mb-6">
            <div className="flex flex-col items-center">
              {currentUser?.image ? (
                <div className="w-48 h-48 rounded-full border-4 border-white/30 shadow-2xl overflow-hidden mb-4">
                  <img
                    src={currentUser.image?.image}
                    className="w-full h-full object-cover"
                    alt={`${currentUser.firstName} ${currentUser.lastName}`}
                  />
                </div>
              ) : (
                <div className="w-48 h-48 rounded-full bg-white/20 border-4 border-white/30 flex items-center justify-center shadow-2xl mb-4">
                  <i className='fa-solid fa-user text-white text-7xl'></i>
                </div>
              )}
              
              {/* Share Button */}
              <button
                onClick={handleCopyClick}
                className="w-full bg-white/20 hover:bg-white/30 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-3 backdrop-blur-sm border border-white/20 hover:border-white/40"
              >
                {copySuccess ? (
                  <span className="flex items-center gap-2">
                    <i className="fa-solid fa-check"></i>
                    {copySuccess}
                  </span>
                ) : (
                  <>
                    <i className="fa-solid fa-share-nodes"></i>
                    <span>Share Profile</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Location Info */}
          <div className="w-full bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center gap-4 p-3 bg-blue-50 rounded-xl">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <i className="fa-solid fa-location-dot text-blue-600 text-lg"></i>
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Location</p>
                <p className="text-lg font-semibold text-gray-900">{currentUser?.city || 'Not specified'}</p>
              </div>
            </div>
          </div>
        </div>

        {/* === MAIN CONTENT === */}
        <div className="flex flex-col w-full py-2 gap-8">
          {/* Header Section */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              {`${currentUser?.firstName || ''} ${currentUser?.lastName || ''}`}
            </h1>
            <p className="text-gray-600 text-lg">Member since {new Date().getFullYear()}</p>
          </div>

          {/* Ads Section */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                  <i className="fa-solid fa-rectangle-ad text-blue-600"></i>
                  My Ads
                </h2>
                <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold">
                  {products?.length || 0} items
                </span>
              </div>

              {products?.length > 0 ? (
                <div className="w-full grid xl:grid-cols-3 lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-1 gap-6">
                  {products.map((item, j) => (
                    <ProductCart 
                      key={j} 
                      showAction={false} 
                      showGrid={true}  
                      product={item}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="fa-solid fa-rectangle-xmark text-gray-400 text-3xl"></i>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-600 mb-2">No Ads Available</h3>
                  <p className="text-gray-500">This user hasn't posted any ads yet.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
