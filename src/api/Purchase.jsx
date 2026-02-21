import axios from "axios";

export const createPurchase = async(form)=>{
    return await axios.post('https://localhost:7004/api/purchaseOrder',form)
}
export const readPurchase = async(page, pageSize)=>{
    return await axios.get(`https://localhost:7004/api/purchaseOrder`, { params: { page, pageSize } })
}
// receive
export const updateReceive = async (id) => {
    return await axios.patch(`https://localhost:7004/api/purchaseOrder/${id}/receive`, {});
}
// cencel
export const updateCancel = async (id) => {
    return await axios.patch(`https://localhost:7004/api/purchaseOrder/${id}/cancel`, {});
}


