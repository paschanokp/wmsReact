import axios from "axios";

export const createSale = async(payload)=>{
    return await axios.post('https://localhost:7004/api/SaleOrders',payload)
}
export const readSale = async(page, pageSize)=>{
    return await axios.get(`https://localhost:7004/api/saleOrders?`, { params: { page, pageSize } })
}
export const updateCancel = async (id) => {
    return await axios.patch(`https://localhost:7004/api/SaleOrders/${id}/cancel`, {});
}
