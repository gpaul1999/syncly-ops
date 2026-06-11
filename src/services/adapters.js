// Maps BE uppercase statuses → UI lowercase keys used by StatusBadge/status filters
const ORDER_STATUS_MAP = {
  PENDING:          'pending',
  CONFIRMED:        'confirmed',
  PROCESSING:       'confirmed',
  SHIPPED:          'shipping',
  DELIVERED:        'delivered',
  CANCELLED:        'cancelled',
  RETURN_REQUESTED: 'returning',
  RETURNED:         'returning',
}

const SHIPMENT_STATUS_MAP = {
  CREATED:           'waiting_pickup',
  PICKED_UP:         'waiting_pickup',
  IN_TRANSIT:        'in_transit',
  OUT_FOR_DELIVERY:  'in_transit',
  DELIVERED:         'delivered',
  FAILED_DELIVERY:   'failed',
  RETURNING:         'returning',
  RETURNED:          'returning',
  CANCELLED:         'cancelled',
}

const PRODUCT_COLORS = [
  '#EE4D2D', '#6366f1', '#111111', '#0037ab',
  '#16a34a', '#d97706', '#7e2300', '#0891b2',
]

// shopsMap: { shopId: rawBEShop }
export function normalizeOrder(order, shopsMap = {}) {
  const shop = shopsMap[order.shopId]
  const firstItem = order.items?.[0]
  const extra = (order.items?.length || 1) - 1
  return {
    _id:           order.id,                         // UUID — use for API calls
    id:            order.platformOrderId,             // display code e.g. "240115ABCD1234"
    shopId:        order.shopId,
    platform:      shop?.platform?.toLowerCase() || '',
    shopName:      shop?.shopName || '',
    customer: {
      name:    order.buyerName,
      phone:   order.buyerPhone,
      address: order.shippingAddress,
    },
    product: firstItem
      ? firstItem.productName + (extra > 0 ? ` (+${extra})` : '')
      : '',
    total:         order.totalAmount,
    status:        ORDER_STATUS_MAP[order.status] ?? order.status?.toLowerCase() ?? '',
    date:          order.platformCreatedAt || order.createdAt,
    note:          order.note || '',
    paymentMethod: order.paymentMethod,
    items:         (order.items || []).map((i) => ({
      name:  i.productName,
      qty:   i.quantity,
      price: i.unitPrice,
    })),
  }
}

export function normalizeShop(shop) {
  return {
    ...shop,
    id:       shop.id,
    platform: shop.platform?.toLowerCase() || '',
    name:     shop.shopName,
    status:   shop.status?.toLowerCase() || 'active',
  }
}

export function normalizeProduct(product, index = 0) {
  const inv = product.inventory
  const qty       = inv?.quantity ?? 0
  const reserved  = inv?.reservedQuantity ?? 0
  const threshold = inv?.lowStockThreshold ?? 5
  let status = 'draft'
  if (inv) status = qty === 0 ? 'out_of_stock' : 'active'

  return {
    ...product,
    id:               product.id,
    name:             product.name,
    sku:              product.internalSku || '',
    color:            PRODUCT_COLORS[index % PRODUCT_COLORS.length],
    totalStock:       qty - reserved,
    quantity:         qty,
    reservedQuantity: reserved,
    lowStockThreshold: threshold,
    status,
    category:   '',
    platforms:  [],
    price:      null,
    comparePrice: null,
    updatedAt:  product.updatedAt,
  }
}

export function normalizeShipment(shipment) {
  return {
    ...shipment,
    id:          shipment.id,
    orderId:     shipment.orderId,
    carrier:     shipment.carrier,
    trackingCode: shipment.trackingCode || '',
    customer:    { name: '—', phone: '—', address: '' },
    product:     '',
    total:       shipment.fee || 0,
    cod:         shipment.fee || 0,
    status:      SHIPMENT_STATUS_MAP[shipment.status] ?? shipment.status?.toLowerCase() ?? '',
    platform:    '',
    createdAt:   shipment.createdAt,
    estimatedAt: shipment.estimatedDelivery,
    labelUrl:    shipment.labelUrl || null,
  }
}

// Build a lookup map: shopId → raw BE shop object (for normalizeOrder)
export function buildShopsMap(rawShops) {
  return rawShops.reduce((acc, s) => { acc[s.id] = s; return acc }, {})
}
