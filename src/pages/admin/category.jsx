import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { addCategory, deleteCategory, getAllCategories, updatedCategory } from '../../features/action/adminAction';
import { handleError, handleLoading, handleSuccess } from '../../component/common/tosters';
import { clearMessage } from '../../features/slices/adminSlice';
import Loader from '../../component/common/loader';

export default function Category() {
  const dispatch = useDispatch();
  const [showUpdateBox, setShowUpdateBox] = useState(false);
  const [showAddCat, setShowAddCat] = useState(false);
  const [formData, setFormData] = useState({});
  const [editFormData, setEditFormData] = useState({});

  const { categories, loading, message, messageType } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(getAllCategories());
  }, [dispatch]);

  // Debug: Check actual image structure
  useEffect(() => {
    if (categories.length > 0) {
      console.log('🔍 Actual Image Structure:', categories[0]?.image);
    }
  }, [categories]);

  // Add Category Handler
  const handleAddSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.category) {
      handleError("Category name is required");
      return;
    }

    const data = new FormData();
    data.append("category", formData.category);
    
    if (formData.image) {
      data.append("image", formData.image);
    }

    dispatch(addCategory(data))
      .unwrap()
      .then(() => {
        setShowAddCat(false);
        setFormData({});
      })
      .catch(error => {
        console.error("Add category error:", error);
      });
  };

  // Edit Category Handler
  const handleEdit = (e, category) => {
    e.preventDefault();
    setEditFormData(category);
    setShowUpdateBox(true);
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    
    if (!editFormData?._id) {
      handleError("No category selected to update");
      return;
    }

    const data = new FormData();
    data.append("category", editFormData.category);
    
    if (editFormData.newImage) {
      data.append("image", editFormData.newImage);
    }

    dispatch(updatedCategory({
      id: editFormData._id,
      formData: data
    }))
    .unwrap()
    .then(() => {
      setShowUpdateBox(false);
      setEditFormData({});
    })
    .catch(error => {
      console.error("Update category error:", error);
    });
  };

  const handleFieldChange = (e, isEdit = false) => {
    const { name, value, type, files } = e.target;
    
    if (isEdit) {
      if (type === "file") {
        setEditFormData({ ...editFormData, [name]: files[0] });
      } else {
        setEditFormData({ ...editFormData, [name]: value });
      }
    } else {
      if (type === "file") {
        setFormData({ ...formData, [name]: files[0] });
      } else {
        setFormData({ ...formData, [name]: value });
      }
    }
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      dispatch(deleteCategory(id));
    }
  };

  useEffect(() => {
    if (messageType === 1) {
      handleSuccess(message);
    } else if (messageType === 0) {
      handleError(message);
    }
    
    if (message !== null) {
      dispatch(clearMessage());
    }
  }, [message, messageType, dispatch]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 relative">
      {loading && <Loader/>}
      
      <h2 className="text-2xl font-bold mb-6">Category List</h2>
      
      <div className="flex justify-end h-[100px] items-center">
        <button 
          type="button" 
          className="outline-1 outline-offset-2 p-2 px-3 font-bold rounded bg-blue-100" 
          onClick={() => setShowAddCat(true)}
        >
          Add Category
        </button>
      </div>

      {/* Categories Table */}
      <div className={`overflow-x-auto ${showUpdateBox || showAddCat ? "blur-sm" : ""}`}>
        <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
          <thead className="bg-gray-800 text-white">
            <tr>
              <th className="py-3 px-4 text-left">Image</th>
              <th className="py-3 px-4 text-left">Name</th>
              <th className="py-3 px-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories?.length > 0 ? (
              categories.map((category) => (
                <tr key={category._id} className="hover:bg-gray-100 transition">
                  <td className="py-3 px-4">
                    <img
                      className="w-[100px] h-[100px] object-cover border rounded"
                      src={category?.image?.image || '/default-image.png'} 
                      alt={category.category}
                      onError={(e) => {
                        e.target.src = '/default-image.png';
                        console.log('Image load failed for:', category?.image?.image);
                      }}
                    />
                  </td>
                  <td className="py-3 px-4">{category.category}</td>
                  <td className="py-3 px-4 space-x-2">
                    <button
                      onClick={(e) => handleEdit(e, category)}
                      className="border-1 px-2 hover:bg-green-600 hover:text-white rounded hover:py-1"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(category._id)}
                      className="border-1 px-2 hover:bg-red-600 hover:text-white rounded hover:py-1"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="text-center py-3 text-gray-500">
                  No category available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Update Category Modal */}
      {showUpdateBox && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 md:w-[400px] w-[90%] p-6 bg-blue-50 rounded shadow">
          <h4 className="text-xl font-semibold mb-4">Update category</h4>
          <i 
            className="fa-solid fa-xmark text-3xl text-red-600 font-extrabold absolute right-5 top-5 border-2 border-black rounded p-1 cursor-pointer" 
            onClick={() => setShowUpdateBox(false)}
          ></i>
          <form onSubmit={handleUpdate}>
            <div>
              <label className="block mb-1 font-semibold">Category</label>
              <input
                onChange={(e) => handleFieldChange(e, true)}
                type="text"
                className="w-full border px-3 py-2 rounded"
                placeholder="Category Name"
                name='category'
                value={editFormData.category || ''}
              />
            </div>
            <div>
              <label className="block mb-1 font-semibold">Image</label>
              <input
                onChange={(e) => handleFieldChange(e, true)}
                type="file"
                className="w-full border px-3 py-2 rounded"
                name='newImage'
              />
              {/* Current image display in edit mode */}
              {editFormData?.image?.image && (
                <div className="mt-2">
                  <p className="text-sm text-gray-600">Current Image:</p>
                  <img 
                    src={editFormData.image.image} 
                    alt="Current" 
                    className="w-20 h-20 object-cover border rounded"
                  />
                </div>
              )}
            </div>
            <div className="flex justify-end gap-2 pt-4">
              <button
                type="submit"
                className="border-1 px-2 hover:bg-green-600 hover:text-white rounded hover:py-1"
              >
                Update category
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Add Category Modal */}
      {showAddCat && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 md:w-[400px] w-[90%] p-6 bg-blue-50 rounded shadow">
          <h4 className="text-xl font-semibold mb-4">Add Category</h4>
          <i 
            className="fa-solid fa-xmark text-3xl text-red-600 font-extrabold absolute right-5 top-5 border-2 border-black rounded p-1 cursor-pointer" 
            onClick={() => setShowAddCat(false)}
          ></i>
          <form onSubmit={handleAddSubmit}>
            <div>
              <label className="block mb-1 font-semibold">Name</label>
              <input
                onChange={(e) => handleFieldChange(e)}
                type="text"
                name='category'
                className="w-full border px-3 py-2 rounded"
                placeholder="Category Name"
                required
              />
            </div>
            <div>
              <label className="block mb-1 font-semibold">Image</label>
              <input
                onChange={(e) => handleFieldChange(e)}
                type="file"
                className="w-full border px-3 py-2 rounded"
                name='image'
              />
            </div>
            <div className="flex justify-end gap-2 pt-4">
              <button
                type="submit"
                className="border-1 px-2 hover:bg-green-600 hover:text-white rounded hover:py-1"
              >
                Add category
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}