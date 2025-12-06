import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Mail } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-900 text-gray-300 mt-auto">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div>
                        <h3 className="text-2xl font-bold gradient-text mb-4">Clothify</h3>
                        <p className="text-sm text-gray-400 mb-4">
                            Your premium fashion destination. Discover the latest trends and timeless classics.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="hover:text-neon-purple transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="hover:text-neon-purple transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="hover:text-neon-purple transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="hover:text-neon-purple transition-colors">
                                <Youtube className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Shop */}
                    <div>
                        <h4 className="font-semibold text-white mb-4">Shop</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/products?category=men" className="hover:text-neon-purple transition-colors">Men</Link></li>
                            <li><Link to="/products?category=women" className="hover:text-neon-purple transition-colors">Women</Link></li>
                            <li><Link to="/products?category=kids" className="hover:text-neon-purple transition-colors">Kids</Link></li>
                            <li><Link to="/products?category=accessories" className="hover:text-neon-purple transition-colors">Accessories</Link></li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h4 className="font-semibold text-white mb-4">Customer Service</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/orders" className="hover:text-neon-purple transition-colors">Track Order</Link></li>
                            <li><a href="#" className="hover:text-neon-purple transition-colors">Returns & Exchanges</a></li>
                            <li><a href="#" className="hover:text-neon-purple transition-colors">Shipping Info</a></li>
                            <li><a href="#" className="hover:text-neon-purple transition-colors">FAQs</a></li>
                            <li><a href="#" className="hover:text-neon-purple transition-colors">Contact Us</a></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="font-semibold text-white mb-4">Newsletter</h4>
                        <p className="text-sm text-gray-400 mb-4">
                            Subscribe to get special offers and updates.
                        </p>
                        <form className="flex">
                            <input
                                type="email"
                                placeholder="Your email"
                                className="flex-1 px-4 py-2 rounded-l-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-neon-purple"
                            />
                            <button
                                type="submit"
                                className="px-4 py-2 bg-neon-purple text-white rounded-r-lg hover:bg-neon-pink transition-colors"
                            >
                                <Mail className="w-5 h-5" />
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
                    <p>&copy; {currentYear} Clothify. All rights reserved.</p>
                    <div className="mt-2 space-x-4">
                        <a href="#" className="hover:text-neon-purple transition-colors">Privacy Policy</a>
                        <span>•</span>
                        <a href="#" className="hover:text-neon-purple transition-colors">Terms of Service</a>
                        <span>•</span>
                        <a href="#" className="hover:text-neon-purple transition-colors">Cookie Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
