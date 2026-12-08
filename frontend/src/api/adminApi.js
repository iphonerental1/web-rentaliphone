/**
 * ADMIN API — terhubung ke seluruh endpoint backend `/api/v1/admin/*`.
 *   GET    /api/v1/admin/dashboard/stats
 *   GET    /api/v1/admin/bookings
 *   POST   /api/v1/admin/bookings
 *   PATCH  /api/v1/admin/bookings/:id/status
 *   PUT    /api/v1/admin/bookings/:id
 *   GET    /api/v1/admin/units
 *   POST   /api/v1/admin/units
 *   PUT    /api/v1/admin/units/:id
 *   PATCH  /api/v1/admin/units/:id/status
 *   DELETE /api/v1/admin/units/:id
 *   GET    /api/v1/admin/models
 *   POST   /api/v1/admin/models
 *   PUT    /api/v1/admin/models/:id
 *   DELETE /api/v1/admin/models/:id
 *   POST   /api/v1/admin/upload
 *   GET    /api/v1/admin/reports
 */

import axiosClient from './axiosClient';
import { ORDER_STATUS, PAYMENT_STATUS, UNIT_STATUS } from '../constants';

// ─────────────────────────────────────────────────────
// MAPPING STATUS FRONTEND <-> BACKEND
// ─────────────────────────────────────────────────────
const fromBackendBookingStatus = (status) => {
  switch (String(status || '').toUpperCase()) {
    case 'PENDING_PAYMENT':
      return ORDER_STATUS.PENDING;
    case 'BOOKED':
      return ORDER_STATUS.PAID;
    case 'ONGOING':
      return ORDER_STATUS.ACTIVE_RENTAL;
    case 'COMPLETED':
      return ORDER_STATUS.COMPLETED;
    case 'CANCELLED':
      return ORDER_STATUS.CANCELLED;
    default:
      return ORDER_STATUS.PENDING;
  }
};

const toBackendBookingStatus = (status) => {
  switch (String(status || '').toUpperCase()) {
    case ORDER_STATUS.PENDING:
    case ORDER_STATUS.WAITING_VERIFICATION:
    case ORDER_STATUS.AWAITING_PAYMENT:
    case 'PENDING_PAYMENT':
      return 'PENDING_PAYMENT';
    case ORDER_STATUS.APPROVED:
    case ORDER_STATUS.PAID:
    case ORDER_STATUS.PREPARING:
    case ORDER_STATUS.READY_FOR_PICKUP:
    case 'BOOKED':
      return 'BOOKED';
    case ORDER_STATUS.ACTIVE_RENTAL:
    case ORDER_STATUS.OUT_FOR_DELIVERY:
    case ORDER_STATUS.OVERDUE:
    case 'ONGOING':
      return 'ONGOING';
    case ORDER_STATUS.COMPLETED:
    case ORDER_STATUS.RETURNED:
    case ORDER_STATUS.INSPECTION_PENDING:
      return 'COMPLETED';
    case ORDER_STATUS.CANCELLED:
      return 'CANCELLED';
    default:
      return undefined;
  }
};

const toBackendUnitStatus = (status) => {
  switch (String(status || '').toUpperCase()) {
    case 'AVAILABLE':
      return 'AVAILABLE';
    case 'RENTED':
    case UNIT_STATUS.IN_RENTAL:
    case UNIT_STATUS.BOOKED:
      return 'RENTED';
    case 'MAINTENANCE':
    case UNIT_STATUS.UNDER_INSPECTION:
    case UNIT_STATUS.LOST:
    case UNIT_STATUS.DECOMMISSIONED:
      return 'MAINTENANCE';
    default:
      return 'AVAILABLE';
  }
};

