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
import {  getAllUserCategories, getPublicProfile } from '../../features/action/productAction';
import Loader from '../../component/common/loader';

export default function ManageProfile() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getprofile());
    dispatch(getAllUserCategories());
  }, [dispatch]);

  const { currentUser, products, message, messageType, loading } = useSelector(
    (state) => state.user
  );
  const { categories } = useSelector((state) => state.product);

  const [showImages, setShowImages] = useState({});
  const [data, setData] = useState({});

  useEffect(() => {
    setData(currentUser)
  }, [currentUser])

  const handelField = (e) => {
    if (e.target.type === 'file') {
      setData({ ...data, [e.target.name]: e.target.files[0] });
    } else {
      setData({ ...data, [e.target.name]: e.target.value });
    }
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('firstName', data.firstName);
    formData.append('lastName', data.lastName);
    formData.append('email', data.email);
    formData.append('city', data.city);
    formData.append('phone', data.phone);
    formData.append('imageId', currentUser.image?.publicId);

    if (data.images) {
      formData.append('images', data.images);
    }

    dispatch(updateProfile(formData));
  };

  useEffect(() => {
    if (messageType === 1) handleSuccess(message);
    else if (messageType === 0) handleError(message);
    if (messageType !== null) dispatch(clearMessage());
  }, [message, messageType, dispatch]);

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex flex-col items-center py-8 px-4">
      {loading && <Loader />}
      
      <div className="w-full max-w-2xl">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Manage Profile</h1>
          <p className="text-gray-600">Update your personal information and profile settings</p>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          {/* Card Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4">
            <h2 className="text-xl font-semibold text-white flex items-center gap-2">
              <i className="fa-solid fa-user-pen"></i>
              Update Profile Information
            </h2>
          </div>

          {/* Form Section */}
          <div className="p-6">
            <form className="space-y-6">
              {/* Two Column Layout for Name Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <i className="fa-solid fa-signature text-blue-500 mr-2"></i>
                    First Name
                  </label>
                  <input
                    type="text"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
                    placeholder="Enter first name"
                    name="firstName"
                    value={data?.firstName || ''}
                    onChange={handelField}
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <i className="fa-solid fa-signature text-blue-500 mr-2"></i>
                    Last Name
                  </label>
                  <input
                    type="text"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
                    placeholder="Enter last name"
                    name="lastName"
                    value={data?.lastName || ''}
                    onChange={handelField}
                  />
                </div>
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <i className="fa-solid fa-envelope text-blue-500 mr-2"></i>
                  Email Address
                </label>
                <input
                  type="email"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
                  placeholder="your@email.com"
                  name="email"
                  value={data?.email || ''}
                  onChange={handelField}
                />
              </div>

              {/* City Field */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <i className="fa-solid fa-city text-blue-500 mr-2"></i>
                  City
                </label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
                  placeholder="Enter your city"
                  name="city"
                  value={data?.city || ''}
                  onChange={handelField}
                />
              </div>

              {/* Phone Field */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <i className="fa-solid fa-phone text-blue-500 mr-2"></i>
                  Phone Number
                </label>
                <input
                  type="tel"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
                  placeholder="+92 3XX XXXXXXX"
                  name="phone"
                  value={data?.phone || ''}
                  onChange={handelField}
                />
              </div>

              {/* Profile Image Upload */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <i className="fa-solid fa-camera text-blue-500 mr-2"></i>
                  Profile Image
                </label>
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <input
                      type="file"
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                      name="images"
                      onChange={handelField}
                      accept="image/*"
                    />
                  </div>
                  {currentUser?.image && (
                    <div className="w-16 h-16 rounded-full border-4 border-blue-200 overflow-hidden">
                      <img 
                        src={currentUser.image.image} 
                        alt="Profile" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-1">Upload a new profile picture (JPG, PNG, JPEG)</p>
              </div>

              {/* Update Button */}
              <div className="pt-6">
                <button
                  type="button"
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2"
                  onClick={handleUpdate}
                >
                  <i className="fa-solid fa-floppy-disk"></i>
                  Update Profile
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Current Profile Preview */}
        {currentUser && (
          <div className="mt-8 bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <i className="fa-solid fa-eye text-green-500"></i>
              Current Profile Preview
            </h3>
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
              {currentUser?.image ? (
                <img 
                  src={currentUser.image.image} 
                  alt="Profile" 
                  className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-md"
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl">
                  <i className="fa-solid fa-user"></i>
                </div>
              )}
              <div>
                <p className="font-semibold text-gray-900">{`${currentUser.firstName} ${currentUser.lastName}`}</p>
                <p className="text-sm text-gray-600">{currentUser.email}</p>
                <p className="text-sm text-gray-500">{currentUser.city} • {currentUser.phone}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}