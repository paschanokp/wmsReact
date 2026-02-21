import axios from "axios";

export const createCustomer = async(form)=>{
    return await axios.post('https://localhost:7004/api/customer',form)
}
export const readCustomer = async(page, pageSize)=>{
    return await axios.get(`https://localhost:7004/api/customer`, { params: { page, pageSize } })
}
export const deleteCustomer = async(id)=>{
    return await axios.delete(`https://localhost:7004/api/customer/${id}`)
}
export const getById = async(id)=>{
    return await axios.get(`https://localhost:7004/api/customer/${id}`)
}
export const updateCustomer = async(id,form)=>{
    return await axios.put(`https://localhost:7004/api/customer/${id}`,form)
}


export const readInactiveCustomer = async(page, pageSize)=>{
    return await axios.get(`https://localhost:7004/api/customer/inactive`, { params: { page, pageSize } })
}
export const updateStatus = async (id, isActive) => {
    return await axios.patch(`https://localhost:7004/api/customer/${id}/status`, isActive, {
        headers: { "Content-Type": "application/json" }
    });
}