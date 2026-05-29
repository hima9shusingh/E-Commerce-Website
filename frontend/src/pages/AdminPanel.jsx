import { useState } from 'react';
import { LayoutDashboard, Package, ShoppingBag, Users, Plus, Edit2, Trash2 } from 'lucide-react';
import { formatPrice } from '../utils/formatPrice';
import { formatDate } from '../utils/formatDate';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Mock data for Admin Panel
  const stats = [
    { title: 'Total Revenue', value: formatPrice(45231.89), color: 'bg-green-100 text-green-600' },
    { title: 'Total Orders', value: '356', color: 'bg-blue-100 text-blue-600' },
    { title: 'Total Products', value: '1,245', color: 'bg-purple-100 text-purple-600' },
    { title: 'Total Users', value: '8,423', color: 'bg-orange-100 text-orange-600' },
  ];

  const products = [
    { _id: '1', name: 'Premium Wireless Headphones', category: 'Electronics', price: 299, stock: 45 },
    { _id: '2', name: 'Minimalist Ceramic Vase', category: 'Home', price: 45, stock: 12 },
    { _id: '3', name: 'Cotton Blend T-Shirt', category: 'Fashion', price: 25, stock: 0 },
  ];

  return (
    <div className="py-8 pb-16 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
          <p className="text-gray-500 mt-1">Manage your store, products, and users.</p>
        </div>
        <span className="px-4 py-2 bg-brand-100 text-brand-700 font-semibold rounded-full text-sm">
          Admin Privileges Active
        </span>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <nav className="space-y-2">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
                { id: 'products', label: 'Products', icon: Package },
                { id: 'orders', label: 'Orders', icon: ShoppingBag },
                { id: 'users', label: 'Users', icon: Users },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center px-4 py-3 rounded-xl transition-colors ${
                    activeTab === item.id ? 'bg-brand-50 text-brand-600 font-medium' : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <item.icon size={20} className="mr-3" /> {item.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="flex-grow">
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                    <p className="text-gray-500 text-sm font-medium mb-2">{stat.title}</p>
                    <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
                  </div>
                ))}
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 h-96 flex items-center justify-center">
                <p className="text-gray-400">Analytics charts would go here</p>
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-gray-900">Products</h2>
                <button className="flex items-center px-4 py-2 bg-brand-600 text-white rounded-lg font-medium hover:bg-brand-700 transition-colors shadow-sm">
                  <Plus size={18} className="mr-2" /> Add Product
                </button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50/50">
                      <th className="p-4 font-semibold text-gray-600 rounded-tl-xl">Product</th>
                      <th className="p-4 font-semibold text-gray-600">Category</th>
                      <th className="p-4 font-semibold text-gray-600">Price</th>
                      <th className="p-4 font-semibold text-gray-600">Stock</th>
                      <th className="p-4 font-semibold text-gray-600 rounded-tr-xl">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {products.map(product => (
                      <tr key={product._id} className="hover:bg-gray-50/30 transition-colors">
                        <td className="p-4">
                          <div className="font-medium text-gray-900">{product.name}</div>
                          <div className="text-xs text-gray-500 font-mono mt-1">ID: {product._id}</div>
                        </td>
                        <td className="p-4"><span className="px-3 py-1 bg-gray-100 rounded-full text-xs text-gray-600">{product.category}</span></td>
                        <td className="p-4 font-medium">{formatPrice(product.price)}</td>
                        <td className="p-4">
                          {product.stock > 0 ? (
                            <span className="text-green-600 font-medium">{product.stock}</span>
                          ) : (
                            <span className="text-red-500 font-medium">Out of Stock</span>
                          )}
                        </td>
                        <td className="p-4">
                          <div className="flex space-x-2">
                            <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Edit2 size={16} /></button>
                            <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {(activeTab === 'orders' || activeTab === 'users') && (
            <div className="bg-white p-12 rounded-3xl shadow-sm border border-gray-100 text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-2 capitalize">{activeTab} Management</h2>
              <p className="text-gray-500">This section is under construction.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
