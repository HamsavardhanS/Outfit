import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, X } from 'lucide-react';
import { supabase } from '../config/supabase';
import ProductGrid from '../components/product/ProductGrid';
import Button from '../components/common/Button';
import { CATEGORIES, BRANDS, PRICE_RANGES, SORT_OPTIONS, SIZES, COLORS } from '../utils/constants';

const ProductListing = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showFilters, setShowFilters] = useState(false);

    const [filters, setFilters] = useState({
        category: searchParams.get('category') || '',
        brand: searchParams.get('brand') || '',
        minPrice: '',
        maxPrice: '',
        sizes: [],
        colors: [],
        search: searchParams.get('search') || '',
    });

    const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'popularity');

    useEffect(() => {
        fetchProducts();
    }, [filters, sortBy]);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            let query = supabase.from('products').select('*');

            // Apply filters
            if (filters.category) {
                query = query.eq('category', filters.category);
            }
            if (filters.brand) {
                query = query.eq('brand', filters.brand);
            }
            if (filters.minPrice) {
                query = query.gte('price', parseFloat(filters.minPrice));
            }
            if (filters.maxPrice) {
                query = query.lte('price', parseFloat(filters.maxPrice));
            }
            if (filters.search) {
                query = query.or(`title.ilike.%${filters.search}%,description.ilike.%${filters.search}%`);
            }

            // Apply sorting
            switch (sortBy) {
                case 'price_asc':
                    query = query.order('price', { ascending: true });
                    break;
                case 'price_desc':
                    query = query.order('price', { ascending: false });
                    break;
                case 'newest':
                    query = query.order('created_at', { ascending: false });
                    break;
                case 'rating':
                    query = query.order('rating', { ascending: false });
                    break;
                default:
                    query = query.order('review_count', { ascending: false });
            }

            const { data, error } = await query;
            if (error) throw error;
            setProducts(data || []);
        } catch (error) {
            console.error('Error fetching products:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const clearFilters = () => {
        setFilters({
            category: '',
            brand: '',
            minPrice: '',
            maxPrice: '',
            sizes: [],
            colors: [],
            search: '',
        });
        setSearchParams({});
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-4xl font-bold">
                    {filters.category ? CATEGORIES.find(c => c.slug === filters.category)?.name : 'All Products'}
                </h1>
                <Button
                    variant="outline"
                    icon={Filter}
                    onClick={() => setShowFilters(!showFilters)}
                    className="md:hidden"
                >
                    Filters
                </Button>
            </div>

            <div className="flex gap-8">
                {/* Filters Sidebar */}
                <aside className={`
          ${showFilters ? 'fixed inset-0 z-50 bg-white dark:bg-gray-900 p-4 overflow-y-auto' : 'hidden'}
          md:block md:relative md:w-64 md:flex-shrink-0
        `}>
                    <div className="flex items-center justify-between mb-6 md:hidden">
                        <h2 className="text-2xl font-bold">Filters</h2>
                        <button onClick={() => setShowFilters(false)}>
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Category Filter */}
                    <div className="mb-6">
                        <h3 className="font-semibold mb-3">Category</h3>
                        <div className="space-y-2">
                            {CATEGORIES.map(category => (
                                <label key={category.id} className="flex items-center">
                                    <input
                                        type="radio"
                                        name="category"
                                        checked={filters.category === category.slug}
                                        onChange={() => handleFilterChange('category', category.slug)}
                                        className="mr-2"
                                    />
                                    {category.name}
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Brand Filter */}
                    <div className="mb-6">
                        <h3 className="font-semibold mb-3">Brand</h3>
                        <select
                            value={filters.brand}
                            onChange={(e) => handleFilterChange('brand', e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
                        >
                            <option value="">All Brands</option>
                            {BRANDS.map(brand => (
                                <option key={brand} value={brand}>{brand}</option>
                            ))}
                        </select>
                    </div>

                    {/* Price Range */}
                    <div className="mb-6">
                        <h3 className="font-semibold mb-3">Price Range</h3>
                        <div className="space-y-2">
                            {PRICE_RANGES.map((range, index) => (
                                <label key={index} className="flex items-center">
                                    <input
                                        type="radio"
                                        name="priceRange"
                                        checked={filters.minPrice === range.min && (range.max === Infinity ? filters.maxPrice === '' : filters.maxPrice === range.max)}
                                        onChange={() => {
                                            handleFilterChange('minPrice', range.min);
                                            handleFilterChange('maxPrice', range.max === Infinity ? '' : range.max);
                                        }}
                                        className="mr-2"
                                    />
                                    {range.label}
                                </label>
                            ))}
                        </div>
                    </div>

                    <Button variant="outline" onClick={clearFilters} className="w-full">
                        Clear Filters
                    </Button>
                </aside>

                {/* Products Grid */}
                <div className="flex-1">
                    {/* Sort and Results Count */}
                    <div className="flex items-center justify-between mb-6">
                        <p className="text-gray-600 dark:text-gray-400">
                            {products.length} products found
                        </p>
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
                        >
                            {SORT_OPTIONS.map(option => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <ProductGrid products={products} loading={loading} />
                </div>
            </div>
        </div>
    );
};

export default ProductListing;
