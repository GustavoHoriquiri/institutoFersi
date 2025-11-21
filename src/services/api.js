import axios from "axios";

const api = axios.create({
  baseURL: "https://institutofersiapi.onrender.com",
  timeout: 15000,
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    console.error("API ERROR:", {
      url: err.config?.url,
      method: err.config?.method,
      status: err.response?.status,
      data: err.response?.data,
    });
    return Promise.reject(err);
  }
);

export default api;

// LOGIN
export const login = (email, password) => {
  return api.post("/auth/login", { email, password });
};

// CADASTRO
export const cadastro = (data) => {
  return api.post("/auth/cadastro", data);
};

// BUSCAR USUÁRIO LOGADO
export const buscarUsuario = () => {
  const token = localStorage.getItem("token");

  return api.get("/auth/buscar-usuario", {
    headers: { Authorization: `Bearer ${token}` }
  });
};
