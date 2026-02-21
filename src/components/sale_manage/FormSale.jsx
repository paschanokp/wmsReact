import React, { useEffect, useState } from "react";
import { Package, Save, Plus, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import useWmsStore from "../../store/wms-store";
import { createSale } from "../../api/Sale";
import { Filter, X } from "lucide-react";
import { NavLink, Link, useNavigate } from "react-router-dom";

const FormSale = () => {
  const navigate = useNavigate()
  const products = useWmsStore((state) => state.products);
  const customers = useWmsStore((state) => state.customers);
  const getProduct = useWmsStore((state) => state.getProduct);
  const getCustomer = useWmsStore((state) => state.getCustomer);

  const [cusId, setCusId] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [currentProduct, setCurrentProduct] = useState({
    productId: "",
    productName: "",
    salePrice: 0,
    quantity: 1,
  });

  const [orderDetails, setOrderDetails] = useState([]);

  useEffect(() => {
    getProduct(1, 100);
    getCustomer(1, 100);
  }, []);

  useEffect(() => {
    if (cusId) {
      const foundCustomer = customers.find(
        (c) => String(c.cusId) === String(cusId),
      );
      setCustomerName(foundCustomer ? foundCustomer.cusName : "");
    } else {
      setCustomerName("");
    }
  }, [cusId, customers]);

  useEffect(() => {
    if (currentProduct.productId) {
      const foundProduct = products.find(
        (p) => String(p.productId) === String(currentProduct.productId),
      );
      if (foundProduct) {
        setCurrentProduct((prev) => ({
          ...prev,
          productName: foundProduct.productName,
          salePrice: foundProduct.salePrice,
        }));
      } else {
        setCurrentProduct((prev) => ({
          ...prev,
          productName: "",
          salePrice: 0,
        }));
      }
    }
  }, [currentProduct.productId, products]);

  const handleAddProduct = () => {
    if (!currentProduct.productName) {
      toast.error("Not Found Product");
      return;
    }
    if (currentProduct.quantity <= 0 || currentProduct.quantity === "") {
      toast.error("Please Enter correct quantity");
      return;
    }

    const existingIndex = orderDetails.findIndex(
      (item) => item.productId === currentProduct.productId,
    );

    if (existingIndex > -1) {
      const updatedDetails = [...orderDetails];
      updatedDetails[existingIndex].quantity += Number(currentProduct.quantity);
      setOrderDetails(updatedDetails);
    } else {
      setOrderDetails([
        ...orderDetails,
        { ...currentProduct, quantity: Number(currentProduct.quantity) },
      ]);
    }

    setCurrentProduct({
      productId: "",
      productName: "",
      salePrice: 0,
      quantity: 1,
    });
  };

  const handleRemoveProduct = (indexToRemove) => {
    setOrderDetails(orderDetails.filter((_, index) => index !== indexToRemove));
  };

  const grandTotal = orderDetails.reduce(
    (total, item) => total + item.salePrice * item.quantity,
    0,
  );

  const handleOnSubmit = async (e) => {
    e.preventDefault();

    if (!customerName) {
      toast.error("Customer not found");
      return;
    }

    if (orderDetails.length === 0) {
      toast.error("Plase enter product on cart");
      return;
    }

    const payload = {
      cusId: cusId,
      orderDetails: orderDetails.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
      })),
    };

    try {
      const res = await createSale(payload);
      navigate('/sale')
      toast.success("Saved successfully SaleID: " + res.data.saleId);
      setCusId("");
      setOrderDetails([]);
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Error saving data";
      toast.error(errorMsg);
    }
  };

  return (
    <div className="w-full bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Sale Order Management
          </h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
        <div className="flex items-center gap-3 mb-8 border-b border-gray-100 pb-4">
          <div className="p-3 bg-blue-100 rounded-xl text-blue-600">
            <Package size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800">Add Sale Order</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 bg-blue-50/50 p-6 rounded-2xl border border-gray-100">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Customer ID
            </label>
            <input
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-200"
              type="text"
              value={cusId}
              onChange={(e) => setCusId(e.target.value)}
              required
              placeholder="Enter customer id to search"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Customer Name
            </label>
            <input
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-blue-100 text-gray-500 font-medium cursor-not-allowed outline-none"
              type="text"
              value={customerName}
              disabled
              placeholder="Customer Name"
            />
          </div>
        </div>
        <div className="mb-8 p-6 border border-blue-100 rounded-2xl bg-blue-50/30">
          <h3 className="font-bold mb-4 flex items-center gap-2 text-blue-500">
            <Plus
              size={20}
              className="bg-blue-600 text-white rounded-full p-0.5"
            />
            Add Product
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
            <div className="md:col-span-1">
              <label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">
                Product ID
              </label>
              <input
                className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                type="text"
                required
                value={currentProduct.productId}
                onChange={(e) =>
                  setCurrentProduct({
                    ...currentProduct,
                    productId: e.target.value,
                  })
                }
              />
            </div>
            <div className="md:col-span-1">
              <label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">
                Product Name
              </label>
              <input
                className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-blue-100 text-gray-600"
                type="text"
                value={currentProduct.productName}
                disabled
              />
            </div>
            <div className="md:col-span-1">
              <label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">
                Sale Price
              </label>
              <input
                className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-blue-100 text-right"
                type="text"
                value={currentProduct.salePrice.toLocaleString()}
                disabled
              />
            </div>
            <div className="md:col-span-1">
              <label className="text-xs font-bold text-blue-700 uppercase mb-1 block">
                Quantity
              </label>
              <input
                className="w-full px-3 py-2 rounded-lg border-2 border-blue-200 focus:border-blue-500 outline-none transition-all font-bold text-blue-600"
                type="number"
                min="1"
                value={currentProduct.quantity}
                onChange={(e) => {
                  const val =
                    e.target.value === "" ? "" : Number(e.target.value);
                  setCurrentProduct({ ...currentProduct, quantity: val });
                }}
              />
            </div>
            <div className="md:col-span-1">
              <button
                type="button"
                onClick={handleAddProduct}
                disabled={!currentProduct.productName}
                className={`w-full py-2.5 rounded-lg text-white font-bold flex justify-center items-center gap-1 shadow-md transition-all ${
                  !currentProduct.productName
                    ? "bg-blue-300 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 hover:shadow-blue-500/30 active:scale-95"
                }`}
              >
                <Plus size={18} /> Add
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-100 mb-8">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-blue-500 text-white">
              <tr>
                <th className="p-4 font-semibold">Product ID</th>
                <th className="p-4 font-semibold">Product Name</th>
                <th className="p-4 font-semibold text-right">Sale Price</th>
                <th className="p-4 font-semibold text-center">Quantity</th>
                <th className="p-4 font-semibold text-right">Total</th>
                <th className="p-4 font-semibold text-center">Manage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orderDetails.length > 0 ? (
                orderDetails.map((item, index) => (
                  <tr
                    key={index}
                    className="hover:bg-blue-50 transition-colors"
                  >
                    <td className="p-4 text-gray-600 font-mono text-xs">
                      {item.productId}
                    </td>
                    <td className="p-4 text-gray-800 font-medium">
                      {item.productName}
                    </td>
                    <td className="p-4 text-right text-gray-600">
                      {item.salePrice.toLocaleString()}
                    </td>
                    <td className="p-4 text-center font-bold text-gray-700">
                      {item.quantity}
                    </td>
                    <td className="p-4 text-right font-bold text-blue-600">
                      {(item.salePrice * item.quantity).toLocaleString()}
                    </td>
                    <td className="p-4 text-center">
                      <button
                        onClick={() => handleRemoveProduct(index)}
                        className="p-2 text-blue-400 hover:text-blue-600 hover:bg-red-50 rounded-full transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="p-12 text-center text-gray-400 italic"
                  >
                    No Product in cart
                  </td>
                </tr>
              )}
            </tbody>
            {orderDetails.length > 0 && (
              <tfoot>
                <tr className="bg-blue-50 border-t-2 border-blue-100">
                  <td
                    colSpan="4"
                    className="p-5 text-right text-blue-900 font-bold text-lg"
                  >
                    Total
                  </td>
                  <td className="p-5 text-right text-blue-600 font-black text-2xl">
                    {grandTotal.toLocaleString()}
                  </td>
                  <td className="p-5 bg-white"></td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>

        <div className="flex justify-end gap-4 pt-8 border-t border-gray-100">
          <Link to={"/sale"}>
            <button
              type="button"
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-300 text-gray-700 hover:bg-blue-50 font-medium transition-all"
            >
              <X size={20} /> Cancel
            </button>
          </Link>

          <button
            onClick={handleOnSubmit}
            disabled={orderDetails.length === 0 || !customerName}
            className={`flex items-center gap-2 px-10 py-3 rounded-xl font-bold text-white text-lg shadow-lg transition-all transform hover:-translate-y-1 ${
              orderDetails.length === 0 || !customerName
                ? "bg-blue-300 cursor-not-allowed"
                : "bg-blue-500 hover:bg-blue-600 hover:shadow-blue-500/40"
            }`}
          >
            <Save size={22} /> Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default FormSale;
