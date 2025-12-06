import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, TrendingUp, Zap, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { supabase } from '../config/supabase';
import ProductGrid from '../components/product/ProductGrid';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import { CATEGORIES } from '../utils/constants';

const Home = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [trendingProducts, setTrendingProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const heroSlides = [
        {
            title: 'Summer Collection 2024',
            subtitle: 'Discover the latest trends',
            image: '/hero-1.jpg',
            cta: 'Shop Now',
            link: '/products',
        },
        {
            title: 'Premium Fashion',
            subtitle: 'Elevate your style',
            image: '/hero-2.jpg',
            cta: 'Explore',
            link: '/products',
        },
        {
            title: 'New Arrivals',
            subtitle: 'Fresh styles just for you',
            image: '/hero-3.jpg',
            cta: 'View Collection',
            link: '/products?sort=newest',
        },
    ];

    useEffect(() => {
        fetchProducts();
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    const fetchProducts = async () => {
        try {
            setLoading(true);

            // Fetch featured products
            const { data: featured } = await supabase
                .from('products')
                .select('*')
                .eq('is_featured', true)
                .limit(8);

            // Fetch trending products (highest rated)
            const { data: trending } = await supabase
                .from('products')
                .select('*')
                .order('rating', { ascending: false })
                .limit(8);

            setFeaturedProducts(featured || []);
            setTrendingProducts(trending || []);
        } catch (error) {
            console.error('Error fetching products:', error);
        } finally {
            setLoading(false);
        }
    };

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
    };

    return (
        <div className="min-h-screen">
            {/* Hero Slider */}
            <section className="relative h-[600px] overflow-hidden">
                {heroSlides.map((slide, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: currentSlide === index ? 1 : 0 }}
                        transition={{ duration: 0.5 }}
                        className={`absolute inset-0 ${currentSlide === index ? 'z-10' : 'z-0'}`}
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent z-10" />
                        <div
                            className="absolute inset-0 bg-cover bg-center"
                            style={{
                                backgroundImage: `url(${slide.image})`,
                                backgroundColor: '#667eea', // Fallback gradient color
                            }}
                        />
                        <div className="relative z-20 container mx-auto px-4 h-full flex items-center">
                            <div className="max-w-2xl">
                                <motion.h1
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.2 }}
                                    className="text-5xl md:text-7xl font-bold text-white mb-4"
                                >
                                    {slide.title}
                                </motion.h1>
                                <motion.p
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.3 }}
                                    className="text-xl md:text-2xl text-gray-200 mb-8"
                                >
                                    {slide.subtitle}
                                </motion.p>
                                <motion.div
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.4 }}
                                >
                                    <Link to={slide.link}>
                                        <Button variant="neon" size="lg" icon={ArrowRight} iconPosition="right">
                                            {slide.cta}
                                        </Button>
                                    </Link>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                ))}

                {/* Slider Controls */}
                <button
                    onClick={prevSlide}
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
                >
                    <ChevronLeft className="w-6 h-6 text-white" />
                </button>
                <button
                    onClick={nextSlide}
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
                >
                    <ChevronRight className="w-6 h-6 text-white" />
                </button>

                {/* Slide Indicators */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex space-x-2">
                    {heroSlides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentSlide(index)}
                            className={`w-3 h-3 rounded-full transition-all ${currentSlide === index ? 'bg-white w-8' : 'bg-white/50'
                                }`}
                        />
                    ))}
                </div>
            </section>

            {/* Categories */}
            <section className="py-16 bg-gray-50 dark:bg-gray-800/50">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12">Shop by Category</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {CATEGORIES.map((category) => (
                            <div
                                key={category.id}
                                onClick={() => window.location.href = `/products?category=${category.slug}`}
                                className="cursor-pointer"
                            >
                                <Card hover3d className="group">
                                    <div className="aspect-square bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                                        <h3 className="text-2xl font-bold group-hover:scale-110 transition-transform">
                                            {category.name}
                                        </h3>
                                    </div>
                                </Card>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Flash Sale / Featured Products */}
            {featuredProducts.length > 0 && (
                <section className="py-16">
                    <div className="container mx-auto px-4">
                        <div className="flex items-center justify-between mb-8">
                            <div className="flex items-center space-x-3">
                                <Zap className="w-8 h-8 text-yellow-500" />
                                <h2 className="text-4xl font-bold">Flash Sale</h2>
                            </div>
                            <Link to="/products">
                                <Button variant="outline">View All</Button>
                            </Link>
                        </div>
                        <ProductGrid products={featuredProducts} loading={loading} />
                    </div>
                </section>
            )}

            {/* Trending Products */}
            {trendingProducts.length > 0 && (
                <section className="py-16 bg-gray-50 dark:bg-gray-800/50">
                    <div className="container mx-auto px-4">
                        <div className="flex items-center justify-between mb-8">
                            <div className="flex items-center space-x-3">
                                <TrendingUp className="w-8 h-8 text-neon-purple" />
                                <h2 className="text-4xl font-bold">Trending Now</h2>
                            </div>
                            <Link to="/products?sort=rating">
                                <Button variant="outline">View All</Button>
                            </Link>
                        </div>
                        <ProductGrid products={trendingProducts} loading={loading} />
                    </div>
                </section>
            )}

            {/* CTA Banner */}
            <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Join the Clothify Community
                    </h2>
                    <p className="text-xl mb-8 max-w-2xl mx-auto">
                        Get exclusive access to new arrivals, special offers, and fashion tips
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="px-6 py-3 rounded-lg text-gray-900 w-full sm:w-96"
                        />
                        <Button variant="secondary" size="lg">
                            Subscribe
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
