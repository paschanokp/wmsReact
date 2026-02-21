import React, { useEffect, useState } from "react";
import { Package, Save, X, ArrowUpDown, Filter } from "lucide-react";
import toast from "react-hot-toast";
import { createPurchase } from "../../api/Purchase";
import useWmsStore from "../../store/wms-store";
import { Link, useNavigate } from "react-router-dom";

const initialState = {
  date: new Date().toISOString().split("T")[0],
  productId: "",
  quantity: "",
};

const FormPurchase = () => {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [pageSize] = useState(100);
  const products = useWmsStore((state) => state.products);
  const getProduct = useWmsStore((state) => state.getProduct);
  const [form, setForm] = useState(initialState);
  const totalPrice = (form.purchasePrice || 0) * (form.quantity || 0);

  useEffect(() => {
    getProduct(page, pageSize);
  }, [page, pageSize]);

  // ค้นหาข้อมูลสินค้าเมื่อ productId เปลี่ยนแปลง
  useEffect(() => {
    if (form.productId) {
      const selectedProduct = products.find(
        (item) => item.productId === form.productId,
      );

      if (selectedProduct) {
        setForm((prev) => ({
          ...prev,
          productName: selectedProduct.productName,
          unit: selectedProduct.unit,
          purchasePrice: selectedProduct.purchasePrice,
        }));
      } else {
        setForm((prev) => ({
          ...prev,
          productName: "",
          unit: "",
          purchasePrice: 0,
        }));
      }
    }
  }, [form.productId, products]);

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    if (name === "quantity" || name === "purchasePrice") {
      const val = value === "" ? "" : Number(value);
      setForm({ ...form, [name]: val });
    } else {
      setForm({ ...form, [name]: value });
    }
  };
  const handleOnSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await createPurchase(form);
      console.log(res);
      toast.success("Saved " + res.data.purchaseId + " successfully");
      setForm(initialState);
      navigate("/purchases");
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Error saving data";
      toast.error(errorMsg);
    }
  };

  return (
    <div className="w-full bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
      {/* ส่วนของคำว่า Purchase Order Management */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Purchase Order Management
          </h1>
        </div>

        
      </div>

      <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
        <div className="flex items-center gap-3 mb-8 border-b border-gray-100 pb-4">
          <div className="p-3 bg-blue-100 rounded-xl text-blue-600">
            <Package size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800">
              Add Purchase Order
            </h2>
          </div>
        </div>

        <form
          action="post"
          onSubmit={handleOnSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Order Date
            </label>
            <input
              id="date"
              type="date"
              value={form.date}
              onChange={handleOnChange}
              name="date"
              required
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-200"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product ID
            </label>
            <input
              type="text"
              value={form.productId}
              onChange={handleOnChange}
              placeholder="Enter product id to search"
              name="productId"
              id="productId"
              required
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-200"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product Name
            </label>
            <input
              type="text"
              value={form.productName}
              disabled
              name="productName"
              id="productName"
              className="bg-gray-300 w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-200"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Unit
            </label>
            <input
              type="text"
              value={form.unit}
              disabled
              name="unit"
              id="unit"
              className="bg-gray-300 w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-200"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Purchase Price
            </label>
            <input
              id="purchasePrice"
              type="number"
              value={form.purchasePrice}
              disabled
              name="purchasePrice"
              className="bg-gray-300 w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-200"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Quantity
            </label>
            <input
              id="quantity"
              type="number"
              value={form.quantity}
              onChange={handleOnChange}
              placeholder="Enter quantity"
              name="quantity"
              min="1"
              max="999999.9"
              step="1"
              required
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-200"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Total
            </label>
            <input
              id="totalPrice"
              type="text"
              value={totalPrice.toLocaleString()}
              disabled
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-200"
            />
          </div>

          <div className="md:col-span-2 flex justify-end gap-3 mt-6 pt-6 border-t border-gray-100">
            <Link to={"/purchases"}>
              <button
                type="button"
                className="flex items-center gap-2 px-6 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium transition-colors"
              >
                <X size={18} /> Cancel
              </button>
            </Link>

            <button
              type="submit"
              disabled={!form.productName}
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

export default FormPurchase;
