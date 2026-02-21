import React, { useEffect, useState } from "react";
import { deleteProduct } from "../../api/Product";
import { Filter, ArrowUpDown, SquarePen, Trash } from "lucide-react";
import toast from "react-hot-toast";
import { NavLink, Link } from "react-router-dom";
import useWmsStore from "../../store/wms-store";

const DisplayProduct = () => {
  // กำหนด useState ต่างๆ
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  // เรียกใช้ getProduct จาก global state ในโฟร์เดอร์ store
  const products = useWmsStore((state) => state.products);
  const getProduct = useWmsStore((state) => state.getProduct);

  //   กำหนด useEffect ต่างๆ ส่วนของจำนวนหน้าและข้อมูล
  useEffect(() => {
    getProduct(page, pageSize);
  }, [page, pageSize]);

  const handleDelete = async (id) => {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this product?",
    );
    if (!isConfirmed) return;

    try {
      const res = await deleteProduct(id);
      const successMsg = res.data?.message || "Deleted successfully";
      toast.success(successMsg);

      getProduct(page, pageSize);
    } catch (err) {
      console.log(err);

      const errorMsg =
        err.response?.data?.message || "Failed to delete product";

      toast.error(errorMsg);
    }
  };
  //   สำหรับแต่งสีของสถานะสินค้า
  const getStatusColor = (status) => {
    const currentStatus = status?.trim();
    if (currentStatus === "ปกติ") return "bg-green-100 text-green-700";
    if (currentStatus === "สินค้าใกล้หมด")
      return "bg-yellow-100 text-yellow-700";
    return "bg-red-100 text-red-700";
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
          <button className="pb-3 border-b-2 border-blue-500 text-blue-600 font-semibold text-sm">
            <NavLink to={"/products"}>Products</NavLink>
          </button>
          <button className="pb-3 border-b-2 border-transparent text-gray-400 font-medium text-sm hover:text-gray-600">
            <NavLink to={"/display-inactive-p"}>Inactive Products</NavLink>
          </button>
          <button className="pb-3 border-b-2 border-transparent text-gray-400 font-medium text-sm hover:text-gray-600">
            <NavLink to={"/form-product"}>Add Product</NavLink>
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
                Product ID
              </th>

              <th className="py-4 px-4 text-left text-xs font-semibold uppercase tracking-wider">
                Product Name
              </th>

              <th className="py-4 px-4 text-center text-xs font-semibold uppercase tracking-wider">
                Unit
              </th>

              <th className="py-4 px-4 text-right text-xs font-semibold uppercase tracking-wider">
                Purchase Price
              </th>

              <th className="py-4 px-4 text-right text-xs font-semibold uppercase tracking-wider">
                Sale Price
              </th>

              <th className="py-4 px-4 text-right text-xs font-semibold uppercase tracking-wider">
                Inventory
              </th>

              <th className="py-4 px-4 text-center text-xs font-semibold uppercase tracking-wider">
                Min Stock
              </th>

              <th className="py-4 px-4 text-center text-xs font-semibold uppercase tracking-wider">
                Status
              </th>
              <th className="py-4 px-4 text-center text-xs font-semibold uppercase tracking-wider">
                Manage
              </th>
            </tr>
          </thead>
          {/* ส่วนของการแมปข้อมูล */}
          <tbody className="align-top divide-y divide-gray-100 bg-white">
            {products.map((item, index) => (
              <tr
                key={item.productId}
                className="group hover:bg-blue-50 transition-colors duration-200"
              >
                <td className="py-4 px-4 text-left text-sm text-gray-500 font-mono">
                  {index + 1}
                </td>

                <td className="py-4 px-4 text-left text-sm text-blue-600 font-mono font-medium">
                  {item.productId}
                </td>

                <td className="py-4 px-4 text-left text-sm text-gray-900 font-medium">
                  {item.productName}
                </td>

                <td className="py-4 px-4 text-center text-sm text-gray-900 font-medium">
                  {item.unit}
                </td>

                <td className="py-4 px-4 text-right text-sm text-gray-900 font-semibold bg-blue-200">
                  {Number(item.purchasePrice).toLocaleString()}
                </td>

                <td className="py-4 px-4 text-right text-sm text-gray-900 font-semibold bg-red-200">
                  {Number(item.salePrice).toLocaleString()}
                </td>

                <td className="py-4 px-4 text-right text-sm text-gray-700">
                  {item.inventory}
                </td>

                <td className="py-4 px-4 text-center text-sm text-gray-700">
                  {Number(item.minStock).toLocaleString()}
                </td>

                <td className="py-4 px-4 text-center">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(
                      item.stockStatus,
                    )}`}
                  >
                    {item.stockStatus}
                  </span>
                </td>
                <td className="py-4 px-4 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <Link to={"/product/" + item.productId}>
                      <SquarePen className="p-2 bg-yellow-50 text-yellow-600 rounded-lg hover:bg-yellow-100 border border-yellow-200 transition-colors shadow-sm w-9 h-9" />
                    </Link>

                    <button
                      onClick={() => handleDelete(item.productId)}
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

        {products.length === 0 && (
          <div className="p-8 text-center text-gray-400 bg-gray-50">
            No products found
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
            disabled={products.length < pageSize}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm transition"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default DisplayProduct;
