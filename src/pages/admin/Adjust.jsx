import React, { useState } from "react";
import { Settings2, Save, Package, AlertCircle } from "lucide-react";
import toast from "react-hot-toast";
import { createAdjust } from "../../api/Transaction";

const Adjust = () => {
  const [form, setForm] = useState({
    productId: "",
    inventoryQty: 0,
    remark: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: name === "inventoryQty" ? parseInt(value) || 0 : value,
    });
  };

  const handleOnSubmit = async (e) => {
    e.preventDefault();

    if (!form.productId.trim()) {
      return toast.error("please enter product id");
    }
    if (form.inventoryQty === 0) {
      return toast.error("inventoryQty more than 0");
    }

    setLoading(true);
    try {
      const res = await createAdjust(form);
      toast.success(
        `${res.data.message}. balanceAfter: ${res.data.currentStock}`,
      );
      setForm({ productId: "", inventoryQty: 0 });
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Error";
      toast.error(errorMsg);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center">
      <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
        <div className="flex items-center gap-3 mb-8 border-b border-gray-100 pb-4">
          <div className="p-3 bg-blue-100 rounded-xl text-blue-600">
            <Settings2 size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800">Adjust Stock</h2>
          </div>
        </div>

        <form onSubmit={handleOnSubmit} className="space-y-6">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <Package size={16} /> Product ID
            </label>
            <input
              type="text"
              name="productId"
              value={form.productId}
              onChange={handleChange}
              placeholder="Enter Product ID"
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <AlertCircle size={16} /> Inventory Qty
            </label>
            <input
              type="number"
              name="inventoryQty"
              value={form.inventoryQty}
              onChange={handleChange}
              placeholder="Enter inventoryQty"
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all font-bold"
            />

            <p className="text-xs text-gray-400 mt-2">
              * ใส่เลขบวก (+) เพื่อเพิ่มสต็อก, เลขลบ (-) เพื่อลดสต็อก
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-white shadow-lg transition-all transform active:scale-95 ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-500 hover:bg-blue-500 hover:shadow-orange-500/30"
            }`}
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <Save size={20} /> update
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Adjust;
