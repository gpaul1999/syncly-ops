import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { shopsApi, ordersApi, productsApi, shipmentsApi, reportsApi, usersApi } from './api'

// ── Shops ─────────────────────────────────────────────────────────────
export function useShops() {
  return useQuery({
    queryKey: ['shops'],
    queryFn:  () => shopsApi.list().then((r) => r.data ?? []),
  })
}

export function useConnectShop() {
  return useMutation({
    mutationFn: (platform) => shopsApi.getConnectUrl(platform),
    onSuccess: (res) => {
      window.location.href = res.data.authorizationUrl
    },
  })
}

export function useDisconnectShop() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (shopId) => shopsApi.disconnect(shopId),
    onSuccess:  () => qc.invalidateQueries({ queryKey: ['shops'] }),
  })
}

// ── Orders ────────────────────────────────────────────────────────────
export function useOrders(params = {}) {
  return useQuery({
    queryKey: ['orders', params],
    queryFn:  () => ordersApi.list(params),
  })
}

export function useOrder(id) {
  return useQuery({
    queryKey: ['orders', id],
    queryFn:  () => ordersApi.get(id).then((r) => r.data),
    enabled:  !!id,
  })
}

// ── Users ─────────────────────────────────────────────────────────────
export function useMe() {
  return useQuery({
    queryKey: ['users', 'me'],
    queryFn:  () => usersApi.me().then((r) => r.data),
  })
}

export function useUpdateMe() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data) => usersApi.update(data).then((r) => r.data),
    onSuccess:  () => qc.invalidateQueries({ queryKey: ['users', 'me'] }),
  })
}

// ── Products ──────────────────────────────────────────────────────────
// Returns full response { data: [], meta: { limit, hasNext, nextCursor } }
export function useProducts(params = {}) {
  return useQuery({
    queryKey: ['products', params],
    queryFn:  () => productsApi.list(params),
  })
}

export function useCreateProduct() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data) => productsApi.create(data),
    onSuccess:  () => qc.invalidateQueries({ queryKey: ['products'] }),
  })
}

export function useUpdateProduct() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, ...data }) => productsApi.update(id, data),
    onSuccess:  () => qc.invalidateQueries({ queryKey: ['products'] }),
  })
}

export function useDeleteProduct() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id) => productsApi.delete(id),
    onSuccess:  () => qc.invalidateQueries({ queryKey: ['products'] }),
  })
}

export function useSetInventory() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, ...data }) => productsApi.setInventory(id, data),
    onSuccess:  () => qc.invalidateQueries({ queryKey: ['products'] }),
  })
}

export function useAdjustInventory() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, delta, note }) => productsApi.adjustInventory(id, { delta, note }),
    onSuccess:  () => qc.invalidateQueries({ queryKey: ['products'] }),
  })
}

// ── Shipments ─────────────────────────────────────────────────────────
export function useShipments(params = {}) {
  return useQuery({
    queryKey: ['shipments', params],
    queryFn:  () => shipmentsApi.list(params).then((r) => r.data ?? []),
  })
}

export function useCreateShipment() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data) => shipmentsApi.create(data),
    onSuccess:  () => qc.invalidateQueries({ queryKey: ['shipments'] }),
  })
}

export function useCancelShipment() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id) => shipmentsApi.cancel(id),
    onSuccess:  () => qc.invalidateQueries({ queryKey: ['shipments'] }),
  })
}

// ── Reports ───────────────────────────────────────────────────────────
export function useDashboard() {
  return useQuery({
    queryKey: ['reports', 'dashboard'],
    queryFn:  () => reportsApi.dashboard().then((r) => r.data),
    staleTime: 1000 * 60 * 2, // 2 min — dashboard refreshes more frequently
  })
}

export function useRevenue(params = {}) {
  return useQuery({
    queryKey: ['reports', 'revenue', params],
    queryFn:  () => reportsApi.revenue(params).then((r) => r.data),
  })
}

export function useOrdersReport(params = {}) {
  return useQuery({
    queryKey: ['reports', 'orders', params],
    queryFn:  () => reportsApi.orders(params).then((r) => r.data),
  })
}

export function useTopProducts(params = {}) {
  return useQuery({
    queryKey: ['reports', 'top-products', params],
    queryFn:  () => reportsApi.topProducts(params).then((r) => r.data ?? []),
  })
}

export function useInventoryReport(params = {}) {
  return useQuery({
    queryKey: ['reports', 'inventory', params],
    queryFn:  () => reportsApi.inventory(params).then((r) => r.data),
  })
}
