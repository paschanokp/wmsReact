import React, { useEffect, useState } from "react";
import { Package, Save, X } from "lucide-react";
import { getById, updateCustomer } from "../../api/Customer";
import toast from "react-hot-toast";
import { useParams, Link, useNavigate } from "react-router-dom";

const initialState = {
  cusId: "",
  cusName: "",
  address: "",
  phone: "",
};
const FormEditCustomer = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialState);

  useEffect(() => {
    fetchCustomer(id, form);
  }, []);

  const fetchCustomer = async (id, form) => {
    try {
      const res = await getById(id, form);
      console.log("res form backend", res);
      setForm(res.data);
    } catch (err) {
      console.log("Err fetch data", err);
    }
  };

  const handleOnChange = (e) => {
    console.log(e.target.name, e.target.value);
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleOnSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await updateCustomer(id, form);
      console.log(res);
      toast.success("Updated " + res.data.cusName + " successfully");
      navigate("/customers");
    } catch (err) {
      console.log(err);

      const errorMsg = err.response?.data?.message || "Error saving data";

      toast.error(errorMsg);
    }
  };

  return (
    <div className="w-full bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
      {/* ส่วนของคำว่า Customer Management */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Customer Management
          </h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
        <div className="flex items-center gap-3 mb-8 border-b border-gray-100 pb-4">
          <div className="p-3 bg-blue-100 rounded-xl text-blue-600">
            <Package size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800">Edit Customer</h2>
          </div>
        </div>

        <form
          action="post"
          onSubmit={handleOnSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Customer ID
            </label>
            <input
              id="cusId"
              type="text"
              name="cusId"
              value={form.cusId}
              onChange={handleOnChange}
              placeholder="Enter Customer ID"
              disabled
              required
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-200 bg-gray-100"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Customer Name
            </label>
            <input
              id="cusName"
              type="text"
              name="cusName"
              value={form.cusName}
              onChange={handleOnChange}
              placeholder="Enter Customer Name"
              required
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-200"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Address
            </label>
            <input
              id="address"
              type="text"
              name="address"
              value={form.address}
              onChange={handleOnChange}
              placeholder="Enter Address"
              required
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-200"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone
            </label>
            <input
              id="phone"
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleOnChange}
              placeholder="Enter Phone"
              required
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-200"
            />
          </div>

          <div className="md:col-span-2 flex justify-end gap-3 mt-6 pt-6 border-t border-gray-100">
            <Link to={"/customers"}>
              <button
                type="button"
                className="flex items-center gap-2 px-6 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium transition-colors"
              >
                <X size={18} /> Cancel
              </button>
            </Link>

            <button
              type="submit"
              className="flex items-center gap-2 px-8 py-2.5 rounded-lg bg-blue-500 from-blue-500 to-blue-600 text-white font-bold hover:shadow-lg hover:shadow-blue-500/30 transform hover:-translate-y-0.5 transition-all duration-200"
            >
              <Save size={18} /> Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FormEditCustomer;
