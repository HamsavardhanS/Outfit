import { Link } from 'react-router-dom';
import { Heart, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import { useToast } from '../common/Toast';
import { formatPrice, getStockStatus } from '../../utils/helpers';
import Card from '../common/Card';
import Button from '../common/Button';

const ProductCard = ({ product, onQuickView }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [isWishlistHovered, setIsWishlistHovered] = useState(false);
    const { isInWishlist, toggleWishlist } = useWishlist();
    const { addToCart } = useCart();
    const toast = useToast();

    const handleWishlistToggle = async (e) => {
        e.preventDefault();
        const result = await toggleWishlist(product);
        if (result.success) {
            toast.success(result.message);
        }
    };

    const handleAddToCart = async (e) => {
        e.preventDefault();
        const result = await addToCart(product, 1);
        if (result.success) {
            toast.success('Added to cart!');
        } else {
            toast.error('Failed to add to cart');
        }
    };

    const stockStatus = getStockStatus(product.stock);
    const inWishlist = isInWishlist(product.id);

    return (
        <Link to={`/product/${product.id}`}>
            <Card
                hover3d
                className="group relative"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                {/* Image */}
                <div className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-gray-700">
                    <img
                        src={product.images?.[0] || '/placeholder-product.jpg'}
                        alt={product.title}
                        className="product-image w-full h-full object-cover"
                    />

                    {/* Wishlist Button - Hidden on Card Hover, Visible on Button Hover */}
                    <button
                        onClick={handleWishlistToggle}
                        onMouseEnter={() => setIsWishlistHovered(true)}
                        onMouseLeave={() => setIsWishlistHovered(false)}
                        className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm transition-all z-10 ${isHovered && !isWishlistHovered ? 'opacity-0 pointer-events-none' : 'opacity-100'
                            } ${inWishlist
                                ? 'bg-neon-pink text-white'
                                : 'bg-white/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 hover:bg-neon-pink hover:text-white'
                            }`}
                    >
                        <Heart className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} />
                    </button>

                    {/* Add to Cart Overlay - Show on Hover */}
                    {isHovered && (
                        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center gap-2 animate-fade-in">
                            <Button size="sm" variant="neon" icon={ShoppingCart} onClick={handleAddToCart}>
                                Add to Cart
                            </Button>
                        </div>
                    )}

                    {/* Stock Badge */}
                    {product.stock < 10 && (
                        <div className="absolute top-3 left-3 px-2 py-1 rounded-lg bg-orange-500 text-white text-xs font-semibold">
                            {stockStatus.label}
                        </div>
                    )}
                </div>

                {/* Content */}
                <div className="p-4">
                    <h3 className="font-semibold text-lg mb-1 line-clamp-1">{product.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-2 line-clamp-1">{product.brand}</p>

                    {/* Price */}
                    <div className="flex items-center justify-between">
                        <div>
                            <span className="text-xl font-bold text-neon-purple">{formatPrice(product.price)}</span>
                            {product.original_price && product.original_price > product.price && (
                                <span className="ml-2 text-sm text-gray-400 line-through">
                                    {formatPrice(product.original_price)}
                                </span>
                            )}
                        </div>

                        {/* Rating */}
                        {product.rating && (
                            <div className="flex items-center">
                                <span className="text-yellow-500">★</span>
                                <span className="ml-1 text-sm font-medium">{product.rating}</span>
                            </div>
                        )}
                    </div>
                </div>
            </Card>
        </Link>
    );
};

export default ProductCard;
