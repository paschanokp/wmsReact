import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { readInactiveCustomer, updateStatus } from "../../api/Customer";
import { Filter, ArrowUpDown, BookCheck } from "lucide-react";
import { NavLink } from "react-router-dom";

const DisplayCusInactive = () => {
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [customers, setCustomers] = useState([]);

  const getCustomer = async (p, ps) => {
    try {
      const res = await readInactiveCustomer(p, ps);
      setCustomers(res.data);
    } catch (err) {
      console.log("Error fetching data", err);
    }
  };
  const handleUpdateStatus = async (id) => {
    const isConfirmed = window.confirm(
      "Are you sure you want to active customer?",
    );
    if (!isConfirmed) return;
    try {
      const res = await updateStatus(id, true);

      toast.success(res.data.message);

      getCustomer(page, pageSize);
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Could not update status";
      toast.error(errorMsg);
    }
  };

  useEffect(() => {
    getCustomer(page, pageSize);
  }, [page, pageSize]);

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

      {/* ส่วนของแท็บด้านบนตาราง */}
      <div className="flex items-center justify-between border-b border-gray-100 mb-6">
        <div className="flex gap-8">
          <button className="pb-3 border-b-2 border-transparent text-gray-400 font-medium text-sm hover:text-gray-600">
            <NavLink to={"/customers"}>Customers</NavLink>
          </button>
          <button className="pb-3 border-b-2 border-blue-500 text-blue-600 font-semibold text-sm">
            <NavLink to={"/display-inactive-c"}>Inactive Customers</NavLink>
          </button>
          <button className="pb-3 border-b-2 border-transparent text-gray-400 font-medium text-sm hover:text-gray-600">
            <NavLink to={"/add-customer"}>Add Customer</NavLink>
          </button>
        </div>
      </div>

      {/* ส่วนของหัวตารางสินค้า */}
      <div className="overflow-x-auto rounded-md border border-gray-100">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-blue-400 text-white">
              <th className="py-4 px-4 text-left text-xs font-semibold uppercase tracking-wider">
                No.
              </th>

              <th className="py-4 px-4 text-left text-xs font-semibold uppercase tracking-wider">
                Customer ID
              </th>

              <th className="py-4 px-4 text-left text-xs font-semibold uppercase tracking-wider">
                Customer Name
              </th>

              <th className="py-4 px-4 text-center text-xs font-semibold uppercase tracking-wider">
                Address
              </th>

              <th className="py-4 px-4 text-right text-xs font-semibold uppercase tracking-wider">
                Phone
              </th>

              <th className="py-4 px-4 text-center text-xs font-semibold uppercase tracking-wider">
                Set to Active
              </th>
            </tr>
          </thead>
          {/* ส่วนของการแมปข้อมูล */}
          <tbody className="align-top divide-y divide-gray-100 bg-white">
            {customers.map((item, index) => (
              <tr
                key={item.cusId}
                className="group hover:bg-blue-50 transition-colors duration-200"
              >
                <td className="py-4 px-4 text-left text-sm text-gray-500 font-mono">
                  {index + 1}
                </td>

                <td className="py-4 px-4 text-left text-sm text-blue-600 font-mono font-medium bg-blue-200">
                  {item.cusId}
                </td>

                <td className="py-4 px-4 text-left text-sm text-gray-900 font-medium bg-red-200">
                  {item.cusName}
                </td>

                <td className="py-4 px-4 text-center text-sm text-gray-900 font-medium">
                  {item.address}
                </td>
                <td className="py-4 px-4 text-center text-sm text-gray-900 font-medium">
                  {item.phone}
                </td>

                <td className="py-4 px-4 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => handleUpdateStatus(item.cusId)}
                      title="Update"
                    >
                      <BookCheck className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 border border-green-200 transition-colors shadow-sm w-9 h-9" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {customers.length === 0 && (
          <div className="p-8 text-center text-gray-400 bg-gray-50">
            No customers found
          </div>
        )}
      </div>

      <div className="flex items-center justify-between mt-8 pt-4 border-t border-gray-100">
        <span className="text-sm text-gray-400">Page {page}</span>
        <div className="flex gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            Previous
          </button>
          <button
            onClick={() => setPage((p) => p + 1)}
            disabled={customers.length < pageSize}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm transition"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default DisplayCusInactive;
