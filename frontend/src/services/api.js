import axios from 'axios'

const API_BASE = import.meta.env.PROD 
  ? '/api' 
  : 'http://127.0.0.1:8000'

const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Interceptor para tratamento de erros
api.interceptors.response.use(
  response => response,
  error => {
    const message = error.response?.data?.detail || 'Erro de conexão com o servidor'
    console.error('API Error:', message)
    return Promise.reject(error)
  }
)

// Serviços de Veículos
export const veiculosService = {
  listar: () => api.get('/veiculos/'),
  buscarPorId: (id) => api.get(`/veiculos/${id}`),
  criar: (dados) => api.post('/veiculos/', dados),
  atualizar: (id, dados) => api.put(`/veiculos/${id}`, dados),
  excluir: (id) => api.delete(`/veiculos/${id}`)
}

// Serviços de Manutenções
export const manutencoesService = {
  listar: () => api.get('/manutencoes/'),
  buscarPorVeiculo: (veiculoId) => api.get(`/veiculos/${veiculoId}/manutencoes`),
  criar: (dados) => api.post('/manutencoes/', dados),
  atualizar: (id, dados) => api.put(`/manutencoes/${id}`, dados),
  excluir: (id) => api.delete(`/manutencoes/${id}`)
}

export default api
