import React, { useEffect, useState } from "react";
import { PlusCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { readPurchase, updateCancel, updateReceive } from "../../api/Purchase";
import toast from "react-hot-toast";

const DisplayPurchase = () => {
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [purchase, setPurchase] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");

  const getPurchase = async (page, pageSize) => {
    try {
      const res = await readPurchase(page, pageSize);
      setPurchase(res.data);
    } catch (err) {
      console.log("Error fetching data", err);
    }
  };

  useEffect(() => {
    getPurchase(page, pageSize);
  }, [page, pageSize]);

  // อัพเดทสถานะ receive
  const handleReceive = async (id) => {
    if (window.confirm("Are you sure you want to receive this order?")) {
      try {
        const res = await updateReceive(id);
        toast.success(res.data.message);
        getPurchase(page, pageSize);
      } catch (err) {
        const errorMsg =
          err.response?.data?.message || "Could not receive order";
        toast.error(errorMsg);
      }
    }
  };

  // อัพเดทสถานะ cencel
  const handleCancel = async (id) => {
    if (window.confirm("Are you sure you want to cancel this order?")) {
      try {
        const res = await updateCancel(id);
        toast.success(res.data.message);
        getPurchase(page, pageSize);
      } catch (err) {
        const msg = err.response?.data?.message || "Could not cancel order";
        toast.error(msg);
      }
    }
  };

  const filteredPurchase = purchase.filter((item) => {
    if (statusFilter === "all") return true;
    return item.status === parseInt(statusFilter);
  });

  const getStatusStyle = (status) => {
    switch (status) {
      case 0:
        return "bg-yellow-50 text-yellow-600 border-yellow-100";
      case 1:
        return "bg-green-50 text-green-600 border-green-100";
      case 2:
        return "bg-red-50 text-red-600 border-red-100";
      default:
        return "bg-gray-50 text-gray-600 border-gray-100";
    }
  };

  const showManageColumn = statusFilter !== "all" && statusFilter !== "2";

  return (
    <div className="w-full bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Purchase Order Management
          </h1>
        </div>
        <div className="flex gap-3 mt-4 md:mt-0">
          <Link
            to="/add-purchase"
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition shadow-sm"
          >
            <PlusCircle size={16} /> Add Purchase Order
          </Link>
        </div>
      </div>

      <div className="flex items-center justify-between border-b border-gray-100 mb-6">
        <div className="flex gap-8">
          {[
            { label: "All Purchase Orders", value: "all" },
            { label: "Pending", value: "0" },
            { label: "Received", value: "1" },
            { label: "Cancelled", value: "2" },
          ].map((tab) => (
            <button
              key={tab.value}
              onClick={() => setStatusFilter(tab.value)}
              className={`pb-3 text-sm font-medium transition-all relative ${
                statusFilter === tab.value
                  ? "text-blue-600 font-bold"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              {tab.label}
              {statusFilter === tab.value && (
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-500 rounded-full" />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-100 shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-white border-b border-gray-100 bg-blue-400">
              <th className="py-4 px-4 text-xs font-bold uppercase tracking-wider text-left">
                No.
              </th>
              <th className="py-4 px-4 text-xs font-bold uppercase tracking-wider text-left">
                Purchase Id
              </th>
              <th className="py-4 px-4 text-xs font-bold uppercase tracking-wider text-center">
                Date
              </th>
              <th className="py-4 px-4 text-xs font-bold uppercase tracking-wider text-center">
                Product ID
              </th>
              <th className="py-4 px-4 text-xs font-bold uppercase tracking-wider text-center">
                Product Name
              </th>
              <th className="py-4 px-4 text-xs font-bold uppercase tracking-wider text-right">
                Purchase Price
              </th>
              <th className="py-4 px-4 text-xs font-bold uppercase tracking-wider text-right">
                Unit Price
              </th>
              <th className="py-4 px-4 text-xs font-bold uppercase tracking-wider text-center">
                Unit
              </th>
              <th className="py-4 px-4 text-xs font-bold uppercase tracking-wider text-center">
                Quantity
              </th>
              <th className="py-4 px-4 text-xs font-bold uppercase tracking-wider text-right">
                Total
              </th>
              <th className="py-4 px-4 text-xs font-bold uppercase tracking-wider text-center">
                Status
              </th>

              {showManageColumn && (
                <th className="py-4 px-4 text-xs font-bold uppercase tracking-wider text-center">
                  Manage
                </th>
              )}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-50">
            {filteredPurchase.map((item, index) => (
              <tr
                key={item.purchaseId}
                className="group hover:bg-orange-50/30 transition-colors"
              >
                <td className="py-4 px-4 text-sm text-gray-500 font-mono">
                  {index + 1}
                </td>
                <td className="py-4 px-4 text-sm text-gray-500 font-mono bg-blue-200">
                  {item.purchaseId}
                </td>
                <td className="py-4 px-4 text-sm text-gray-600 text-center">
                  {new Date(item.date).toLocaleDateString()}
                </td>
                <td className="py-4 px-4 text-sm text-gray-500 font-mono text-center bg-red-200">
                  {item.productId}
                </td>
                <td className="py-4 px-4 text-sm text-gray-700 font-medium text-center">
                  {item.productName}
                </td>
                <td className="py-4 px-4 text-right text-sm text-gray-700 bg-blue-200">
                  {Number(item.purchasePrice).toLocaleString()}
                </td>
                <td className="py-4 px-4 text-right text-sm text-gray-700">
                  {Number(item.unitPrice).toLocaleString()}
                </td>
                <td className="py-4 px-4 text-sm text-gray-500 text-center">
                  {item.unit}
                </td>
                <td className="py-4 px-4 text-sm text-gray-700 text-center">
                  {Number(item.quantity).toLocaleString()}
                </td>
                <td className="py-4 px-4 text-right text-sm font-bold text-gray-800 bg-red-200">
                  {Number(item.total).toLocaleString()}
                </td>
                <td className="py-4 px-4 text-center">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusStyle(item.status)}`}
                  >
                    {item.statusName}
                  </span>
                </td>

                {showManageColumn && (
                  <td className="py-4 px-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      {item.status === 0 && (
                        <>
                          <button
                            onClick={() => handleReceive(item.purchaseId)}
                            className="px-3 py-1.5 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 border border-green-200 transition-colors text-xs font-bold"
                          >
                            Receive
                          </button>
                          <button
                            onClick={() => handleCancel(item.purchaseId)}
                            className="px-3 py-1.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 border border-red-200 transition-colors text-xs font-bold"
                          >
                            Cancel
                          </button>
                        </>
                      )}
                      {item.status === 1 && (
                        <button
                          onClick={() => handleCancel(item.purchaseId)}
                          className="px-3 py-1.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 border border-red-200 transition-colors text-xs font-bold"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>

        {filteredPurchase.length === 0 && (
          <div className="p-12 text-center">
            <p className="text-gray-400">No Purchase Order found</p>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between mt-8 pt-4 border-t border-gray-100">
        <span className="text-sm text-gray-400">Page {page}</span>
        <div className="flex gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 transition"
          >
            Previous
          </button>
          <button
            onClick={() => setPage((p) => p + 1)}
            disabled={purchase.length < pageSize}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition shadow-sm"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default DisplayPurchase;
