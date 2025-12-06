// App Constants

export const CATEGORIES = [
    { id: 'men', name: 'Men', slug: 'men' },
    { id: 'women', name: 'Women', slug: 'women' },
    { id: 'kids', name: 'Kids', slug: 'kids' },
    { id: 'accessories', name: 'Accessories', slug: 'accessories' },
];

export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export const COLORS = [
    { name: 'Black', hex: '#000000' },
    { name: 'White', hex: '#FFFFFF' },
    { name: 'Red', hex: '#EF4444' },
    { name: 'Blue', hex: '#3B82F6' },
    { name: 'Green', hex: '#10B981' },
    { name: 'Yellow', hex: '#F59E0B' },
    { name: 'Pink', hex: '#EC4899' },
    { name: 'Purple', hex: '#8B5CF6' },
    { name: 'Gray', hex: '#6B7280' },
    { name: 'Navy', hex: '#1E3A8A' },
];

export const BRANDS = [
    'Nike',
    'Adidas',
    'Puma',
    'Zara',
    'H&M',
    'Levi\'s',
    'Tommy Hilfiger',
    'Calvin Klein',
    'Ralph Lauren',
    'Gap',
];

export const ORDER_STATUS = {
    PLACED: 'placed',
    CONFIRMED: 'confirmed',
    PACKED: 'packed',
    SHIPPED: 'shipped',
    OUT_FOR_DELIVERY: 'out_for_delivery',
    DELIVERED: 'delivered',
    CANCELLED: 'cancelled',
};

export const ORDER_STATUS_LABELS = {
    [ORDER_STATUS.PLACED]: 'Order Placed',
    [ORDER_STATUS.CONFIRMED]: 'Confirmed',
    [ORDER_STATUS.PACKED]: 'Packed',
    [ORDER_STATUS.SHIPPED]: 'Shipped',
    [ORDER_STATUS.OUT_FOR_DELIVERY]: 'Out for Delivery',
    [ORDER_STATUS.DELIVERED]: 'Delivered',
    [ORDER_STATUS.CANCELLED]: 'Cancelled',
};

export const PRICE_RANGES = [
    { label: 'Under ₹500', min: 0, max: 500 },
    { label: '₹500 - ₹1000', min: 500, max: 1000 },
    { label: '₹1000 - ₹2000', min: 1000, max: 2000 },
    { label: '₹2000 - ₹5000', min: 2000, max: 5000 },
    { label: 'Above ₹5000', min: 5000, max: Infinity },
];

export const SORT_OPTIONS = [
    { label: 'Popularity', value: 'popularity' },
    { label: 'Price: Low to High', value: 'price_asc' },
    { label: 'Price: High to Low', value: 'price_desc' },
    { label: 'Newest First', value: 'newest' },
    { label: 'Rating', value: 'rating' },
];

export const DELIVERY_CHARGES = 50;
export const FREE_DELIVERY_THRESHOLD = 1000;

export const PAYMENT_METHODS = [
    { id: 'cod', name: 'Cash on Delivery', description: 'Pay when you receive' },
    { id: 'card', name: 'Credit/Debit Card', description: 'Coming soon', disabled: true },
    { id: 'upi', name: 'UPI', description: 'Coming soon', disabled: true },
];
