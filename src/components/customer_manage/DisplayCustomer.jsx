import React, { useEffect, useState } from "react";
import { Filter, ArrowUpDown, SquarePen, Trash } from "lucide-react";
import toast from "react-hot-toast";
import { NavLink, Link } from "react-router-dom";
import useWmsStore from "../../store/wms-store";
import { deleteCustomer } from "../../api/Customer";

const DisplayCustomer = () => {
  // กำหนด useState ต่างๆ
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  // เรียกใช้ getProduct จาก global state ในโฟร์เดอร์ store
  const customers = useWmsStore((state) => state.customers);
  const getCustomer = useWmsStore((state) => state.getCustomer);

  //   กำหนด useEffect ต่างๆ ส่วนของจำนวนหน้าและข้อมูล
  useEffect(() => {
    getCustomer(page, pageSize);
  }, [page, pageSize]);

  const handleDelete = async (id) => {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete customer?",
    );
    if (!isConfirmed) return;

    try {
      const res = await deleteCustomer(id);

      const successMsg = res.data?.message || "Deleted successfully";
      toast.success(successMsg);

      getCustomer(page, pageSize);
    } catch (err) {
      console.log(err);

      const errorMsg =
        err.response?.data?.message || "Failed to delete customer";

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

      {/* ส่วนของแท็บด้านบนตาราง */}
      <div className="flex items-center justify-between border-b border-gray-100 mb-6">
        <div className="flex gap-8">
          <button className="pb-3 border-b-2 border-blue-500 text-blue-600 font-semibold text-sm">
            <NavLink to={"/customers"}>Customers</NavLink>
          </button>
          <button className="pb-3 border-b-2 border-transparent text-gray-400 font-medium text-sm hover:text-gray-600">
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
                Manage
              </th>
            </tr>
          </thead>
          {/* ส่วนของการแมปข้อมูล */}
          <tbody className="align-top divide-y divide-gray-100 bg-white">
            {customers.map((item, index) => (
              <tr
                key={item.cusId}
                className="group hover:bg-orange-50 transition-colors duration-200"
              >
                <td className="py-4 px-4 text-left text-sm text-gray-500 font-mono">
                  {index + 1}
                </td>

                <td className="py-4 px-4 text-left text-sm text-blue-600 font-mono font-medium bg-orange-200">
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
                    <Link to={"/customer/" + item.cusId}>
                      <SquarePen className="p-2 bg-yellow-50 text-yellow-600 rounded-lg hover:bg-yellow-100 border border-yellow-200 transition-colors shadow-sm w-9 h-9" />
                    </Link>

                    <button
                      onClick={() => handleDelete(item.cusId)}
                      title="Delete"
                    >
                      <Trash className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 border border-red-200 transition-colors shadow-sm w-9 h-9" />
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

export default DisplayCustomer;
