import axiosClient from "./axiosClient";

export const AuthAPI = {
    login: async (email: string, password: string) => {
        const response = await axiosClient.post('/login', { email, password });
        return response.data;
    },
    register: async (name: string, email: string, password: string) => {
        const response = await axiosClient.post('/register', { name, email, password });
        return response.data;
    }
}