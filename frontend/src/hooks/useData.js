import { useState, useEffect, useCallback } from 'react'
import { veiculosService, manutencoesService } from '../services/api'

export function useVeiculos() {
  const [veiculos, setVeiculos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const carregar = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const { data } = await veiculosService.listar()
      setVeiculos(data)
    } catch (err) {
      setError('Não foi possível carregar os veículos')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [])

  const criar = async (dados) => {
    const { data } = await veiculosService.criar(dados)
    setVeiculos(prev => [...prev, data])
    return data
  }

  const atualizar = async (id, dados) => {
    const { data } = await veiculosService.atualizar(id, dados)
    setVeiculos(prev => prev.map(v => v.id === id ? data : v))
    return data
  }

  const excluir = async (id) => {
    await veiculosService.excluir(id)
    setVeiculos(prev => prev.filter(v => v.id !== id))
  }

  const remover = excluir // alias

  useEffect(() => {
    carregar()
  }, [carregar])

  // Estatísticas calculadas
  const stats = {
    total: veiculos.length,
    disponiveis: veiculos.filter(v => v.status === 'DISPONIVEL').length,
    emManutencao: veiculos.filter(v => v.status === 'EM MANUTENCAO').length,
    emRota: veiculos.filter(v => v.status === 'EM ROTA').length
  }

  return {
    veiculos,
    loading,
    error,
    stats,
    carregar,
    criar,
    atualizar,
    excluir,
    remover
  }
}

export function useManutencoes(veiculoId = null) {
  const [manutencoes, setManutencoes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const carregar = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const { data } = veiculoId 
        ? await manutencoesService.buscarPorVeiculo(veiculoId)
        : await manutencoesService.listar()
      setManutencoes(data)
    } catch (err) {
      setError('Não foi possível carregar as manutenções')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [veiculoId])

  const criar = async (dados) => {
    const { data } = await manutencoesService.criar(dados)
    setManutencoes(prev => [...prev, data])
    return data
  }

  const atualizar = async (id, dados) => {
    const { data } = await manutencoesService.atualizar(id, dados)
    setManutencoes(prev => prev.map(m => m.id === id ? data : m))
    return data
  }

  const remover = async (id) => {
    await manutencoesService.excluir(id)
    setManutencoes(prev => prev.filter(m => m.id !== id))
  }

  useEffect(() => {
    carregar()
  }, [carregar])

  // Estatísticas
  const custoTotal = manutencoes.reduce((acc, m) => acc + (m.custo || 0), 0)

  return {
    manutencoes,
    loading,
    error,
    custoTotal,
    carregar,
    criar,
    atualizar,
    remover
  }
}
