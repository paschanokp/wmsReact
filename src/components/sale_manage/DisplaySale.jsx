import React, { useEffect, useState } from "react";
import { PlusCircle, ChevronDown, ChevronUp } from "lucide-react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { readSale, updateCancel } from "../../api/Sale";

const DisplaySaleOrder = () => {
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [orders, setOrders] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [expandedId, setExpandedId] = useState(null);

  const getOrders = async (currentPage, size) => {
    setLoading(true);
    try {
      const res = await readSale(currentPage, size);

      if (res.data && res.data.items) {
        setOrders(res.data.items);
        setTotalPages(res.data.totalPages || 1);
      } else {
        setOrders([]);
      }
    } catch (err) {
      console.error("Error fetching data", err);
      toast.error("Error");
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getOrders(page, pageSize);
  }, [page, pageSize]);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };
  const handleCancel = async (id) => {
    if (window.confirm("Are you sure you want to cancel this order?")) {
      try {
        const res = await updateCancel(id);
        toast.success(res.data.message);
        getOrders(page, pageSize);
      } catch (err) {
        const msg = err.response?.data?.message || "Could not cancel order";
        toast.error(msg);
      }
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
        <div className="flex gap-3 mt-4 md:mt-0">
          <Link
            to="/add-sale"
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition shadow-sm"
          >
            <PlusCircle size={16} /> Create Sale Order
          </Link>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-100 shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-white border-b border-gray-100 bg-blue-500">
              <th className="py-4 px-4 text-xs font-bold uppercase">No.</th>
              <th className="py-4 px-4 text-xs font-bold uppercase">Date</th>
              <th className="py-4 px-4 text-xs font-bold uppercase text-center">
                Sale ID
              </th>
              <th className="py-4 px-4 text-xs font-bold uppercase">
                Customer Name
              </th>
              <th className="py-4 px-4 text-xs font-bold uppercase text-left">
                Total Amount
              </th>
              <th className="py-4 px-4 text-xs font-bold uppercase text-center">
                Status
              </th>
              <th className="py-4 px-4 text-xs font-bold uppercase text-center">
                Order Details
              </th>
              <th className="py-4 px-4 text-xs font-bold uppercase text-center">
                Manage
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {loading ? (
              <tr>
                <td colSpan="6" className="py-10 text-center text-gray-400">
                  Loading...
                </td>
              </tr>
            ) : (
              orders?.map((order, index) => (
                <React.Fragment key={order.saleId}>
                  <tr className="group hover:bg-blue-50/30 transition-colors">
                    <td className="py-4 px-4 text-sm font-mono text-blue-600 font-bold">
                      {index + 1}
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-600 text-left bg-blue-200">
                      {new Date(order.date).toLocaleDateString("th-TH")}
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-600 text-center bg-red-200">
                      {order.saleId}
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-600 text-left">
                      {order.cusName}
                    </td>
                    <td className="py-4 px-4 text-left text-sm font-bold text-gray-800 bg-blue-200">
                      {Number(order.total).toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                      })}
                    </td>

                    <td className="py-4 px-4 text-center">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                          order.statusName === "Normal"
                            ? "bg-green-50 text-green-600 border-green-100" // สีเขียว Normal
                            : "bg-red-50 text-red-600 border-red-100" // สีแดง Cancelled หรือสถานะอื่นๆ
                        }`}
                      >
                        {order.statusName}
                      </span>
                    </td>

                    <td className="py-4 px-4 text-center">
                      <button
                        onClick={() => toggleExpand(order.saleId)}
                        className="p-2 hover:bg-gray-100 rounded-full text-gray-500"
                      >
                        {expandedId === order.saleId ? (
                          <ChevronUp size={18} />
                        ) : (
                          <ChevronDown size={18} />
                        )}
                      </button>
                    </td>
                      <td className="py-4 px-4 text-center">
                      <button
                        onClick={() => handleCancel(order.saleId)}
                        className="px-3 py-1.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 border border-red-200 transition-colors text-xs font-bold"
                      >
                        cencel
                      </button>
                    </td>
                  
                  </tr>
                  {expandedId === order.saleId && (
                    <tr>
                      <td colSpan="6" className="bg-gray-50/50 p-6">
                        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                          <table className="w-full text-sm">
                            <thead className="bg-gray-100 text-gray-600">
                              <tr>
                                <th className="py-3 px-4 text-center font-bold">
                                  Product ID
                                </th>
                                <th className="py-3 px-4 text-center font-bold">
                                  Product Name
                                </th>
                                <th className="py-3 px-4 text-center font-bold">
                                  Price
                                </th>
                                <th className="py-3 px-4 text-center font-bold">
                                  Quantity
                                </th>
                                <th className="py-3 px-4 text-center font-bold">
                                  Total
                                </th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                              {order.orderDetails?.map((detail) => (
                                <tr
                                  key={detail.id}
                                  className="hover:bg-gray-50 transition-colors"
                                >
                                  <td className="py-3 px-4 text-center font-mono text-gray-500">
                                    {detail.productId}
                                  </td>
                                  <td className="py-3 px-4 text-center font-medium text-gray-700">
                                    {detail.productName}
                                  </td>
                                  <td className="py-3 px-4 text-center text-gray-600">
                                    {detail.price?.toLocaleString()}
                                  </td>
                                  <td className="py-3 px-4 text-center text-gray-600">
                                    {detail.quantity}
                                  </td>
                                  <td className="py-3 px-4 text-center font-bold text-blue-600">
                                    {detail.total?.toLocaleString()}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))
            )}
          </tbody>
        </table>
        {!loading && orders?.length === 0 && (
          <div className="p-12 text-center text-gray-400">
            No Sale Order found
          </div>
        )}
      </div>

      <div className="flex items-center justify-between mt-8 pt-4 border-t border-gray-100">
        <span className="text-sm text-gray-400 font-medium">
          Page <span className="text-gray-700">{page}</span>
        </span>
        <div className="flex gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1 || loading}
            className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 transition"
          >
            Previous
          </button>
          <button
            onClick={() => setPage((p) => p + 1)}
            disabled={page >= totalPages || loading}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition shadow-sm"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default DisplaySaleOrder;
