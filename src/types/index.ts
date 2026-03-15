// ─── Core Entity Types ──────────────────────────────────────────────
export type BookingStatus = 'confirmed' | 'pending' | 'cancelled' | 'completed' | 'on-hold';
export type PaymentStatus = 'paid' | 'partial' | 'unpaid' | 'refunded';
export type CommissionStatus = 'pending' | 'approved' | 'paid';
export type UserRole = 'customer' | 'agent' | 'admin' | 'super-admin';
export type Portal = 'customer' | 'agent' | 'admin';

export interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    role: UserRole;
    portal: Portal;
    createdAt: string;
}

// ─── Customer ───────────────────────────────────────────────────────
export interface Customer {
    id: string;
    name: string;
    email: string;
    phone: string;
    avatar?: string;
    nationality: string;
    passportNumber?: string;
    passportExpiry?: string;
    dateOfBirth?: string;
    loyaltyTier: 'bronze' | 'silver' | 'gold' | 'platinum';
    loyaltyPoints: number;
    tags: string[];
    assignedAgent?: string;
    preferredAirline?: string;
    preferredMealType?: string;
    seatPreference?: string;
    totalBookings: number;
    totalSpent: number;
    lastBooking?: string;
    createdAt: string;
    notes?: string;
}

// ─── Booking ─────────────────────────────────────────────────────────
export interface Booking {
    id: string;
    reference: string;
    customerId: string;
    customerName: string;
    agentId: string;
    agentName: string;
    destination: string;
    origin: string;
    departureDate: string;
    returnDate: string;
    status: BookingStatus;
    paymentStatus: PaymentStatus;
    totalAmount: number;
    currency: string;
    commission: number;
    commissionStatus: CommissionStatus;
    type: 'flight' | 'hotel' | 'package' | 'activity' | 'cruise';
    paxCount: number;
    supplierId: string;
    supplierName: string;
    product: string;
    createdAt: string;
    updatedAt: string;
    notes?: string;
}

// ─── Itinerary ───────────────────────────────────────────────────────
export interface ItineraryDay {
    day: number;
    date: string;
    activities: ItineraryActivity[];
}

export interface ItineraryActivity {
    id: string;
    time: string;
    title: string;
    description: string;
    type: 'flight' | 'hotel' | 'activity' | 'restaurant' | 'transport';
    duration?: string;
    location?: string;
    cost?: number;
}

export interface Itinerary {
    id: string;
    title: string;
    destination: string;
    startDate: string;
    endDate: string;
    days: ItineraryDay[];
    customerId?: string;
    agentId?: string;
    status: 'draft' | 'shared' | 'approved' | 'booked';
    totalCost: number;
    createdAt: string;
}

// ─── Agent ───────────────────────────────────────────────────────────
export interface Agent {
    id: string;
    name: string;
    email: string;
    phone: string;
    avatar?: string;
    team: string;
    specialization: string[];
    totalBookings: number;
    totalRevenue: number;
    totalCommission: number;
    conversionRate: number;
    avgResponseTime: string;
    activeClients: number;
    targetRevenue: number;
    status: 'active' | 'inactive' | 'on-leave';
    joinedAt: string;
    lastActive: string;
}

// ─── Supplier ────────────────────────────────────────────────────────
export interface Supplier {
    id: string;
    name: string;
    type: 'airline' | 'hotel' | 'tour-operator' | 'dmc' | 'cruise' | 'activity';
    country: string;
    category: string;
    contactEmail: string;
    contactPhone: string;
    commissionRate: number;
    contractExpiry: string;
    totalOrders: number;
    totalValue: number;
    rating: number;
    status: 'active' | 'inactive' | 'pending';
    paymentTerms: string;
}

// ─── Product / Package ───────────────────────────────────────────────
export interface TravelProduct {
    id: string;
    name: string;
    title: string;
    type: 'package' | 'hotel' | 'flight' | 'activity' | 'cruise';
    destination: string;
    description: string;
    price: number;
    currency: string;
    duration?: string;
    days?: number;
    rating: number;
    reviewCount: number;
    imageUrl: string;
    supplierId: string;
    supplierName: string;
    inclusions: string[];
    includes: string[];
    available: boolean;
    stock?: number;
    tags: string[];
}

// ─── Quotation ───────────────────────────────────────────────────────
export interface Quotation {
    id: string;
    reference: string;
    customerId: string;
    customerName: string;
    agentId: string;
    title: string;
    destination: string;
    items: QuotationItem[];
    subtotal: number;
    markup: number;
    discount: number;
    total: number;
    currency: string;
    validUntil: string;
    status: 'draft' | 'sent' | 'viewed' | 'accepted' | 'rejected' | 'expired';
    createdAt: string;
    sentAt?: string;
    viewedAt?: string;
    notes?: string;
}

export interface QuotationItem {
    id: string;
    type: 'flight' | 'hotel' | 'activity' | 'transfer' | 'other';
    name: string;
    description?: string;
    quantity: number;
    unitPrice: number;
    total: number;
}

// ─── Communication ───────────────────────────────────────────────────
export interface Message {
    id: string;
    threadId: string;
    customerId: string;
    customerName: string;
    agentId?: string;
    content: string;
    channel: 'email' | 'sms' | 'whatsapp' | 'in-app';
    direction: 'inbound' | 'outbound';
    timestamp: string;
    read: boolean;
    sentiment?: 'positive' | 'neutral' | 'negative';
}

export interface MessageThread {
    id: string;
    customerId: string;
    customerName: string;
    customerAvatar?: string;
    agentId: string;
    subject: string;
    lastMessage: string;
    lastMessageAt: string;
    unreadCount: number;
    channel: 'email' | 'sms' | 'whatsapp' | 'in-app';
    sentiment?: 'positive' | 'neutral' | 'negative';
    bookingRef?: string;
}

// ─── Financial ───────────────────────────────────────────────────────
export interface Invoice {
    id: string;
    invoiceNumber: string;
    bookingId: string;
    customerId: string;
    customerName: string;
    amount: number;
    currency: string;
    status: PaymentStatus;
    dueDate: string;
    issueDate: string;
    paidDate?: string;
}

export interface Commission {
    id: string;
    agentId: string;
    agentName: string;
    bookingId: string;
    bookingRef: string;
    customerName: string;
    amount: number;
    currency: string;
    status: CommissionStatus;
    expectedDate: string;
    paidDate?: string;
}

// ─── Analytics ───────────────────────────────────────────────────────
export interface RevenueDataPoint {
    month: string;
    revenue: number;
    target: number;
    bookings: number;
}

export interface KpiMetric {
    label: string;
    value: string | number;
    change: number;
    changeType: 'increase' | 'decrease';
    prefix?: string;
    suffix?: string;
    icon?: string;
}

// ─── Notification ────────────────────────────────────────────────────
export interface AppNotification {
    id: string;
    title: string;
    message: string;
    type: 'info' | 'success' | 'warning' | 'error';
    read: boolean;
    timestamp: string;
    link?: string;
}