// ─────────────────────────────────────────────────────
// ADAPTER DATA BACKEND -> FORMAT UI FRONTEND
// ─────────────────────────────────────────────────────
const adaptBooking = (b) => {
  const orderStatus = fromBackendBookingStatus(b.status);
  const rentalFee = Number(b.totalPrice) || 0;
  const fineAmount = Number(b.fineAmount) || 0;
  const dpAmount = Math.round(rentalFee * 0.3);

  return {
    id: b.id,
    orderNumber: b.bookingCode,
    bookingCode: b.bookingCode,
    customerName: b.customerName,
    customerPhone: b.customerPhone,
    customerNik: b.customerIdentity,
    customerIdentity: b.customerIdentity,
    customerAddress: b.customerAddress,
    startDate: b.startDate,
    endDate: b.endDate,
    actualReturnDate: b.actualReturnDate,
    totalDays: b.totalDays,
    rentalFee,
    dpAmount,
    remainingPayment: rentalFee - dpAmount,
    grandTotal: rentalFee + fineAmount,
    fineAmount,
    fines: fineAmount > 0 ? [{ amount: fineAmount, reason: 'Denda pengembalian' }] : [],
    orderStatus,
    backendStatus: b.status,
    bankName: b.bankName,
    proofImage: b.paymentProofUrl,
    paymentProofUrl: b.paymentProofUrl,
    payment: {
      status: ['BOOKED', 'ONGOING', 'COMPLETED'].includes(b.status)
        ? PAYMENT_STATUS.VERIFIED
        : PAYMENT_STATUS.PENDING,
      method: b.bankName ? 'Transfer Bank' : '-',
      bankAccount: b.bankName || '-',
      proofImage: b.paymentProofUrl,
      proofImageUrl: b.paymentProofUrl,
    },
    notes: b.notes || '',
    source: 'WHATSAPP',
    createdAt: b.createdAt,
    unit: b.unit,
    items: b.unit
      ? [
          {
            allocatedUnitId: b.unit.id,
            unitCode: b.unit.unitCode,
            variantId: b.unit.model?.id || b.unit.modelId,
            modelName: b.unit.model?.name || '-',
            storageCapacity: b.unit.model?.storage || '',
            colorName: b.unit.color || '',
          },
        ]
      : [],
  };
};

const adaptUnit = (u) => {
  const bh = Number(u.batteryHealth) || 0;
  return {
    id: u.id,
    unitCode: u.unitCode,
    modelId: u.model?.id || u.modelId,
    variantId: u.model?.id || u.modelId,
    modelName: u.model?.name || '-',
    storageCapacity: u.model?.storage || '',
    colorName: u.color || '',
    color: u.color || '',
    imei: u.imei,
    batteryHealth: bh,
    physicalGrade: bh >= 90 ? 'GRADE_A' : bh >= 80 ? 'GRADE_B' : 'GRADE_C',
    currentStatus: u.status,
    status: u.status,
    notes: '',
    createdAt: u.createdAt,
  };
};

const HIDDEN_MODELS_KEY = 'irent_hidden_models';

