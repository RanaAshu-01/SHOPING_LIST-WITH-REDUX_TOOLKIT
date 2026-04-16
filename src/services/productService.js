import axiosInstance from "./api/axiosInstanceDummy";

export const getProducts = async () => {
    const { data } = await axiosInstance.get("/products", {
        params: {
            limit: 194,
        },
    });

    return data.products;
};