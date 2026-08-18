import React, { useState } from 'react';
import { ShieldCheck, Plus, Edit2, Trash2, TrendingUp, Package, AlertTriangle, DollarSign, ShoppingCart, Users, Check, RefreshCw, BarChart3, Filter } from 'lucide-react';
import { Product, Order, AnalyticsData, ProductVariant } from '../types';

interface AdminDashboardProps {
  products: Product[];
  orders: Order[];
  analytics: AnalyticsData;
  onUpdateOrderStatus: (orderId: string, status: any) => void;
  onUpdateProductStock: (productId: string, variantId: string, newStock: number) => void;
  onAddNewProduct: (newProduct: any) => void;
  onDeleteProduct: (productId: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  products,
  orders,
  analytics,
  onUpdateOrderStatus,
  onUpdateProductStock,
  onAddNewProduct,
  onDeleteProduct
}) => {
  const [activeTab, setActiveTab] = useState<'analytics' | 'products' | 'orders' | 'inventory'>('analytics');
  const [showAddProductModal, setShowAddProductModal] = useState(false);

  // New Product Form State
  const [newProdName, setNewProdName] = useState('');
  const [newProdBrand, setNewProdBrand] = useState('AURA Atelier');
  const [newProdCategory, setNewProdCategory] = useState<'women' | 'men' | 'outerwear' | 'footwear' | 'accessories'>('women');
  const [newProdSubcategory, setNewProdSubcategory] = useState('Dresses');
  const [newProdPrice, setNewProdPrice] = useState(380);
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdImage, setNewProdImage] = useState('https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80');

  // Low stock calculation
  const lowStockThreshold = 5;
  const lowStockItems: { product: Product; variant: ProductVariant }[] = [];
  products.forEach(p => {
    p.variants.forEach(v => {
      if (v.stockQuantity <= lowStockThreshold) {
        lowStockItems.push({ product: p, variant: v });
      }
    });
  });

  const handleCreateProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName.trim()) return;

    const defaultColors = [{ name: 'Onyx Noir', hex: '#18181A' }];
    const defaultSizes = ['XS', 'S', 'M', 'L'];
    const generatedVariants: ProductVariant[] = [];

    defaultColors.forEach(c => {
      defaultSizes.forEach(s => {
        generatedVariants.push({
          id: `var-${Date.now()}-${s}`,
          sku: `AUR-${newProdCategory.toUpperCase()}-${s}`,
          size: s,
          colorName: c.name,
          colorHex: c.hex,
          stockQuantity: 12,
          additionalPrice: 0
        });
      });
    });

    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      name: newProdName,
      brand: newProdBrand,
      category: newProdCategory,
      subcategory: newProdSubcategory,
      basePrice: Number(newProdPrice),
      description: newProdDesc || 'Mastercrafted in Milan with artisanal craftsmanship and premium certified fabrics.',
      images: [newProdImage],
      availableSizes: defaultSizes,
      availableColors: defaultColors,
      variants: generatedVariants,
      rating: 5.0,
      reviewCount: 1,
      materials: ['100% Organic Silk', 'Cupro Lining'],
      careInstructions: ['Dry clean only with green earth solvents'],
      fitType: 'Regular',
      isNewArrival: true
    };

    onAddNewProduct(newProduct);
    setShowAddProductModal(false);
    setNewProdName('');
    setNewProdDesc('');
  };

  return (
    <div id="admin-dashboard-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn text-[#121214]">
      
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-stone-200 gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-6 h-6 text-indigo-900" />
            <h1 className="font-serif text-2xl sm:text-3xl font-light">
              AURA Management Console & Analytics
            </h1>
          </div>
          <p className="text-xs text-stone-500 font-mono mt-1">
            Enterprise Spring Data JPA Database Controller & BullMQ Inventory Manager
          </p>
        </div>

        {/* Action Button */}
        <button
          id="admin-add-product-btn"
          onClick={() => setShowAddProductModal(true)}
          className="px-5 py-2.5 bg-[#121214] text-white text-xs uppercase tracking-wider font-semibold flex items-center space-x-2 hover:bg-black transition-all shadow-md self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product to Catalog</span>
        </button>
      </div>

      {/* Tabs Switcher */}
      <div className="flex space-x-2 mt-6 border-b border-stone-200 overflow-x-auto">
        {[
          { id: 'analytics', label: 'Sales & Performance', icon: TrendingUp },
          { id: 'products', label: `Products (${products.length})`, icon: Package },
          { id: 'orders', label: `Orders (${orders.length})`, icon: ShoppingCart },
          { id: 'inventory', label: `Low Stock Alerts (${lowStockItems.length})`, icon: AlertTriangle }
        ].map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-3 text-xs uppercase tracking-wider font-mono font-medium flex items-center space-x-2 border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-[#121214] text-[#121214] font-bold'
                  : 'border-transparent text-stone-500 hover:text-black'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: ANALYTICS & REVENUE */}
      {activeTab === 'analytics' && (
        <div className="mt-6 space-y-8 animate-fadeIn">
          
          {/* Key Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 bg-white border border-stone-200 shadow-sm">
              <div className="flex items-center justify-between text-stone-500 text-xs font-mono">
                <span>Gross Revenue</span>
                <DollarSign className="w-4 h-4 text-emerald-600" />
              </div>
              <p className="font-serif text-2xl font-bold text-black mt-2 font-mono">
                ${analytics.totalRevenue.toLocaleString()}
              </p>
              <span className="text-[10px] text-emerald-700 font-mono font-semibold">+18.4% vs last cycle</span>
            </div>

            <div className="p-5 bg-white border border-stone-200 shadow-sm">
              <div className="flex items-center justify-between text-stone-500 text-xs font-mono">
                <span>Total Orders</span>
                <ShoppingCart className="w-4 h-4 text-indigo-600" />
              </div>
              <p className="font-serif text-2xl font-bold text-black mt-2 font-mono">
                {analytics.totalOrders.toLocaleString()}
              </p>
              <span className="text-[10px] text-emerald-700 font-mono font-semibold">99.2% Fulfillment rate</span>
            </div>

            <div className="p-5 bg-white border border-stone-200 shadow-sm">
              <div className="flex items-center justify-between text-stone-500 text-xs font-mono">
                <span>Average Order Value</span>
                <TrendingUp className="w-4 h-4 text-amber-600" />
              </div>
              <p className="font-serif text-2xl font-bold text-black mt-2 font-mono">
                ${analytics.averageOrderValue.toFixed(2)}
              </p>
              <span className="text-[10px] text-stone-500 font-mono">Haute Couture benchmark</span>
            </div>

            <div className="p-5 bg-white border border-stone-200 shadow-sm">
              <div className="flex items-center justify-between text-stone-500 text-xs font-mono">
                <span>Registered VIPs</span>
                <Users className="w-4 h-4 text-purple-600" />
              </div>
              <p className="font-serif text-2xl font-bold text-black mt-2 font-mono">
                {analytics.registeredUsersCount.toLocaleString()}
              </p>
              <span className="text-[10px] text-emerald-700 font-mono font-semibold">4.8 avg return rate</span>
            </div>
          </div>

          {/* Category Sales Share Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-6 bg-white border border-stone-200">
              <h3 className="font-mono text-xs uppercase tracking-wider font-semibold mb-4">
                Revenue Distribution by Category
              </h3>
              <div className="space-y-4">
                {analytics.salesByCategory.map(cat => (
                  <div key={cat.category} className="space-y-1">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="capitalize">{cat.category}</span>
                      <span className="font-bold">${cat.revenue.toLocaleString()} ({cat.unitsSold} units)</span>
                    </div>
                    <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-[#121214] h-full"
                        style={{ width: `${(cat.revenue / analytics.totalRevenue) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Performing Creations */}
            <div className="p-6 bg-white border border-stone-200">
              <h3 className="font-mono text-xs uppercase tracking-wider font-semibold mb-4">
                Top Atelier Bestsellers
              </h3>
              <div className="space-y-3">
                {analytics.topSellingProducts.map(prod => (
                  <div key={prod.productId} className="flex items-center justify-between p-2.5 bg-stone-50 border border-stone-200">
                    <div>
                      <h4 className="text-xs font-serif font-medium">{prod.productName}</h4>
                      <span className="text-[10px] font-mono text-stone-500">{prod.unitsSold} dispatches</span>
                    </div>
                    <span className="font-mono text-xs font-bold">${prod.revenue.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: PRODUCT MANAGEMENT */}
      {activeTab === 'products' && (
        <div className="mt-6 space-y-4 animate-fadeIn">
          <div className="overflow-x-auto bg-white border border-stone-200">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-stone-100 border-b border-stone-200 text-stone-700 uppercase tracking-wider">
                <tr>
                  <th className="p-3">Product</th>
                  <th className="p-3">Brand & Category</th>
                  <th className="p-3">Base Price</th>
                  <th className="p-3">Variants</th>
                  <th className="p-3">Total Stock</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {products.map(p => {
                  const totalStock = p.variants.reduce((a, b) => a + b.stockQuantity, 0);
                  return (
                    <tr key={p.id} className="hover:bg-stone-50">
                      <td className="p-3 flex items-center space-x-3">
                        <img src={p.images[0]} alt={p.name} className="w-10 h-12 object-cover bg-stone-200" />
                        <div>
                          <p className="font-serif text-xs font-medium text-black">{p.name}</p>
                          <span className="text-[10px] text-stone-400 font-sans">{p.id}</span>
                        </div>
                      </td>
                      <td className="p-3">
                        <span className="block font-medium">{p.brand}</span>
                        <span className="text-stone-500 uppercase text-[10px]">{p.category}</span>
                      </td>
                      <td className="p-3 font-semibold text-black">${p.basePrice}</td>
                      <td className="p-3">
                        {p.availableSizes.join(', ')} ({p.availableColors.length} colors)
                      </td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 text-[10px] font-bold ${
                          totalStock <= 10 ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          {totalStock} units
                        </span>
                      </td>
                      <td className="p-3 text-right space-x-2">
                        <button
                          onClick={() => onDeleteProduct(p.id)}
                          className="p-1 text-stone-400 hover:text-rose-600"
                          title="Delete from Catalog"
                        >
                          <Trash2 className="w-4 h-4 inline" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: ORDER MANAGEMENT */}
      {activeTab === 'orders' && (
        <div className="mt-6 space-y-4 animate-fadeIn">
          <div className="overflow-x-auto bg-white border border-stone-200">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-stone-100 border-b border-stone-200 text-stone-700 uppercase tracking-wider">
                <tr>
                  <th className="p-3">Order #</th>
                  <th className="p-3">Client</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Items</th>
                  <th className="p-3">Total</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Update Lifecycle</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {orders.map(o => (
                  <tr key={o.id} className="hover:bg-stone-50">
                    <td className="p-3 font-bold text-black">{o.orderNumber}</td>
                    <td className="p-3">
                      <p className="font-sans font-medium">{o.customerName}</p>
                      <span className="text-[10px] text-stone-400">{o.customerEmail}</span>
                    </td>
                    <td className="p-3 text-stone-500">
                      {new Date(o.createdAt).toLocaleDateString()}
                    </td>
                    <td className="p-3">{o.items.length} items</td>
                    <td className="p-3 font-bold">${o.totalAmount}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 text-[10px] uppercase font-bold ${
                        o.status === 'DELIVERED' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {o.status}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <select
                        value={o.status}
                        onChange={(e) => onUpdateOrderStatus(o.id, e.target.value)}
                        className="bg-white border border-stone-300 px-2 py-1 text-[11px] outline-none"
                      >
                        <option value="PENDING">PENDING</option>
                        <option value="PROCESSING">PROCESSING</option>
                        <option value="SHIPPED">SHIPPED</option>
                        <option value="IN_TRANSIT">IN_TRANSIT</option>
                        <option value="OUT_FOR_DELIVERY">OUT_FOR_DELIVERY</option>
                        <option value="DELIVERED">DELIVERED</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: INVENTORY & LOW STOCK ALERTS */}
      {activeTab === 'inventory' && (
        <div className="mt-6 space-y-4 animate-fadeIn">
          <div className="p-4 bg-amber-50 border border-amber-200 text-xs font-mono text-amber-900 flex items-center justify-between">
            <span>🚨 Automatic Spring Scheduled Reorder Trigger (Threshold: &le; 5 units)</span>
            <span>{lowStockItems.length} Variants requiring restock</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {lowStockItems.map(({ product, variant }) => (
              <div key={variant.id} className="p-4 bg-white border border-stone-200 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <img src={product.images[0]} alt={product.name} className="w-12 h-14 object-cover" />
                  <div>
                    <h4 className="text-xs font-serif font-medium">{product.name}</h4>
                    <p className="text-[11px] font-mono text-stone-500">
                      Size: <strong>{variant.size}</strong> &bull; Color: <strong>{variant.colorName}</strong>
                    </p>
                    <span className="text-[10px] font-mono text-rose-600 font-bold">
                      Current Stock: {variant.stockQuantity} units
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => onUpdateProductStock(product.id, variant.id, variant.stockQuantity + 10)}
                    className="px-3 py-1.5 bg-[#121214] text-white text-[11px] font-mono hover:bg-black transition-colors"
                  >
                    +10 Restock
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Product Modal */}
      {showAddProductModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FAF9F6] w-full max-w-lg p-6 border border-stone-300 shadow-2xl relative space-y-4">
            <h2 className="font-serif text-xl font-light">Add New Haute Couture Piece</h2>
            
            <form onSubmit={handleCreateProductSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-stone-600 mb-1 font-mono">Product Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Milanese Silk Kimono Robe"
                  value={newProdName}
                  onChange={(e) => setNewProdName(e.target.value)}
                  className="w-full bg-white border border-stone-300 px-3 py-2 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-600 mb-1 font-mono">Category</label>
                  <select
                    value={newProdCategory}
                    onChange={(e) => setNewProdCategory(e.target.value as any)}
                    className="w-full bg-white border border-stone-300 px-3 py-2 outline-none"
                  >
                    <option value="women">Women</option>
                    <option value="men">Men</option>
                    <option value="outerwear">Outerwear</option>
                    <option value="footwear">Footwear</option>
                    <option value="accessories">Accessories</option>
                  </select>
                </div>

                <div>
                  <label className="block text-stone-600 mb-1 font-mono">Base Price ($)</label>
                  <input
                    type="number"
                    required
                    value={newProdPrice}
                    onChange={(e) => setNewProdPrice(Number(e.target.value))}
                    className="w-full bg-white border border-stone-300 px-3 py-2 outline-none font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-600 mb-1 font-mono">Cover Image URL</label>
                <input
                  type="url"
                  value={newProdImage}
                  onChange={(e) => setNewProdImage(e.target.value)}
                  className="w-full bg-white border border-stone-300 px-3 py-2 outline-none font-mono text-[11px]"
                />
              </div>

              <div>
                <label className="block text-stone-600 mb-1 font-mono">Artisanal Description</label>
                <textarea
                  rows={3}
                  value={newProdDesc}
                  onChange={(e) => setNewProdDesc(e.target.value)}
                  placeholder="Details on textile weave, silken touch, cut..."
                  className="w-full bg-white border border-stone-300 px-3 py-2 outline-none"
                />
              </div>

              <div className="pt-3 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowAddProductModal(false)}
                  className="px-4 py-2 border border-stone-300 text-stone-700 font-mono"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#121214] text-white font-mono uppercase"
                >
                  Publish to Catalog
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
