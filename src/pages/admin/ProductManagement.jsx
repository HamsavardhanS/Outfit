import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
import { supabase, deleteImage } from '../../config/supabase';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../components/common/Toast';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import { Loader } from '../../components/common/Loader';
import { formatPrice } from '../../utils/helpers';

const ProductManagement = () => {
    const navigate = useNavigate();
    const { isAdmin } = useAuth();
    const toast = useToast();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [deleteLoading, setDeleteLoading] = useState(null);

    useEffect(() => {
        if (!isAdmin) {
            navigate('/');
            return;
        }
        fetchProducts();
    }, [isAdmin]);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('products')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setProducts(data || []);
        } catch (error) {
            console.error('Error fetching products:', error);
            toast.error('Failed to load products');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (product) => {
        if (!confirm(`Are you sure you want to delete "${product.title}"?`)) return;

        try {
            setDeleteLoading(product.id);

            // Delete images from storage
            if (product.images && product.images.length > 0) {
                for (const imageUrl of product.images) {
                    await deleteImage(imageUrl);
                }
            }

            // Delete product from database
            const { error } = await supabase.from('products').delete().eq('id', product.id);

            if (error) throw error;

            toast.success('Product deleted successfully');
            fetchProducts();
        } catch (error) {
            console.error('Error deleting product:', error);
            toast.error('Failed to delete product');
        } finally {
            setDeleteLoading(null);
        }
    };

    const filteredProducts = products.filter((product) =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (!isAdmin) return null;

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-4xl font-bold">Product Management</h1>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">
                        Total Products: {products.length}
                    </p>
                </div>
                <Link to="/admin/products/add">
                    <Button variant="neon" icon={Plus}>
                        Add New Product
                    </Button>
                </Link>
            </div>

            {/* Search */}
            <Card className="p-4 mb-6">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-neon-purple"
                    />
                </div>
            </Card>

            {/* Products Table */}
            {loading ? (
                <div className="flex justify-center py-12">
                    <Loader />
                </div>
            ) : filteredProducts.length === 0 ? (
                <Card className="p-12 text-center">
                    <p className="text-gray-500 text-lg">No products found</p>
                    <Link to="/admin/products/add">
                        <Button variant="neon" className="mt-4">
                            Add Your First Product
                        </Button>
                    </Link>
                </Card>
            ) : (
                <div className="grid gap-4">
                    {filteredProducts.map((product) => (
                        <Card key={product.id} className="p-4">
                            <div className="flex gap-4">
                                {/* Product Image */}
                                <img
                                    src={product.images?.[0] || '/placeholder-product.jpg'}
                                    alt={product.title}
                                    className="w-24 h-24 object-cover rounded-lg"
                                />

                                {/* Product Info */}
                                <div className="flex-1">
                                    <h3 className="font-semibold text-lg">{product.title}</h3>
                                    <p className="text-sm text-gray-500">{product.brand}</p>
                                    <div className="flex items-center gap-4 mt-2">
                                        <span className="text-neon-purple font-bold">{formatPrice(product.price)}</span>
                                        {product.original_price && (
                                            <span className="text-gray-400 line-through text-sm">
                                                {formatPrice(product.original_price)}
                                            </span>
                                        )}
                                        <span className={`text-sm ${product.stock > 10 ? 'text-green-600' : 'text-red-600'}`}>
                                            Stock: {product.stock}
                                        </span>
                                        <span className="text-sm text-gray-500 capitalize">{product.category}</span>
                                        {product.is_featured && (
                                            <span className="text-xs bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 px-2 py-1 rounded">
                                                Featured
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex flex-col gap-2">
                                    <Link to={`/admin/products/edit/${product.id}`}>
                                        <Button size="sm" variant="outline" icon={Edit} className="w-full">
                                            Edit
                                        </Button>
                                    </Link>
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        icon={Trash2}
                                        onClick={() => handleDelete(product)}
                                        loading={deleteLoading === product.id}
                                        className="text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                                    >
                                        Delete
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProductManagement;
