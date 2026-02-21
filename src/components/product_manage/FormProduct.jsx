import React, { useEffect, useState } from "react";
import { createProduct } from "../../api/Product";
import toast from "react-hot-toast";
import { Filter, ArrowUpDown, Package, X, Save } from "lucide-react";
import { NavLink, useNavigate, Link } from "react-router-dom";

const initialState = {
  productId: "", 
  productName: "",
  unit: "",
  purchasePrice: 0, 
  salePrice: 0,
  minStock: 0,
};
const FormProduct = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialState);
  useEffect(() => {}, []);
  const handleOnChange = (e) => {
    console.log(e.target.name, e.target.value);
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleOnSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await createProduct(form);
      console.log(res);
      setForm(initialState);
      toast.success("Saved " + res.data.productName + " successfully");
      navigate("/products");
    } catch (err) {
      console.log(err);

      const errorMsg =
        err.response?.data?.message || "Error saving data";
      toast.error(errorMsg);
    }
  };
  return (
    <div className="w-full bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
      {/* ส่วนของคำว่า Product Management */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Product Management
          </h1>
        </div>

        
      </div>

      {/* ส่วนของแท็บด้านบนตาราง */}
      <div className="flex items-center justify-between border-b border-gray-100 mb-6">
        <div className="flex gap-8">
          <button className="pb-3 border-b-2 border-transparent text-gray-400 font-medium text-sm hover:text-gray-600">
            <NavLink to={"/products"}>Products</NavLink>
          </button>
          <button className="pb-3 border-b-2 border-transparent text-gray-400 font-medium text-sm hover:text-gray-600">
            <NavLink to={"/display-inactive-p"}>Inactive Products</NavLink>
          </button>
          <button className="pb-3 border-b-2 border-blue-500 text-blue-600 font-semibold text-sm">
            <NavLink to={"/form-product"}>Add Product</NavLink>
          </button>
        </div>
      </div>

      <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-xl border border-gray-100">

        <div className="flex items-center gap-3 mb-8 border-b border-gray-100 pb-4">
          <div className="p-3 bg-blue-100 rounded-xl text-blue-600">
            <Package size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800">Add Product</h2>
          </div>
        </div>

    
        <form
          action="post"
          onSubmit={handleOnSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product ID
            </label>
            <input
              id="productId"
              type="text"
              name="productId"
              value={form.productId}
              onChange={handleOnChange}
              placeholder="Enter Product ID"
              required
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-orange-500/10 outline-none transition-all duration-200"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product Name
            </label>
            <input
              id="productName"
              type="text"
              name="productName"
              value={form.productName}
              onChange={handleOnChange}
              placeholder="Enter Product Name"
              required
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-orange-500/10 outline-none transition-all duration-200"
            />
          </div>


          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Unit
            </label>
            <input
              id="unit"
              type="text"
              name="unit"
              value={form.unit}
              onChange={handleOnChange}
              placeholder="Enter Unit"
              required
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-orange-500/10 outline-none transition-all duration-200"
            />
          </div>

   
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Purchase Price
            </label>
            <input
              id="purchasePrice"
              type="number"
              name="purchasePrice"
              value={form.purchasePrice}
              onChange={handleOnChange}
              placeholder="Enter Purchase Price"
              min="1"
              max="999999.9"
              step="any"
              required
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-orange-500/10 outline-none transition-all duration-200"
            />
          </div>


          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Sale Price
            </label>
            <input
              id="salePrice"
              type="number"
              name="salePrice"
              value={form.salePrice}
              onChange={handleOnChange}
              placeholder="Enter Sale Price"
              min="1"
              max="999999.9"
              step="any"
              required
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-orange-500/10 outline-none transition-all duration-200"
            />
          </div>

  
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Min Stock
            </label>
            <input
              id="minStock"
              type="number"
              name="minStock"
              value={form.minStock}
              onChange={handleOnChange}
              placeholder="Enter Min Stock"
              min="1"
              max="999999"
              step="1"
              required
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-orange-500/10 outline-none transition-all duration-200"
            />
          </div>

          <div className="md:col-span-2 flex justify-end gap-3 mt-6 pt-6 border-t border-gray-100">
            <Link to={"/products"}>
              <button
                type="button"
                className="flex items-center gap-2 px-6 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium transition-colors"
              >
                <X size={18} /> Cancel
              </button>
            </Link>

            <button
              type="submit"
              className="flex items-center gap-2 px-8 py-2.5 rounded-lg bg-blue-500 from-blue-500 to-blue-600 text-white font-bold hover:shadow-lg hover:shadow-orange-500/30 transform hover:-translate-y-0.5 transition-all duration-200"
            >
              <Save size={18} /> Save
            </button>
          </div>
        </form>
      </div>
    </div>
    
  );
};

export default FormProduct;
