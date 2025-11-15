import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { searchProducts } from '../../features/action/productAction';

export default function HeaderWithSearch() {
    const [searchData, setSearchData] = useState({
        title: '',
        city: '',
        priceMin: '',
        priceMax: ''
    });
    
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { categories } = useSelector((state) => state.product);

    const handleFieldChange = (e) => {
        setSearchData({ ...searchData, [e.target.name]: e.target.value });
    };

    const handleSearch = (e) => {
        e.preventDefault();
        dispatch(searchProducts(searchData));
    };

    const handleCategoryClick = (categoryId) => {
        navigate(`/productlisting/${categoryId}`);
    };

    return (
        <div className="w-full bg-white border-b border-gray-200">
            {/* Top Bar - Location, Login & Sell */}
           
            {/* Main Search Section */}
            <div className="py-6 px-4">
                <div className="max-w-6xl mx-auto">
                    {/* Search Bar Row */}
                    <div className="flex flex-col lg:flex-row gap-4 items-center">
                        {/* All Categories Button */}
                        <div className="w-full lg:w-auto">
                            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium text-sm flex items-center gap-2 transition duration-200 w-full lg:w-auto justify-center">
                                <i className="fa-solid fa-bars"></i>
                                All Categories
                            </button>
                        </div>

                        {/* Main Search Input */}
                        <div className="flex-1 w-full">
                            <div className="flex bg-white border-2 border-blue-500 rounded-lg overflow-hidden shadow-sm">
                                <input 
                                    type="text" 
                                    name="title"
                                    onChange={handleFieldChange}
                                    placeholder="Find Cars, Mobile Phones and more..."
                                    className="flex-1 px-4 py-3 text-gray-800 focus:outline-none text-sm"
                                />
                                <button 
                                    onClick={handleSearch}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 transition duration-200 font-medium text-sm"
                                >
                                    <i className="fa-solid fa-search"></i> Search
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Advanced Search Filters - Hidden by default, show on focus if needed */}
                </div>
            </div>

            {/* All Categories Section */}
            <div className="bg-gray-50 border-t border-gray-200 py-4 px-4">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-lg font-bold text-gray-800 mb-4">All Categories</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
                        {categories.slice(0, 7).map((category) => (
                            <div 
                                key={category._id}
                                onClick={() => handleCategoryClick(category._id)}
                                className="flex flex-col items-center cursor-pointer group p-3 rounded-lg hover:bg-white hover:shadow-md transition duration-200"
                            >
                                <div className="w-12 h-12 flex items-center justify-center bg-white rounded-full shadow-sm group-hover:shadow-md transition duration-200 mb-2">
                                    <img 
                                        className="w-8 h-8 object-contain rounded" 
                                        src={category?.image?.image || "/default-category.png"} 
                                        alt={category.category}
                                        onError={(e) => {
                                            e.target.src = "/default-category.png";
                                        }}
                                    />
                                </div>
                                <p className="text-xs text-center text-gray-700 font-medium group-hover:text-blue-600 leading-tight">
                                    {category.category.length > 15 
                                        ? `${category.category.substring(0, 15)}...` 
                                        : category.category
                                    }
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Show more categories if available */}
                    {categories.length > 7 && (
                        <div className="text-center mt-4">
                            <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                                View All Categories →
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}