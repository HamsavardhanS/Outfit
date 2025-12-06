import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { supabase, uploadImage } from '../../config/supabase';
import { useToast } from '../../components/common/Toast';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import { CATEGORIES, SIZES, COLORS } from '../../utils/constants';

const AddProduct = () => {
    const navigate = useNavigate();
    const { isAdmin } = useAuth();
    const toast = useToast();
    const [loading, setLoading] = useState(false);
    const [imageFiles, setImageFiles] = useState([]);
    const [imagePreviews, setImagePreviews] = useState([]);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        price: '',
        original_price: '',
        brand: '',
        category: '',
        sizes: [],
        colors: [],
        stock: '',
        is_featured: false,
    });

    const [errors, setErrors] = useState({});

    if (!isAdmin) {
        navigate('/');
        return null;
    }

    const handleImageSelect = (e) => {
        const files = Array.from(e.target.files);
        if (files.length + imageFiles.length > 5) {
            toast.error('Maximum 5 images allowed');
            return;
        }

        setImageFiles([...imageFiles, ...files]);

        files.forEach((file) => {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreviews((prev) => [...prev, reader.result]);
            };
            reader.readAsDataURL(file);
        });
    };

    const removeImage = (index) => {
        setImageFiles(imageFiles.filter((_, i) => i !== index));
        setImagePreviews(imagePreviews.filter((_, i) => i !== index));
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleMultiSelect = (name, value) => {
        setFormData((prev) => ({
            ...prev,
            [name]: prev[name].includes(value)
                ? prev[name].filter((item) => item !== value)
                : [...prev[name], value],
        }));
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.title) newErrors.title = 'Title is required';
        if (!formData.price) newErrors.price = 'Price is required';
        if (!formData.category) newErrors.category = 'Category is required';
        if (imageFiles.length === 0) newErrors.images = 'At least one image is required';
        if (!formData.stock) newErrors.stock = 'Stock is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        try {
            setLoading(true);

            // Upload images
            const imageUrls = [];
            for (const file of imageFiles) {
                const url = await uploadImage(file, 'products');
                if (url) imageUrls.push(url);
            }

            if (imageUrls.length === 0) {
                toast.error('Failed to upload images');
                return;
            }

            // Create product
            const { data, error } = await supabase.from('products').insert([
                {
                    title: formData.title,
                    description: formData.description,
                    price: parseFloat(formData.price),
                    original_price: formData.original_price ? parseFloat(formData.original_price) : null,
                    brand: formData.brand,
                    category: formData.category,
                    sizes: formData.sizes,
                    colors: formData.colors,
                    images: imageUrls,
                    stock: parseInt(formData.stock),
                    is_featured: formData.is_featured,
                },
            ]);

            if (error) throw error;

            toast.success('Product added successfully!');
            navigate('/admin/products');
        } catch (error) {
            console.error('Error adding product:', error);
            toast.error('Failed to add product');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-bold mb-8">Add New Product</h1>

                <Card className="p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Basic Information */}
                        <div>
                            <h2 className="text-2xl font-semibold mb-4">Basic Information</h2>
                            <div className="grid md:grid-cols-2 gap-4">
                                <Input
                                    label="Product Title"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    error={errors.title}
                                    placeholder="e.g., Classic Cotton T-Shirt"
                                />
                                <Input
                                    label="Brand"
                                    name="brand"
                                    value={formData.brand}
                                    onChange={handleChange}
                                    placeholder="e.g., Nike, Adidas"
                                />
                            </div>

                            <div className="mt-4">
                                <label className="block text-sm font-medium mb-2">Description</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows={4}
                                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-neon-purple"
                                    placeholder="Product description..."
                                />
                            </div>
                        </div>

                        {/* Pricing */}
                        <div>
                            <h2 className="text-2xl font-semibold mb-4">Pricing</h2>
                            <div className="grid md:grid-cols-3 gap-4">
                                <Input
                                    label="Price (₹)"
                                    name="price"
                                    type="number"
                                    value={formData.price}
                                    onChange={handleChange}
                                    error={errors.price}
                                    placeholder="999"
                                />
                                <Input
                                    label="Original Price (₹)"
                                    name="original_price"
                                    type="number"
                                    value={formData.original_price}
                                    onChange={handleChange}
                                    placeholder="1499"
                                />
                                <Input
                                    label="Stock"
                                    name="stock"
                                    type="number"
                                    value={formData.stock}
                                    onChange={handleChange}
                                    error={errors.stock}
                                    placeholder="50"
                                />
                            </div>
                        </div>

                        {/* Category */}
                        <div>
                            <h2 className="text-2xl font-semibold mb-4">Category</h2>
                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-neon-purple"
                            >
                                <option value="">Select Category</option>
                                {CATEGORIES.map((cat) => (
                                    <option key={cat.id} value={cat.slug}>
                                        {cat.name}
                                    </option>
                                ))}
                            </select>
                            {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category}</p>}
                        </div>

                        {/* Sizes */}
                        <div>
                            <h2 className="text-2xl font-semibold mb-4">Available Sizes</h2>
                            <div className="flex flex-wrap gap-2">
                                {SIZES.map((size) => (
                                    <button
                                        key={size}
                                        type="button"
                                        onClick={() => handleMultiSelect('sizes', size)}
                                        className={`px-4 py-2 rounded-lg border transition-colors ${formData.sizes.includes(size)
                                                ? 'bg-neon-purple text-white border-neon-purple'
                                                : 'border-gray-300 dark:border-gray-600 hover:border-neon-purple'
                                            }`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Colors */}
                        <div>
                            <h2 className="text-2xl font-semibold mb-4">Available Colors</h2>
                            <div className="flex flex-wrap gap-2">
                                {COLORS.map((color) => (
                                    <button
                                        key={color.name}
                                        type="button"
                                        onClick={() => handleMultiSelect('colors', color.name)}
                                        className={`px-4 py-2 rounded-lg border transition-colors ${formData.colors.includes(color.name)
                                                ? 'bg-neon-purple text-white border-neon-purple'
                                                : 'border-gray-300 dark:border-gray-600 hover:border-neon-purple'
                                            }`}
                                    >
                                        {color.name}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Images */}
                        <div>
                            <h2 className="text-2xl font-semibold mb-4">Product Images</h2>
                            <div className="space-y-4">
                                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                                    {imagePreviews.map((preview, index) => (
                                        <div key={index} className="relative aspect-square">
                                            <img src={preview} alt={`Preview ${index + 1}`} className="w-full h-full object-cover rounded-lg" />
                                            <button
                                                type="button"
                                                onClick={() => removeImage(index)}
                                                className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                        </div>
                                    ))}
                                    {imageFiles.length < 5 && (
                                        <label className="aspect-square border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-neon-purple transition-colors">
                                            <Upload className="w-8 h-8 mb-2 text-gray-400" />
                                            <span className="text-sm text-gray-500">Upload Image</span>
                                            <input type="file" accept="image/*" onChange={handleImageSelect} className="hidden" multiple />
                                        </label>
                                    )}
                                </div>
                                {errors.images && <p className="text-red-500 text-sm">{errors.images}</p>}
                                <p className="text-sm text-gray-500">Upload up to 5 images. First image will be the main image.</p>
                            </div>
                        </div>

                        {/* Featured */}
                        <div>
                            <label className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    name="is_featured"
                                    checked={formData.is_featured}
                                    onChange={handleChange}
                                    className="w-5 h-5 rounded border-gray-300 text-neon-purple focus:ring-neon-purple"
                                />
                                <span className="text-sm font-medium">Mark as Featured Product</span>
                            </label>
                        </div>

                        {/* Submit */}
                        <div className="flex gap-4">
                            <Button type="submit" variant="neon" loading={loading} className="flex-1">
                                Add Product
                            </Button>
                            <Button type="button" variant="outline" onClick={() => navigate('/admin/products')}>
                                Cancel
                            </Button>
                        </div>
                    </form>
                </Card>
            </div>
        </div>
    );
};

export default AddProduct;
