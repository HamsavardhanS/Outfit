import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/helpers';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

const Cart = () => {
    const { cart, updateQuantity, removeFromCart, getCartTotal, getDeliveryCharges, getFinalTotal, getCartCount } = useCart();
    const navigate = useNavigate();

    const handleCheckout = () => {
        navigate('/checkout');
    };

    if (cart.length === 0) {
        return (
            <div className="container mx-auto px-4 py-16">
                <Card className="max-w-md mx-auto text-center p-12">
                    <ShoppingBag className="w-24 h-24 mx-auto mb-6 text-gray-300" />
                    <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                        Start adding some amazing products to your cart!
                    </p>
                    <Link to="/products">
                        <Button variant="neon">Start Shopping</Button>
                    </Link>
                </Card>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-4xl font-bold mb-8">Shopping Cart ({getCartCount()} items)</h1>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-4">
                    {cart.map((item) => (
                        <Card key={item.id} className="p-4">
                            <div className="flex gap-4">
                                {/* Product Image */}
                                <img
                                    src={item.product?.images?.[0] || '/placeholder-product.jpg'}
                                    alt={item.product?.title}
                                    className="w-24 h-24 object-cover rounded-lg"
                                />

                                {/* Product Details */}
                                <div className="flex-1">
                                    <Link to={`/product/${item.product_id}`}>
                                        <h3 className="font-semibold text-lg hover:text-neon-purple">
                                            {item.product?.title}
                                        </h3>
                                    </Link>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                        {item.product?.brand}
                                    </p>
                                    {item.size && (
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            Size: {item.size}
                                        </p>
                                    )}
                                    {item.color && (
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            Color: {item.color}
                                        </p>
                                    )}
                                    <p className="text-lg font-bold text-neon-purple mt-2">
                                        {formatPrice(item.product?.price || 0)}
                                    </p>
                                </div>

                                {/* Quantity Controls */}
                                <div className="flex flex-col items-end justify-between">
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg text-red-600 transition-colors"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>

                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                                        >
                                            <Minus className="w-4 h-4" />
                                        </button>
                                        <span className="w-12 text-center font-semibold">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                                        >
                                            <Plus className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                    <Card className="p-6 sticky top-24">
                        <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

                        <div className="space-y-3 mb-6">
                            <div className="flex justify-between">
                                <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                                <span className="font-semibold">{formatPrice(getCartTotal())}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600 dark:text-gray-400">Delivery</span>
                                <span className="font-semibold">
                                    {getDeliveryCharges() === 0 ? 'FREE' : formatPrice(getDeliveryCharges())}
                                </span>
                            </div>
                            <div className="border-t border-gray-200 dark:border-gray-700 pt-3">
                                <div className="flex justify-between text-lg">
                                    <span className="font-bold">Total</span>
                                    <span className="font-bold text-neon-purple">{formatPrice(getFinalTotal())}</span>
                                </div>
                            </div>
                        </div>

                        <Button variant="neon" className="w-full mb-3" onClick={handleCheckout}>
                            Proceed to Checkout
                        </Button>
                        <Link to="/products">
                            <Button variant="outline" className="w-full">
                                Continue Shopping
                            </Button>
                        </Link>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Cart;
