import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, ShoppingCart, DollarSign, TrendingUp, AlertTriangle } from 'lucide-react';
import { supabase } from '../../config/supabase';
import { useAuth } from '../../context/AuthContext';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { Loader } from '../../components/common/Loader';
import { formatPrice } from '../../utils/helpers';

const AdminDashboard = () => {
    const { isAdmin } = useAuth();
    const [stats, setStats] = useState({
        totalProducts: 0,
        totalOrders: 0,
        totalRevenue: 0,
        lowStockProducts: 0,
    });
    const [recentOrders, setRecentOrders] = useState([]);
    const [lowStockProducts, setLowStockProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (isAdmin) {
            fetchDashboardData();
        }
    }, [isAdmin]);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);

            // Fetch products count
            const { count: productsCount } = await supabase
                .from('products')
                .select('*', { count: 'exact', head: true });

            // Fetch orders count and revenue
            const { data: orders } = await supabase
                .from('orders')
                .select('total_amount');

            const totalRevenue = orders?.reduce((sum, order) => sum + parseFloat(order.total_amount), 0) || 0;

            // Fetch low stock products
            const { data: lowStock } = await supabase
                .from('products')
                .select('*')
                .lte('stock', 10)
                .order('stock', { ascending: true })
                .limit(5);

            // Fetch recent orders
            const { data: recent } = await supabase
                .from('orders')
                .select('*')
                .order('created_at', { ascending: false })
                .limit(5);

            setStats({
                totalProducts: productsCount || 0,
                totalOrders: orders?.length || 0,
                totalRevenue,
                lowStockProducts: lowStock?.length || 0,
            });

            setRecentOrders(recent || []);
            setLowStockProducts(lowStock || []);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    if (!isAdmin) return null;

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <Loader />
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>

            {/* Stats Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <Card className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-500 text-sm">Total Products</p>
                            <p className="text-3xl font-bold mt-2">{stats.totalProducts}</p>
                        </div>
                        <Package className="w-12 h-12 text-neon-purple" />
                    </div>
                </Card>

                <Card className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-500 text-sm">Total Orders</p>
                            <p className="text-3xl font-bold mt-2">{stats.totalOrders}</p>
                        </div>
                        <ShoppingCart className="w-12 h-12 text-neon-blue" />
                    </div>
                </Card>

                <Card className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-500 text-sm">Total Revenue</p>
                            <p className="text-3xl font-bold mt-2">{formatPrice(stats.totalRevenue)}</p>
                        </div>
                        <DollarSign className="w-12 h-12 text-green-500" />
                    </div>
                </Card>

                <Card className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-500 text-sm">Low Stock Items</p>
                            <p className="text-3xl font-bold mt-2">{stats.lowStockProducts}</p>
                        </div>
                        <AlertTriangle className="w-12 h-12 text-yellow-500" />
                    </div>
                </Card>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                {/* Recent Orders */}
                <Card className="p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-bold">Recent Orders</h2>
                        <Link to="/admin/orders">
                            <Button size="sm" variant="outline">
                                View All
                            </Button>
                        </Link>
                    </div>

                    {recentOrders.length === 0 ? (
                        <p className="text-gray-500 text-center py-8">No orders yet</p>
                    ) : (
                        <div className="space-y-4">
                            {recentOrders.map((order) => (
                                <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                    <div>
                                        <p className="font-semibold">Order #{order.id.slice(0, 8)}</p>
                                        <p className="text-sm text-gray-500">{new Date(order.created_at).toLocaleDateString()}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-neon-purple">{formatPrice(order.total_amount)}</p>
                                        <span className={`text-xs px-2 py-1 rounded ${order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                                                order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                                                    'bg-yellow-100 text-yellow-800'
                                            }`}>
                                            {order.status}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </Card>

                {/* Low Stock Products */}
                <Card className="p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-bold">Low Stock Alert</h2>
                        <Link to="/admin/products">
                            <Button size="sm" variant="outline">
                                Manage Stock
                            </Button>
                        </Link>
                    </div>

                    {lowStockProducts.length === 0 ? (
                        <p className="text-gray-500 text-center py-8">All products are well stocked</p>
                    ) : (
                        <div className="space-y-4">
                            {lowStockProducts.map((product) => (
                                <div key={product.id} className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                    <img
                                        src={product.images?.[0] || '/placeholder-product.jpg'}
                                        alt={product.title}
                                        className="w-16 h-16 object-cover rounded"
                                    />
                                    <div className="flex-1">
                                        <p className="font-semibold">{product.title}</p>
                                        <p className="text-sm text-gray-500">{product.brand}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className={`font-bold ${product.stock === 0 ? 'text-red-600' : 'text-yellow-600'}`}>
                                            {product.stock} left
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </Card>
            </div>

            {/* Quick Actions */}
            <Card className="p-6 mt-8">
                <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
                <div className="grid md:grid-cols-3 gap-4">
                    <Link to="/admin/products/add">
                        <Button variant="neon" className="w-full">
                            Add New Product
                        </Button>
                    </Link>
                    <Link to="/admin/products">
                        <Button variant="outline" className="w-full">
                            Manage Products
                        </Button>
                    </Link>
                    <Link to="/admin/orders">
                        <Button variant="outline" className="w-full">
                            View Orders
                        </Button>
                    </Link>
                </div>
            </Card>
        </div>
    );
};

export default AdminDashboard;