const readHiddenModels = () => {
  try {
    const raw = JSON.parse(localStorage.getItem(HIDDEN_MODELS_KEY) || '[]');
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
};

const setModelVisibility = (modelId, isPublished) => {
  const current = new Set(readHiddenModels());
  if (isPublished) {
    current.delete(modelId);
  } else {
    current.add(modelId);
  }
  localStorage.setItem(HIDDEN_MODELS_KEY, JSON.stringify([...current]));
};

const adaptModel = (m) => {
  const dailyRate = Number(m.pricePerDay) || 0;
  const isPublished = !readHiddenModels().includes(m.id);
  return {
    id: m.id,
    modelName: m.name,
    name: m.name,
    slug: m.slug,
    series: m.series,
    storageCapacity: m.storage,
    storage: m.storage,
    dailyRate,
    minRate: dailyRate,
    badge: m.series || '',
    description: m.description || '',
    imageUrl: m.imageUrl || '',
    releaseYear: m.series || '',
    isPublished,
    isCustom: true,
    isOverridden: false,
    variantCount: m.totalUnits ?? 0,
    totalUnits: m.totalUnits ?? 0,
    availableUnits: m.availableUnits ?? 0,
    rentedUnits: m.rentedUnits ?? 0,
    maintenanceUnits: m.maintenanceUnits ?? 0,
    variants: [
      {
        id: m.id,
        storageCapacity: m.storage,
        colorName: m.series || 'Standard',
        dailyRate,
        images: m.imageUrl ? [{ imageUrl: m.imageUrl, isPrimary: true }] : [],
      },
    ],
  };
};

export const adminApi = {
  // ───────────────────────────────────────────────────
  // UPLOAD FILE  (POST /api/v1/admin/upload)
  // ───────────────────────────────────────────────────
  uploadFile: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await axiosClient.post('/admin/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res;
  },

  // ───────────────────────────────────────────────────
  // DASHBOARD OVERVIEW  (GET /api/v1/admin/dashboard/stats)
  // ───────────────────────────────────────────────────
  dashboard: async () => {
    const res = await axiosClient.get('/admin/dashboard/stats');
    const d = res.data || {};
    const rev = d.revenue || {};
    const units = d.units || {};
    const summary = d.bookingsSummary || {};

    return {
      success: true,
      message: res.message,
      data: {
        totalRevenue: rev.totalRevenue || 0,
        monthlyRevenue: rev.monthlyRevenue || 0,
        totalFines: rev.totalFine || 0,
        totalUnits: units.totalUnits || 0,
        availableUnits: units.availableUnits || 0,
        rentedUnits: units.rentedUnits || 0,
        maintenanceUnits: units.maintenanceUnits || 0,
        activeRentals: summary.active || 0,
        pendingOrders: 0,
        totalOrders: summary.total || 0,
        unitByStatus: {
          AVAILABLE: units.availableUnits || 0,
          RENTED: units.rentedUnits || 0,
          MAINTENANCE: units.maintenanceUnits || 0,
        },
        upcomingReturns: (d.returnsToday || []).map((r) => ({
          id: r.id,
          orderNumber: r.bookingCode,
          customerName: r.customerName,
          customerPhone: r.customerPhone,
          endDate: r.endDate,
          orderStatus: fromBackendBookingStatus(r.status),
          isOverdue: r.isOverdue,
          items: [{ modelName: r.modelName, unitCode: r.unitCode }],
        })),
        recentOrders: (d.recentBookings || []).map((r) => ({
          id: r.id,
          orderNumber: r.bookingCode,
          customerName: r.customerName,
          grandTotal: r.totalPrice,
          orderStatus: fromBackendBookingStatus(r.status),
          createdAt: r.createdAt,
        })),
      },
    };
  },

  // ───────────────────────────────────────────────────
  // BOOKINGS  (/api/v1/admin/bookings)
  // ───────────────────────────────────────────────────
  listBookings: async ({ status = '', search = '', startDate = '', endDate = '' } = {}) => {
    const params = {};
    const mappedStatus = status ? toBackendBookingStatus(status) : undefined;
    if (mappedStatus) params.status = mappedStatus;
    if (search) params.search = search;
    if (startDate) params.startDate = startDate;
    if (endDate) params.endDate = endDate;

    const res = await axiosClient.get('/admin/bookings', { params });
    return {
      success: true,
      message: res.message,
      data: (res.data || []).map(adaptBooking),
      meta: res.meta,
    };
  },

  createBooking: async (payload) => {
    // 1. Tentukan unit fisik AVAILABLE (dari unitId langsung atau cari dari modelId/variantId)
    let targetUnitId = payload.unitId;
    if (!targetUnitId && payload.variantId) {
      const unitsRes = await axiosClient.get('/admin/units', {
        params: { modelId: payload.variantId, status: 'AVAILABLE' },
      });
      const availableUnit = (unitsRes.data || [])[0];
      if (!availableUnit) {
        throw new Error('Tidak ada unit fisik yang berstatus AVAILABLE untuk model ini.');
      }
      targetUnitId = availableUnit.id;
    }

    // 2. Upload bukti transfer jika berupa File
    let paymentProofUrl = payload.paymentProofUrl || undefined;
    if (payload.proofFile instanceof File) {
      const uploadRes = await adminApi.uploadFile(payload.proofFile);
      paymentProofUrl = uploadRes.data?.url;
    }

    const body = {
      unitId: targetUnitId,
      customerName: payload.customerName,
      customerPhone: payload.customerPhone,
      customerIdentity: payload.customerIdentity || payload.customerNik || '-',
      customerAddress: payload.customerAddress || undefined,
      startDate: new Date(payload.startDate).toISOString(),
      endDate: new Date(payload.endDate).toISOString(),
      totalDays: payload.totalDays !== undefined ? Number(payload.totalDays) : undefined,
      totalPrice: payload.totalPrice !== undefined ? Number(payload.totalPrice) : undefined,
      bankName: payload.bankName || undefined,
      paymentProofUrl,
      notes: payload.notes || undefined,
      status: toBackendBookingStatus(payload.initialStatus || payload.status) || 'BOOKED',
    };

    const res = await axiosClient.post('/admin/bookings', body);
    return {
      success: true,
      message: res.message || 'Booking berhasil dibuat.',
      data: adaptBooking(res.data),
    };
  },

  verifyPayment: async (bookingId) => {
    const res = await axiosClient.patch(`/admin/bookings/${bookingId}/status`, {
      status: 'BOOKED',
    });
    return {
      success: true,
      message: res.message || 'Pembayaran diverifikasi (BOOKED).',
      data: adaptBooking(res.data),
    };
  },

  updateBookingStatus: async (bookingId, nextStatus, extra = {}) => {
    const status = toBackendBookingStatus(nextStatus);
    const res = await axiosClient.patch(`/admin/bookings/${bookingId}/status`, {
      status,
      ...extra,
    });
    return {
      success: true,
      message: res.message,
      data: adaptBooking(res.data),
    };
  },

  completeBooking: async (bookingId, extra = {}) => {
    const res = await axiosClient.patch(`/admin/bookings/${bookingId}/status`, {
      status: 'COMPLETED',
      ...extra,
    });
    return {
      success: true,
      message: res.message,
      data: adaptBooking(res.data),
    };
  },

  // ───────────────────────────────────────────────────
  // PHYSICAL UNITS  (/api/v1/admin/units)
  // ───────────────────────────────────────────────────
  listUnits: async ({ status = '', search = '', modelId = '' } = {}) => {
    const params = {};
    if (status) params.status = toBackendUnitStatus(status);
    if (search) params.search = search;
    if (modelId) params.modelId = modelId;

    const res = await axiosClient.get('/admin/units', { params });
    return {
      success: true,
      message: res.message,
      data: (res.data || []).map(adaptUnit),
      meta: res.meta,
    };
  },

  createUnit: async (payload) => {
    const body = {
      modelId: payload.modelId || payload.variantId,
      unitCode: payload.unitCode || undefined,
      imei: payload.imei,
      color: payload.color || payload.colorName || 'Natural Titanium',
      batteryHealth: Number(payload.batteryHealth ?? 100),
      status: toBackendUnitStatus(payload.currentStatus || payload.status),
    };
    const res = await axiosClient.post('/admin/units', body);
    return {
      success: true,
      message: res.message || 'Unit berhasil ditambahkan.',
      data: adaptUnit(res.data),
    };
  },

  updateUnit: async (unitId, payload) => {
    const body = {};
    if (payload.modelId || payload.variantId) body.modelId = payload.modelId || payload.variantId;
    if (payload.unitCode) body.unitCode = payload.unitCode;
    if (payload.imei) body.imei = payload.imei;
    if (payload.color || payload.colorName) body.color = payload.color || payload.colorName;
    if (payload.batteryHealth !== undefined) body.batteryHealth = Number(payload.batteryHealth);
    if (payload.currentStatus || payload.status) {
      body.status = toBackendUnitStatus(payload.currentStatus || payload.status);
    }

    const res = await axiosClient.put(`/admin/units/${unitId}`, body);
    return {
      success: true,
      message: res.message || 'Unit berhasil diperbarui.',
      data: adaptUnit(res.data),
    };
  },

  deleteUnit: async (unitId) => {
    const res = await axiosClient.delete(`/admin/units/${unitId}`);
    return {
      success: true,
      message: res.message || 'Unit berhasil dihapus.',
    };
  },

  // ───────────────────────────────────────────────────
  // CATALOG MODELS  (/api/v1/admin/models)
  // ───────────────────────────────────────────────────
  listCatalog: async ({ search = '', series = '' } = {}) => {
    const params = {};
    if (search) params.search = search;
    if (series) params.series = series;

    const res = await axiosClient.get('/admin/models', { params });
    return {
      success: true,
      message: res.message,
      data: (res.data || []).map(adaptModel),
      meta: res.meta,
    };
  },

  createModel: async (payload) => {
    let imageUrl = payload.imageUrl || undefined;
    if (payload.imageFile instanceof File) {
      const uploadRes = await adminApi.uploadFile(payload.imageFile);
      imageUrl = uploadRes.data?.url;
    }

    const body = {
      name: payload.modelName || payload.name,
      series: payload.series || payload.badge || 'iPhone Series',
      storage: payload.storageCapacity || payload.storage || '128GB',
      pricePerDay: Number(payload.dailyRate ?? payload.pricePerDay ?? 0),
      description: payload.description || undefined,
      imageUrl,
    };

    const res = await axiosClient.post('/admin/models', body);
    return {
      success: true,
      message: res.message || 'Model berhasil ditambahkan.',
      data: adaptModel(res.data),
    };
  },

  updateModel: async (modelId, payload) => {
    let imageUrl = payload.imageUrl;
    const firstVariantRate = payload.variantRates?.[0];

    if (firstVariantRate?.imageFile instanceof File) {
      const uploadRes = await adminApi.uploadFile(firstVariantRate.imageFile);
      imageUrl = uploadRes.data?.url;
    } else if (payload.imageFile instanceof File) {
      const uploadRes = await adminApi.uploadFile(payload.imageFile);
      imageUrl = uploadRes.data?.url;
    } else if (firstVariantRate?.imageUrl) {
      imageUrl = firstVariantRate.imageUrl;
    }

    const body = {};
    if (payload.modelName || payload.name) body.name = payload.modelName || payload.name;
    if (payload.badge || payload.series) body.series = payload.badge || payload.series;
    if (payload.storageCapacity || payload.storage) body.storage = payload.storageCapacity || payload.storage;
    if (firstVariantRate?.dailyRate !== undefined) {
      body.pricePerDay = Number(firstVariantRate.dailyRate);
    } else if (payload.pricePerDay !== undefined) {
      body.pricePerDay = Number(payload.pricePerDay);
    }
    if (payload.description !== undefined) body.description = payload.description;
    if (imageUrl !== undefined) body.imageUrl = imageUrl;

    const res = await axiosClient.put(`/admin/models/${modelId}`, body);
    if (payload.isPublished !== undefined) {
      setModelVisibility(modelId, Boolean(payload.isPublished));
    }
    return {
      success: true,
      message: res.message || 'Model berhasil diperbarui.',
      data: adaptModel(res.data),
    };
  },

  deleteModel: async (modelId) => {
    const res = await axiosClient.delete(`/admin/models/${modelId}`);
    return {
      success: true,
      message: res.message || 'Model berhasil dihapus.',
    };
  },

  // ───────────────────────────────────────────────────
  // REPORTS  (GET /api/v1/admin/reports)
  // ───────────────────────────────────────────────────
  reports: async ({ from = '', to = '', status = '' } = {}) => {
    const params = {};
    if (from) params.startDate = from;
    if (to) params.endDate = to;
    if (status) params.status = toBackendBookingStatus(status);

    const res = await axiosClient.get('/admin/reports', { params });
    const d = res.data || {};
    const summary = d.summary || {};
    const transactions = d.transactions || [];

    const rentalDays = transactions.reduce((sum, t) => sum + (Number(t.totalDays) || 0), 0);
    const totalBookings = summary.totalBookings || transactions.length;
    const utilization = totalBookings > 0 ? Math.min(100, Math.round((summary.completedCount + summary.activeCount) / totalBookings * 100)) : 0;

    return {
      success: true,
      message: res.message,
      data: {
        revenue: summary.totalRentalRevenue || 0,
        fines: summary.totalFineRevenue || 0,
        grandTotalRevenue: summary.grandTotalRevenue || 0,
        totalOrders: totalBookings,
        completedCount: summary.completedCount || 0,
        activeCount: summary.activeCount || 0,
        cancelledCount: summary.cancelledCount || 0,
        rentalDays,
        utilization,
        modelBreakdown: d.modelBreakdown || {},
        orders: transactions.map((t) => ({
          id: t.id,
          orderNumber: t.bookingCode,
          customerName: t.customerName,
          customerPhone: t.customerPhone,
          startDate: t.startDate,
          endDate: t.endDate,
          totalDays: t.totalDays,
          grandTotal: t.grandTotal,
          fines: t.fineAmount > 0 ? [{ amount: t.fineAmount }] : [],
          orderStatus: fromBackendBookingStatus(t.status),
          items: [
            {
              modelName: t.modelName,
              storageCapacity: '',
              colorName: t.color,
            },
          ],
        })),
      },
    };
  },
};
