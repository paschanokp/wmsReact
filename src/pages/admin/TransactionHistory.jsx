import React, { useState } from 'react';
import { Package, Search, Calendar, ArrowRightLeft, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { getByPid } from '../../api/Transaction';

const TransactionHistory = () => {
  const [searchId, setSearchId] = useState(""); 
  const [history, setHistory] = useState([]);   
  const [loading, setLoading] = useState(false);
  const [currentPid, setCurrentPid] = useState(""); 

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchId.trim()) {
      toast.error("Please enter a Product ID");
      return;
    }

    setLoading(true);
    try {
  
      const res = await getByPid(searchId.trim());
      
     
      console.log("Response Data:", res.data);
      
      setHistory(res.data);
      setCurrentPid(searchId.trim());
      
      if (res.data.length === 0) {
        toast.error("No transaction history found for this ID");
      }
    } catch (err) {
      console.error("Fetch Error:", err);
      toast.error("Search failed. Please check Console (F12)");
      setHistory([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <ArrowRightLeft className="text-blue-600" /> Transaction History
          </h1>
         
        </div>

        <form onSubmit={handleSearch} className="relative w-full md:w-96">
          <input
            type="text"
            className="w-full pl-10 pr-24 py-2.5 rounded-xl border border-gray-300 focus:border-blue-500 outline-none transition-all"
            placeholder="Search Product ID"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
          />
          <Search className="absolute left-3 top-3 text-gray-400" size={18} />
          <button
            type="submit"
            className="absolute right-1.5 top-1.5 px-4 py-1.5 bg-blue-600 text-white rounded-lg text-sm font-bold hover:bg-blue-700 transition"
          >
            Search
          </button>
        </form>
      </div>

      {/* Result Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="py-4 px-4 text-xs font-bold uppercase text-center">Date</th>
              <th className="py-4 px-4 text-xs font-bold uppercase text-center">Type</th>
              <th className="py-4 px-4 text-xs font-bold uppercase text-center">Order Ref</th>
              <th className="py-4 px-4 text-xs font-bold uppercase text-right">Quantity</th>
              <th className="py-4 px-4 text-xs font-bold uppercase text-right">Balance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {loading ? (
              <tr><td colSpan="5" className="py-12 text-center text-gray-400 font-medium">Loading...</td></tr>
            ) : history.length > 0 ? (
              history.map((item) => (
                <tr key={item.transactionId} className="hover:bg-blue-50/20 transition-colors">
                  <td className="py-4 px-4 text-sm text-gray-600 text-center">
                    {new Date(item.transactionDate).toLocaleString('th-TH')}
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className="px-3 py-1 rounded-full text-xs font-bold border bg-gray-50 text-gray-600 border-gray-100">
                      {item.transactionType}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-500 text-center">
                    {item.refOrder}
                  </td>
                  <td className={`py-4 px-4 text-sm text-right font-bold ${
                    item.inventoryQty > 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {item.inventoryQty > 0 ? `+${item.inventoryQty}` : item.inventoryQty}
                  </td>
                  <td className="py-4 px-4 text-sm text-right font-bold text-gray-800">
                    {item.balanceAfter.toLocaleString()}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="py-20 text-center text-gray-400 italic">
                  Please enter a valid Product ID to view history.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionHistory;