// import React, { useState } from 'react'
// import { useDispatch } from 'react-redux';
// import { useNavigate } from 'react-router-dom';
// import { searchProducts } from '../../features/action/productAction';

// export default function SearchBar() {
//       const [data, setData] = useState({});
// const dispatch= useDispatch();
//     const navigate = useNavigate();

//   const handelField = (e) => {

//       setData({ ...data, [e.target.name]: e.target.value });

//   };

// const handleSearch=(e)=>{
//   // e.defaultPrevent();
// const seach=  dispatch(searchProducts(data))
// // console.log(data);

// }
//   return (
//  <div className='w-[100%] h-100 flex flex-col items-center justify-center gap-10 bg-blue-950 text-white'>
//         <div className='flex flex-col items-center text-center'>
//           <p className='text-2xl font-bold'>Find Your Needs Here</p>
//           <p className='text-lg italic'>Everything you’re looking for, all in one place</p>
//         </div>
//         <div className='w-[100%] flex sm:flex-row flex-col items-center  justify-center rounded-2xl'>
//           <input type="text" onChange={handelField} placeholder='Search your Item' name='title' className='sm:w-[20%] w-[80%] py-2 px-1 border-2 sm:rounded-l-lg sm:rounded-t-none rounded-t-lg border-white text-white sm:border-r-0 focus:outline-0' />
//           <input type="text" onChange={handelField} placeholder='Enter city' name='city' className='sm:w-[20%] w-[80%] py-2 px-1 border-2 border-white text-white  focus:outline-0' />
//           <input type="text" onChange={handelField} placeholder='Min price' name='priceMin' className='sm:w-[20%] w-[80%] py-2 px-1 border-2 border-white text-white sm:border-r-0 focus:outline-0' />
//           <input type="text" onChange={handelField} placeholder='Max price' name='priceMax' className='sm:w-[20%] w-[80%] py-2 px-1 border-2 border-white text-white sm:border-r-0 focus:outline-0' />
//           <button
//           onClick={handleSearch}
//           className='sm:w-20 w-[80%] px-1  border-2 white text-white py-2  sm:rounded-r-lg sm:rounded-l-none  rounded-b-lg'><i className='fa-solid fa-search'></i></button>
//         </div>

//       </div>
//   )
// }


import React from 'react';

export default function HeroSection() {
  return (
    <div className="w-full relative bg-gray-100">
      {/* Background Image */}
      <div 
        className="w-full h-96 bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: 'url("/assets/images/hero-banner.jpg")', // یہاں اپنی تصویر کا path دیں
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        
        {/* Content */}
        <div className="relative z-10 text-center text-white px-4">
          {/* Sale Banner */}
          <div className="mb-6">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-wider">
              END OF SEASON<br />SALE
            </h1>
          </div>

          {/* Main Text */}
          <div className="mb-8">
            <p className="text-xl md:text-2xl font-medium mb-2">
              Shop your favorite MoltyFoam products
            </p>
            <p className="text-lg md:text-xl">
              from the comfort of home
            </p>
          </div>

          {/* Discount Offer */}
          <div className="mb-8">
            <p className="text-xl md:text-2xl font-semibold">
              Get FREE delivery with incredible discounts
            </p>
          </div>

          {/* Appointment Button */}
          <div className="mt-6">
            <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 px-8 rounded-lg text-lg transition duration-300 transform hover:scale-105">
              Book your Appointment Today
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}