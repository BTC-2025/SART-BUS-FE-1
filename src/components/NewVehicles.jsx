import React, { useState } from 'react';
import ProductCreateMaroon from './ProductCreateMaroon';
import { CategoryCreate } from './CategoryAdmin';
import { SubCategoryCreate } from './SubCategoryAdmin';
import { businessApi } from '../lib/businessApi';
import { checkVehicleLimit, getActiveSubscription } from '../lib/subscriptionPlan';
import {
  LayoutGrid,
  ListTree,
  Package,
  Star,
  ShoppingCart,
  Plus,
  Search,
  Pencil,
  Trash2,
  Eye,
  X,
} from 'lucide-react';

const TABS = [
  { key: 'category', label: 'Category', icon: LayoutGrid, path: '/NewVehicles/category/' },
  { key: 'subcategory', label: 'Sub-Category', icon: ListTree, path: '/NewVehicles/category/sub-category' },
  { key: 'products', label: 'Products', icon: Package, path: '/NewVehicles/category/sub-category/products' },
  { key: 'reviews', label: 'Reviews', icon: Star, path: '/NewVehicles/reviews' },
  { key: 'orders', label: 'Orders', icon: ShoppingCart, path: '/NewVehicles/orders' },
];

const INITIAL_CATEGORIES = [
  {
    id: 1,
    brandImage: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/TVS_Motor_Company_Logo.svg/320px-TVS_Motor_Company_Logo.svg.png',
    vehicleType: 'Buses',
    brandName: 'TATA',
    available: true,
    updatedOn: '12/9/2026',
  },
  {
    id: 2,
    brandImage: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=160&q=80',
    vehicleType: 'Trucks / Lorries',
    brandName: 'TATA',
    available: true,
    updatedOn: '12/8/2026',
  },
  {
    id: 3,
    brandImage: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=160&q=80',
    vehicleType: 'Cars & Suvs',
    brandName: 'BMW',
    available: true,
    updatedOn: '12/9/2026',
  },
];

const INITIAL_SUBCATEGORIES = [
  {
    id: 1,
    vehicleModel: 'Honda Sp 125',
    vehicleType: '—',
    brandName: '—',
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=160&q=80',
    icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Honda_Logo.svg/160px-Honda_Logo.svg.png',
    available: true,
  },
  {
    id: 2,
    vehicleModel: 'Starbus Prime 51+A+D 916/52',
    vehicleType: 'buses',
    brandName: 'TATA',
    image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=160&q=80',
    icon: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=160&q=80',
    available: true,
  },
  {
    id: 3,
    vehicleModel: 'Tata Signa 4023.S',
    vehicleType: 'trucks / lorries',
    brandName: 'TATA',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/TVS_Motor_Company_Logo.svg/320px-TVS_Motor_Company_Logo.svg.png',
    icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/TVS_Motor_Company_Logo.svg/320px-TVS_Motor_Company_Logo.svg.png',
    available: true,
  },
];

const INITIAL_PRODUCTS = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=160&q=80',
    type: 'buses',
    vehicleBrand: 'TATA',
    vehicleModel: 'starbus prime 51+a+d 916/52',
    productName: 'TATA starbus prime 51+a+d 916/52',
    variants: '0 colors',
    price: '—',
    status: true,
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=160&q=80',
    type: 'bikes & scooters',
    vehicleBrand: 'TVS',
    vehicleModel: 'ntorq 150',
    productName: 'TVS ntorq 150',
    variants: '1 color',
    price: '—',
    status: true,
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=160&q=80',
    type: 'cars & suvs',
    vehicleBrand: 'BMW',
    vehicleModel: '8 series',
    productName: 'BMW 8 series',
    variants: '1 color',
    price: '—',
    status: true,
  },
];

const API_BASE = '/AdminSart/api';

const apiFetch = async (path, options = {}) => {
  if (options.method === 'DELETE') {
    if (path.startsWith('category/delete/')) {
      return businessApi.delete(`/vehicles-catalog/categories/${path.replace('category/delete/', '')}`);
    }
    if (path.startsWith('subcategory/delete/')) {
      return businessApi.delete(`/vehicles-catalog/subcategories/${path.replace('subcategory/delete/', '')}`);
    }
    if (path.startsWith('product/delete/')) {
      return businessApi.delete(`/vehicles-catalog/products/${path.replace('product/delete/', '')}`);
    }
  }
  const token =
    typeof window !== 'undefined'
      ? localStorage.getItem('superadmin_token') || localStorage.getItem('token')
      : null;
  const res = await fetch(`${API_BASE}/${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.message || data?.error || 'Request failed');
  return data;
};

export default function NewVehicles({ initialSubTab = 'category' }) {
  const normalizedTab =
    initialSubTab === 'createcategory'
      ? 'category'
      : initialSubTab === 'createsubcategory'
        ? 'subcategory'
        : initialSubTab === 'createproduct' || initialSubTab === 'editproduct'
          ? 'products'
          : initialSubTab;
  const [activeTab, setActiveTab] = useState(normalizedTab);
  const [createPage, setCreatePage] = useState(
    initialSubTab === 'createcategory' ||
      initialSubTab === 'createsubcategory' ||
      initialSubTab === 'createproduct' ||
      initialSubTab === 'editproduct'
      ? initialSubTab
      : null
  );

  React.useEffect(() => {
    setActiveTab(normalizedTab);
    if (
      initialSubTab === 'createcategory' ||
      initialSubTab === 'createsubcategory' ||
      initialSubTab === 'createproduct' ||
      initialSubTab === 'editproduct'
    ) {
      setCreatePage(initialSubTab);
    } else {
      setCreatePage(null);
    }
  }, [initialSubTab, normalizedTab]);

  React.useEffect(() => {
    const loadAll = async () => {
      try {
        const [catRes, subRes, prodRes] = await Promise.all([
          businessApi.get('/vehicles-catalog/categories').then((r) => r.data).catch(() => null),
          businessApi.get('/vehicles-catalog/subcategories').then((r) => r.data).catch(() => null),
          businessApi.get('/vehicles-catalog/products').then((r) => r.data).catch(() => null),
        ]);
        const catList = catRes?.categories || catRes?.data || (Array.isArray(catRes) ? catRes : null);
        if (Array.isArray(catList) && catList.length > 0) {
          setCategories(
            catList.map((c) => ({
              id: c._id || c.id,
              brandImage: c.image || c.brandImage || '',
              vehicleType: c.vehicleType || c.categoryName || c.name || '—',
              brandName: c.brandName || c.name || '—',
              available: c.available ?? c.isActive ?? true,
              updatedOn: c.updatedAt ? new Date(c.updatedAt).toLocaleDateString('en-US') : '—',
            }))
          );
        }
        const subList = subRes?.SubCategories || subRes?.subcategories || subRes?.subCategories || subRes?.data || (Array.isArray(subRes) ? subRes : null);
        if (Array.isArray(subList) && subList.length > 0) {
          setSubCategories(
            subList.map((s) => {
              const cat = (Array.isArray(catList) ? catList : []).find(
                (c) => String(c._id || c.id) === String(s.categoryId)
              );
              return {
                id: s._id || s.id,
                vehicleModel: s.subCategoryName || s.vehicleModel || s.name || '—',
                vehicleType: s.vehicleType || cat?.name || cat?.vehicleType || '—',
                brandName: s.brandName || cat?.brandName || '—',
                image: s.image || '',
                icon: s.icon || s.image || '',
                available: s.available ?? s.isActive ?? true,
              };
            })
          );
        }
        const prodList = prodRes?.products || prodRes?.data || (Array.isArray(prodRes) ? prodRes : null);
        if (Array.isArray(prodList) && prodList.length > 0) {
          const toImgStr = (val) => (typeof val === 'string' ? val : val?.url || '');
          setProducts(
            prodList.map((p) => {
              const cid = typeof p.categoryId === 'object' ? p.categoryId?._id : p.categoryId;
              const sid = typeof (p.subcategoryId || p.subCategoryId) === 'object' ? (p.subcategoryId || p.subCategoryId)?._id : (p.subcategoryId || p.subCategoryId);
              const cat = (Array.isArray(catList) ? catList : []).find((c) => String(c._id || c.id) === String(cid));
              const sub = (Array.isArray(subList) ? subList : []).find((s) => String(s._id || s.id) === String(sid));
              const resolvedImg =
                toImgStr(p.image) ||
                toImgStr(p.heroImage) ||
                toImgStr(p.featuredImage) ||
                toImgStr(p.images?.[0]) ||
                toImgStr(p.galleryImages?.[0]) ||
                toImgStr(p.exteriorImages?.[0]) ||
                toImgStr(p.sideProfileImages?.[0]) ||
                toImgStr(p.interiorImages?.[0]) ||
                toImgStr(p.categorizedImages?.outsideExterior?.[0]) ||
                toImgStr(p.categorizedImages?.sideProfile?.[0]) ||
                toImgStr(p.categorizedImages?.insideInterior?.[0]) ||
                toImgStr(p.categorizedImages?.heroTransparent) ||
                toImgStr(p.specs?.image) ||
                toImgStr(p.specs?.heroImage) ||
                toImgStr(p.specs?.exteriorImages?.[0]) ||
                toImgStr(p.specs?.sideProfileImages?.[0]) ||
                toImgStr(p.specs?.interiorImages?.[0]) ||
                toImgStr(p.specs?.categorizedImages?.outsideExterior?.[0]) ||
                '';
              const resolvedPrice =
                p.price && Number(p.price) > 0
                  ? `₹${p.price}`
                  : p.priceMin || p.minPrice || p.pricing?.exShowroomMin || (p.pricing?.exShowroomMinLakh ? `₹${p.pricing.exShowroomMinLakh} Lakh` : '') || '—';
              return {
                id: p._id || p.id,
                image: resolvedImg,
                type: p.type || p.vehicleType || cat?.vehicleType || cat?.name || '—',
                vehicleBrand: p.vehicleBrand || p.brandName || p.brand || cat?.brandName || cat?.name || '—',
                vehicleModel: p.vehicleModel || p.brandModel || p.model || sub?.subCategoryName || sub?.vehicleModel || sub?.name || '—',
                productName: p.productName || p.name || '—',
                variants: Array.isArray(p.variants) ? `${p.variants.length} colors` : p.variants || '0 colors',
                price: resolvedPrice,
                status: p.status ?? p.available ?? p.isActive ?? true,
                raw: p,
              };
            })
          );
        }
      } catch {
        // fallback to initial state if backend is unreachable
      }
    };
    loadAll();
  }, [createPage]);

  const handleTabClick = (t) => {
    setCreatePage(null);
    setActiveTab(t.key);
    if (typeof window !== 'undefined' && window.location.pathname !== t.path) {
      window.history.pushState({}, '', t.path);
    }
  };
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [subForm, setSubForm] = useState({ vehicleModel: '', vehicleType: '', brandName: '', image: '', icon: '', available: true });
  const [editProdItem, setEditProdItem] = useState(null);
  const [activeSub, setActiveSub] = useState(() => getActiveSubscription());
  const [limitError, setLimitError] = useState('');

  React.useEffect(() => {
    const syncSub = () => {
      setActiveSub(getActiveSubscription());
      setLimitError('');
    };
    window.addEventListener('sart_subscription_updated', syncSub);
    return () => window.removeEventListener('sart_subscription_updated', syncSub);
  }, []);
  const [prodForm, setProdForm] = useState({ productName: '', type: '', vehicleBrand: '', vehicleModel: '', image: '', price: '', status: true });
  const [form, setForm] = useState({
    brandImage: '',
    vehicleType: '',
    brandName: '',
    available: true,
  });

  const filtered = categories
    .filter((item) => {
      const q = search.trim().toLowerCase();
      if (!q) return true;
      return (
        item.vehicleType.toLowerCase().includes(q) ||
        item.brandName.toLowerCase().includes(q)
      );
    })
    .slice(0, pageSize);

  const filteredSub = subCategories
    .filter((item) => {
      const q = search.trim().toLowerCase();
      if (!q) return true;
      return (
        item.vehicleModel.toLowerCase().includes(q) ||
        item.vehicleType.toLowerCase().includes(q) ||
        item.brandName.toLowerCase().includes(q)
      );
    })
    .slice(0, pageSize);

  const filteredProducts = products
    .filter((item) => {
      const q = search.trim().toLowerCase();
      if (!q) return true;
      return (
        item.type.toLowerCase().includes(q) ||
        item.vehicleBrand.toLowerCase().includes(q) ||
        item.vehicleModel.toLowerCase().includes(q) ||
        item.productName.toLowerCase().includes(q)
      );
    })
    .slice(0, pageSize);

  const handleDeleteProduct = async (id) => {
    try { await apiFetch(`product/delete/${id}`, { method: 'DELETE' }); } catch { }
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleDeleteSub = async (id) => {
    try { await apiFetch(`subcategory/delete/${id}`, { method: 'DELETE' }); } catch { }
    setSubCategories((prev) => prev.filter((c) => c.id !== id));
  };

  const openCreate = () => {
    setEditingId(null);
    setForm({ brandImage: '', vehicleType: '', brandName: '', available: true });
    setCreatePage('createcategory');
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', '/NewVehicles/Createcategory');
    }
  };

  const openCreateSub = () => {
    setSubForm({ vehicleModel: '', vehicleType: '', brandName: '', image: '', icon: '', available: true });
    setCreatePage('createsubcategory');
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', '/NewVehicles/category/Createsub-category');
    }
  };

  const goToSubscription = () => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', '/Manageyouraccount/Subscription');
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  const openCreateProduct = () => {
    const limitStatus = checkVehicleLimit(products.length);
    if (!limitStatus.allowed) {
      setLimitError(limitStatus.message);
      return;
    }
    setLimitError('');
    setProdForm({ productName: '', type: '', vehicleBrand: '', vehicleModel: '', image: '', price: '', status: true });
    setCreatePage('createproduct');
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', '/NewVehicles/category/sub-category/Createproduct');
    }
  };

  const openEditProduct = (item) => {
    setEditProdItem(item?.raw || item || null);
    setCreatePage('editproduct');
    if (typeof window !== 'undefined') {
      const idPart = item?.id ? `?id=${encodeURIComponent(item.id)}` : '';
      window.history.pushState({}, '', `/NewVehicles/category/sub-category/products/edit${idPart}`);
    }
  };

  const closeCreatePage = (targetTab, targetPath) => {
    setCreatePage(null);
    setActiveTab(targetTab);
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', targetPath);
    }
  };

  const openEdit = (item) => {
    setEditingId(item.id);
    setForm({
      brandImage: item.brandImage,
      vehicleType: item.vehicleType,
      brandName: item.brandName,
      available: item.available,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.vehicleType.trim() || !form.brandName.trim()) return;
    const today = new Date().toLocaleDateString('en-US');
    const payload = {
      vehicleType: form.vehicleType.trim(),
      brandName: form.brandName.trim(),
      image: form.brandImage.trim(),
      available: form.available,
    };
    if (editingId) {
      try { await apiFetch(`category/update/${editingId}`, { method: 'PUT', body: JSON.stringify(payload) }); } catch { }
      setCategories((prev) =>
        prev.map((c) =>
          c.id === editingId ? { ...c, ...form, updatedOn: today } : c
        )
      );
    } else {
      let createdId = Date.now();
      try {
        const res = await apiFetch('category/create', { method: 'POST', body: JSON.stringify(payload) });
        createdId = res?.category?._id || res?.data?._id || createdId;
      } catch { }
      setCategories((prev) => [
        ...prev,
        {
          id: createdId,
          brandImage:
            form.brandImage.trim() ||
            'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=160&q=80',
          vehicleType: form.vehicleType.trim(),
          brandName: form.brandName.trim(),
          available: form.available,
          updatedOn: today,
        },
      ]);
    }
    setModalOpen(false);
  };

  const handleDelete = async (id) => {
    try { await apiFetch(`category/delete/${id}`, { method: 'DELETE' }); } catch { }
    setCategories((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Top Tab Bar */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 flex overflow-x-auto mb-6">
        {TABS.map((t) => {
          const Icon = t.icon;
          const isActive = activeTab === t.key;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => handleTabClick(t)}
              className={`flex-1 min-w-[130px] flex items-center justify-center gap-2 py-3.5 px-4 text-sm font-medium border-r last:border-r-0 border-gray-200 transition-colors cursor-pointer ${isActive
                ? 'bg-gray-100 text-gray-900 font-semibold'
                : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
            >
              <span
                className="w-6 h-6 rounded flex items-center justify-center text-white"
                style={{ backgroundColor: '#1e3a8a' }}
              >
                <Icon className="w-3.5 h-3.5" />
              </span>
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {createPage === 'createcategory' && <CategoryCreate />}
      {false && createPage === 'createcategory' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 max-w-7xl">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-bold" style={{ color: '#640101' }}>Create Category</h1>
            <button
              type="button"
              onClick={() => closeCreatePage('category', '/NewVehicles/category/')}
              className="px-3 py-1.5 rounded-lg border border-gray-300 text-sm text-gray-700 cursor-pointer"
            >
              Back
            </button>
          </div>
          <form
            onSubmit={async (e) => {
              await handleSave(e);
              closeCreatePage('category', '/NewVehicles/category/');
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Vehicle Type</label>
              <input
                type="text"
                required
                value={form.vehicleType}
                onChange={(e) => setForm({ ...form, vehicleType: e.target.value })}
                placeholder="e.g. Buses, Cars & Suvs"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Brand Name</label>
              <input
                type="text"
                required
                value={form.brandName}
                onChange={(e) => setForm({ ...form, brandName: e.target.value })}
                placeholder="e.g. TATA, BMW"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Brand Image URL</label>
              <input
                type="text"
                value={form.brandImage}
                onChange={(e) => setForm({ ...form, brandImage: e.target.value })}
                placeholder="https://..."
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={form.available}
                onChange={(e) => setForm({ ...form, available: e.target.checked })}
              />
              <span>Active</span>
            </label>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg text-sm text-white font-medium cursor-pointer"
              style={{ backgroundColor: '#640101' }}
            >
              Create Category
            </button>
          </form>
        </div>
      )}

      {createPage === 'createsubcategory' && <SubCategoryCreate />}
      {false && createPage === 'createsubcategory' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 max-w-7xl">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-bold" style={{ color: '#640101' }}>Create SubCategory</h1>
            <button
              type="button"
              onClick={() => closeCreatePage('subcategory', '/NewVehicles/category/sub-category')}
              className="px-3 py-1.5 rounded-lg border border-gray-300 text-sm text-gray-700 cursor-pointer"
            >
              Back
            </button>
          </div>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!subForm.vehicleModel.trim()) return;
              try {
                await apiFetch('subcategory/create', {
                  method: 'POST',
                  body: JSON.stringify(subForm),
                });
              } catch { }
              setSubCategories((prev) => [
                ...prev,
                {
                  id: Date.now(),
                  vehicleModel: subForm.vehicleModel.trim(),
                  vehicleType: subForm.vehicleType.trim() || '—',
                  brandName: subForm.brandName.trim() || '—',
                  image: subForm.image.trim() || 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=160&q=80',
                  icon: subForm.icon.trim() || subForm.image.trim() || 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=160&q=80',
                  available: subForm.available,
                },
              ]);
              closeCreatePage('subcategory', '/NewVehicles/category/sub-category');
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Vehicle Model</label>
              <input
                type="text"
                required
                value={subForm.vehicleModel}
                onChange={(e) => setSubForm({ ...subForm, vehicleModel: e.target.value })}
                placeholder="e.g. Honda Sp 125"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Vehicle Type</label>
                <input
                  type="text"
                  value={subForm.vehicleType}
                  onChange={(e) => setSubForm({ ...subForm, vehicleType: e.target.value })}
                  placeholder="e.g. buses"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Brand Name</label>
                <input
                  type="text"
                  value={subForm.brandName}
                  onChange={(e) => setSubForm({ ...subForm, brandName: e.target.value })}
                  placeholder="e.g. TATA"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Image URL</label>
              <input
                type="text"
                value={subForm.image}
                onChange={(e) => setSubForm({ ...subForm, image: e.target.value })}
                placeholder="https://..."
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg text-sm text-white font-medium cursor-pointer"
              style={{ backgroundColor: '#640101' }}
            >
              Create SubCategory
            </button>
          </form>
        </div>
      )}

      {createPage === 'createproduct' && (() => {
        const limitStatus = checkVehicleLimit(products.length);
        if (!limitStatus.allowed) {
          return (
            <div className="bg-white rounded-xl shadow-sm border border-amber-300 p-6 max-w-2xl space-y-4">
              <h2 className="text-lg font-bold text-[#640101]">Subscription Vehicle Limit Reached</h2>
              <p className="text-sm text-gray-700">{limitStatus.message}</p>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={goToSubscription}
                  className="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 cursor-pointer"
                >
                  Upgrade Subscription Plan
                </button>
                <button
                  type="button"
                  onClick={() => closeCreatePage('products', '/NewVehicles/category/sub-category/products')}
                  className="px-4 py-2 rounded-lg text-sm font-medium border border-gray-300 text-gray-700 cursor-pointer"
                >
                  Back to Products
                </button>
              </div>
            </div>
          );
        }
        return (
          <ProductCreateMaroon
            onDone={() => closeCreatePage('products', '/NewVehicles/category/sub-category/products')}
          />
        );
      })()}
      {createPage === 'editproduct' && (
        <ProductCreateMaroon
          initialData={editProdItem}
          onDone={() => closeCreatePage('products', '/NewVehicles/category/sub-category/products')}
        />
      )}
      {false && createPage === 'createproduct' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 max-w-7xl">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-bold" style={{ color: '#640101' }}>Create Product</h1>
            <button
              type="button"
              onClick={() => closeCreatePage('products', '/NewVehicles/category/sub-category/products')}
              className="px-3 py-1.5 rounded-lg border border-gray-300 text-sm text-gray-700 cursor-pointer"
            >
              Back
            </button>
          </div>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!prodForm.productName.trim()) return;
              try {
                await apiFetch('product/create', {
                  method: 'POST',
                  body: JSON.stringify(prodForm),
                });
              } catch { }
              setProducts((prev) => [
                ...prev,
                {
                  id: Date.now(),
                  image: prodForm.image.trim() || 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=160&q=80',
                  type: prodForm.type.trim() || '—',
                  vehicleBrand: prodForm.vehicleBrand.trim() || '—',
                  vehicleModel: prodForm.vehicleModel.trim() || '—',
                  productName: prodForm.productName.trim(),
                  variants: '1 color',
                  price: prodForm.price ? `₹${prodForm.price}` : '—',
                  status: prodForm.status,
                },
              ]);
              closeCreatePage('products', '/NewVehicles/category/sub-category/products');
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Product Name</label>
              <input
                type="text"
                required
                value={prodForm.productName}
                onChange={(e) => setProdForm({ ...prodForm, productName: e.target.value })}
                placeholder="e.g. BMW 8 series"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Type</label>
                <input
                  type="text"
                  value={prodForm.type}
                  onChange={(e) => setProdForm({ ...prodForm, type: e.target.value })}
                  placeholder="cars & suvs"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Vehicle Brand</label>
                <input
                  type="text"
                  value={prodForm.vehicleBrand}
                  onChange={(e) => setProdForm({ ...prodForm, vehicleBrand: e.target.value })}
                  placeholder="BMW"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Vehicle Model</label>
                <input
                  type="text"
                  value={prodForm.vehicleModel}
                  onChange={(e) => setProdForm({ ...prodForm, vehicleModel: e.target.value })}
                  placeholder="8 series"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                />
              </div>
            </div>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg text-sm text-white font-medium cursor-pointer"
              style={{ backgroundColor: '#640101' }}
            >
              Create Product
            </button>
          </form>
        </div>
      )}

      {!createPage && (
        <>
          {/* Header Row */}
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-bold" style={{ color: '#640101' }}>
              {activeTab === 'category'
                ? 'Category List'
                : activeTab === 'products'
                  ? 'Product List'
                  : `${TABS.find((t) => t.key === activeTab)?.label} List`}
            </h1>
            {activeTab === 'category' && (
              <button
                type="button"
                onClick={openCreate}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-white text-sm font-medium shadow-sm cursor-pointer"
                style={{ backgroundColor: '#640101' }}
              >
                <Plus className="w-4 h-4" />
                <span>Create Category</span>
              </button>
            )}
            {activeTab === 'products' && (
              <button
                type="button"
                onClick={openCreateProduct}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-white text-sm font-medium shadow-sm cursor-pointer"
                style={{ backgroundColor: '#640101' }}
              >
                <Plus className="w-4 h-4" />
                <span>Create Product</span>
              </button>
            )}
            {activeTab === 'subcategory' && (
              <button
                type="button"
                onClick={openCreateSub}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-white text-sm font-medium shadow-sm cursor-pointer"
                style={{ backgroundColor: '#640101' }}
              >
                <Plus className="w-4 h-4" />
                <span>Create SubCategory</span>
              </button>
            )}
          </div>

          {/* Main Card */}
          {activeTab === 'products' && (
            <div className="mb-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-indigo-50 border border-indigo-200">
                <div className="text-xs sm:text-sm text-indigo-950 font-medium">
                  {activeSub ? (
                    <>
                      <span className="font-bold">{activeSub.name}</span> ({activeSub.price}) • Vehicles Added:{' '}
                      <span className="font-bold">
                        {products.length} / {activeSub.vehicleLimit === null ? 'Unlimited' : activeSub.vehicleLimit}
                      </span>
                    </>
                  ) : (
                    <span className="text-amber-800 font-semibold">
                      No active Primary Business subscription. Subscribe to add vehicles (₹1,499: 15 vehicles • ₹2,999: 50 vehicles • ₹5,999: Unlimited).
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={goToSubscription}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
                >
                  {activeSub ? 'Upgrade Subscription' : 'Choose Subscription Plan'}
                </button>
              </div>
              {limitError && (
                <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-red-50 border border-red-300 text-red-900 text-sm">
                  <span>{limitError}</span>
                  <button
                    type="button"
                    onClick={goToSubscription}
                    className="px-3 py-1.5 rounded-lg bg-[#640101] text-white text-xs font-semibold cursor-pointer"
                  >
                    Upgrade Now
                  </button>
                </div>
              )}
            </div>
          )}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            {/* Search & Page Size */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-4">
              <div className="relative flex items-center">
                <Search className="w-4 h-4 text-gray-400 mr-2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search vehicle type or brand..."
                  className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#640101]"
                />
              </div>
              <select
                value={pageSize}
                onChange={(e) => setPageSize(Number(e.target.value))}
                className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm bg-white flex-1 sm:flex-none"
              >
                <option value={10}>10 / page</option>
                <option value={25}>25 / page</option>
                <option value={50}>50 / page</option>
              </select>
            </div>

            {activeTab === 'category' ? (
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr style={{ backgroundColor: '#640101' }} className="text-white">
                      <th className="py-3 px-4 font-semibold">#</th>
                      <th className="py-3 px-4 font-semibold">Brand Image</th>
                      <th className="py-3 px-4 font-semibold">Vehicle Type</th>
                      <th className="py-3 px-4 font-semibold">Brand Name</th>
                      <th className="py-3 px-4 font-semibold">Available</th>
                      <th className="py-3 px-4 font-semibold">Updated On</th>
                      <th className="py-3 px-4 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filtered.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-8 text-center text-gray-500">
                          No records found.
                        </td>
                      </tr>
                    ) : activeTab === 'subcategory' ? (
                      <div className="overflow-x-auto rounded-lg border border-gray-200">
                        <table className="w-full text-sm text-left">
                          <thead>
                            <tr style={{ backgroundColor: '#640101' }} className="text-white">
                              <th className="py-3 px-4 font-semibold">#</th>
                              <th className="py-3 px-4 font-semibold">Vehicle Model</th>
                              <th className="py-3 px-4 font-semibold">Vehicle Type</th>
                              <th className="py-3 px-4 font-semibold">Brand Name</th>
                              <th className="py-3 px-4 font-semibold">Image</th>
                              <th className="py-3 px-4 font-semibold">Icon</th>
                              <th className="py-3 px-4 font-semibold">Available</th>
                              <th className="py-3 px-4 font-semibold">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-200">
                            {filteredSub.length === 0 ? (
                              <tr>
                                <td colSpan={8} className="py-8 text-center text-gray-500">
                                  No sub-category records found.
                                </td>
                              </tr>
                            ) : activeTab === 'products' ? (
                              <div className="overflow-x-auto rounded-lg border border-gray-200">
                                <table className="w-full text-sm text-left">
                                  <thead>
                                    <tr style={{ backgroundColor: '#640101' }} className="text-white">
                                      <th className="py-3 px-4 font-semibold">#</th>
                                      <th className="py-3 px-4 font-semibold">Image</th>
                                      <th className="py-3 px-4 font-semibold">Type</th>
                                      <th className="py-3 px-4 font-semibold">Vehicle Brand</th>
                                      <th className="py-3 px-4 font-semibold">Vehicle Model</th>
                                      <th className="py-3 px-4 font-semibold">Product Name</th>
                                      <th className="py-3 px-4 font-semibold">Variants</th>
                                      <th className="py-3 px-4 font-semibold">Price</th>
                                      <th className="py-3 px-4 font-semibold">Status</th>
                                      <th className="py-3 px-4 font-semibold">Actions</th>
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-gray-200">
                                    {filteredProducts.length === 0 ? (
                                      <tr>
                                        <td colSpan={10} className="py-8 text-center text-gray-500">
                                          No products records found.
                                        </td>
                                      </tr>
                                    ) : (
                                      filteredProducts.map((item, idx) => (
                                        <tr key={item.id} className="hover:bg-gray-50">
                                          <td className="py-3 px-4 text-gray-700">{idx + 1}</td>
                                          <td className="py-3 px-4">
                                            <img
                                              src={item.image}
                                              alt={item.productName}
                                              className="w-12 h-12 object-cover rounded border border-gray-200 bg-white"
                                            />
                                          </td>
                                          <td className="py-3 px-4 text-gray-700">{item.type}</td>
                                          <td className="py-3 px-4 font-medium text-gray-800">{item.vehicleBrand}</td>
                                          <td className="py-3 px-4 text-gray-700">{item.vehicleModel}</td>
                                          <td className="py-3 px-4 text-gray-800">{item.productName}</td>
                                          <td className="py-3 px-4">
                                            <span className="inline-block px-2 py-0.5 rounded-full text-xs bg-gray-100 text-gray-700">
                                              {item.variants}
                                            </span>
                                          </td>
                                          <td className="py-3 px-4 text-gray-700">{item.price}</td>
                                          <td className="py-3 px-4">
                                            <span
                                              className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${item.status
                                                ? 'bg-green-100 text-green-700'
                                                : 'bg-red-100 text-red-700'
                                                }`}
                                            >
                                              {item.status ? 'Active' : 'Inactive'}
                                            </span>
                                          </td>
                                          <td className="py-3 px-4">
                                            <div className="flex items-center gap-2">
                                              <button
                                                type="button"
                                                onClick={() => openEditProduct(item)}
                                                className="p-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
                                                title="View"
                                              >
                                                <Eye className="w-3.5 h-3.5" />
                                              </button>
                                              <button
                                                type="button"
                                                onClick={() => openEditProduct(item)}
                                                className="p-2 rounded-md text-white cursor-pointer"
                                                style={{ backgroundColor: '#d4af37' }}
                                                title="Edit"
                                              >
                                                <Pencil className="w-3.5 h-3.5" />
                                              </button>
                                              <button
                                                type="button"
                                                onClick={() => handleDeleteProduct(item.id)}
                                                className="p-2 rounded-md bg-red-600 text-white hover:bg-red-700 cursor-pointer"
                                                title="Delete"
                                              >
                                                <Trash2 className="w-3.5 h-3.5" />
                                              </button>
                                            </div>
                                          </td>
                                        </tr>
                                      ))
                                    )}
                                  </tbody>
                                </table>
                              </div>
                            ) : (
                              filteredSub.map((item, idx) => (
                                <tr key={item.id} className="hover:bg-gray-50">
                                  <td className="py-3 px-4 text-gray-700">{idx + 1}</td>
                                  <td className="py-3 px-4 text-gray-800">{item.vehicleModel}</td>
                                  <td className="py-3 px-4 text-gray-700">{item.vehicleType}</td>
                                  <td className="py-3 px-4 text-gray-700">{item.brandName}</td>
                                  <td className="py-3 px-4">
                                    <img
                                      src={item.image}
                                      alt={item.vehicleModel}
                                      className="w-12 h-12 object-cover rounded border border-gray-200 bg-white"
                                    />
                                  </td>
                                  <td className="py-3 px-4">
                                    <img
                                      src={item.icon}
                                      alt={`${item.vehicleModel} icon`}
                                      className="w-12 h-12 object-contain rounded border border-gray-200 bg-white"
                                    />
                                  </td>
                                  <td className="py-3 px-4">
                                    <span
                                      className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${item.available
                                        ? 'bg-green-100 text-green-700'
                                        : 'bg-red-100 text-red-700'
                                        }`}
                                    >
                                      {item.available ? 'Active' : 'Inactive'}
                                    </span>
                                  </td>
                                  <td className="py-3 px-4">
                                    <div className="flex items-center gap-2">
                                      <button
                                        type="button"
                                        onClick={() => {
                                          const model = window.prompt('Vehicle Model:', item.vehicleModel);
                                          if (!model) return;
                                          setSubCategories((prev) =>
                                            prev.map((s) =>
                                              s.id === item.id ? { ...s, vehicleModel: model } : s
                                            )
                                          );
                                        }}
                                        className="p-2 rounded-md text-white cursor-pointer"
                                        style={{ backgroundColor: '#d4af37' }}
                                        title="Edit"
                                      >
                                        <Pencil className="w-3.5 h-3.5" />
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => handleDeleteSub(item.id)}
                                        className="p-2 rounded-md bg-red-600 text-white hover:bg-red-700 cursor-pointer"
                                        title="Delete"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              ))
                            )}
                          </tbody>
                        </table>
                      </div>
                    ) : activeTab === 'products' ? (
                      <div className="overflow-x-auto rounded-lg border border-gray-200">
                        <table className="w-full text-sm text-left">
                          <thead>
                            <tr style={{ backgroundColor: '#640101' }} className="text-white">
                              <th className="py-3 px-4 font-semibold">#</th>
                              <th className="py-3 px-4 font-semibold">Image</th>
                              <th className="py-3 px-4 font-semibold">Type</th>
                              <th className="py-3 px-4 font-semibold">Vehicle Brand</th>
                              <th className="py-3 px-4 font-semibold">Vehicle Model</th>
                              <th className="py-3 px-4 font-semibold">Product Name</th>
                              <th className="py-3 px-4 font-semibold">Variants</th>
                              <th className="py-3 px-4 font-semibold">Price</th>
                              <th className="py-3 px-4 font-semibold">Status</th>
                              <th className="py-3 px-4 font-semibold">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-200">
                            {filteredProducts.length === 0 ? (
                              <tr>
                                <td colSpan={10} className="py-8 text-center text-gray-500">
                                  No products records found.
                                </td>
                              </tr>
                            ) : (
                              filteredProducts.map((item, idx) => (
                                <tr key={item.id} className="hover:bg-gray-50">
                                  <td className="py-3 px-4 text-gray-700">{idx + 1}</td>
                                  <td className="py-3 px-4">
                                    {item.image ? (
                                      <img
                                        src={item.image}
                                        alt={item.productName}
                                        className="w-12 h-12 object-contain rounded border border-gray-200 bg-white"
                                      />
                                    ) : (
                                      <div className="w-12 h-12 rounded border border-gray-200 bg-gray-50 flex items-center justify-center text-[10px] text-gray-400">
                                        No Img
                                      </div>
                                    )}
                                  </td>
                                  <td className="py-3 px-4 text-gray-700">{item.type}</td>
                                  <td className="py-3 px-4 font-medium text-gray-800">{item.vehicleBrand}</td>
                                  <td className="py-3 px-4 text-gray-700">{item.vehicleModel}</td>
                                  <td className="py-3 px-4 text-gray-800">{item.productName}</td>
                                  <td className="py-3 px-4">
                                    <span className="inline-block px-2 py-0.5 rounded-full text-xs bg-gray-100 text-gray-700">
                                      {item.variants}
                                    </span>
                                  </td>
                                  <td className="py-3 px-4 text-gray-700">{item.price}</td>
                                  <td className="py-3 px-4">
                                    <span
                                      className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${item.status
                                        ? 'bg-green-100 text-green-700'
                                        : 'bg-red-100 text-red-700'
                                        }`}
                                    >
                                      {item.status ? 'Active' : 'Inactive'}
                                    </span>
                                  </td>
                                  <td className="py-3 px-4">
                                    <div className="flex items-center gap-2">
                                      <button
                                        type="button"
                                        onClick={() => openEditProduct(item)}
                                        className="p-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
                                        title="View"
                                      >
                                        <Eye className="w-3.5 h-3.5" />
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => openEditProduct(item)}
                                        className="p-2 rounded-md text-white cursor-pointer"
                                        style={{ backgroundColor: '#d4af37' }}
                                        title="Edit"
                                      >
                                        <Pencil className="w-3.5 h-3.5" />
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => handleDeleteProduct(item.id)}
                                        className="p-2 rounded-md bg-red-600 text-white hover:bg-red-700 cursor-pointer"
                                        title="Delete"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              ))
                            )}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      filtered.map((item, idx) => (
                        <tr key={item.id} className="hover:bg-gray-50">
                          <td className="py-3 px-4 text-gray-700">{idx + 1}</td>
                          <td className="py-3 px-4">
                            {item.brandImage ? (
                              <img
                                src={item.brandImage}
                                alt={item.brandName}
                                className="w-14 h-12 object-cover rounded-lg border border-gray-200 bg-white"
                              />
                            ) : null}
                          </td>
                          <td className="py-3 px-4 text-gray-800">{item.vehicleType}</td>
                          <td className="py-3 px-4 text-gray-800">{item.brandName}</td>
                          <td className="py-3 px-4">
                            <span
                              className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${item.available
                                ? 'bg-green-100 text-green-700'
                                : 'bg-red-100 text-red-700'
                                }`}
                            >
                              {item.available ? 'Active' : 'Inactive'}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-gray-700">{item.updatedOn}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => openEdit(item)}
                                className="p-2 rounded-md text-white cursor-pointer"
                                style={{ backgroundColor: '#d4af37' }}
                                title="Edit"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDelete(item.id)}
                                className="p-2 rounded-md bg-red-600 text-white hover:bg-red-700 cursor-pointer"
                                title="Delete"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            ) : activeTab === 'subcategory' ? (
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr style={{ backgroundColor: '#640101' }} className="text-white">
                      <th className="py-3 px-4 font-semibold">#</th>
                      <th className="py-3 px-4 font-semibold">Vehicle Model</th>
                      <th className="py-3 px-4 font-semibold">Vehicle Type</th>
                      <th className="py-3 px-4 font-semibold">Brand Name</th>
                      <th className="py-3 px-4 font-semibold">Image</th>
                      <th className="py-3 px-4 font-semibold">Icon</th>
                      <th className="py-3 px-4 font-semibold">Available</th>
                      <th className="py-3 px-4 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredSub.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="py-8 text-center text-gray-500">
                          No sub-category records found.
                        </td>
                      </tr>
                    ) : activeTab === 'products' ? (
                      <div className="overflow-x-auto rounded-lg border border-gray-200">
                        <table className="w-full text-sm text-left">
                          <thead>
                            <tr style={{ backgroundColor: '#640101' }} className="text-white">
                              <th className="py-3 px-4 font-semibold">#</th>
                              <th className="py-3 px-4 font-semibold">Image</th>
                              <th className="py-3 px-4 font-semibold">Type</th>
                              <th className="py-3 px-4 font-semibold">Vehicle Brand</th>
                              <th className="py-3 px-4 font-semibold">Vehicle Model</th>
                              <th className="py-3 px-4 font-semibold">Product Name</th>
                              <th className="py-3 px-4 font-semibold">Variants</th>
                              <th className="py-3 px-4 font-semibold">Price</th>
                              <th className="py-3 px-4 font-semibold">Status</th>
                              <th className="py-3 px-4 font-semibold">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-200">
                            {filteredProducts.length === 0 ? (
                              <tr>
                                <td colSpan={10} className="py-8 text-center text-gray-500">
                                  No products records found.
                                </td>
                              </tr>
                            ) : (
                              filteredProducts.map((item, idx) => (
                                <tr key={item.id} className="hover:bg-gray-50">
                                  <td className="py-3 px-4 text-gray-700">{idx + 1}</td>
                                  <td className="py-3 px-4">
                                    {item.image ? (
                                      <img
                                        src={item.image}
                                        alt={item.productName}
                                        className="w-12 h-12 object-contain rounded border border-gray-200 bg-white"
                                      />
                                    ) : (
                                      <div className="w-12 h-12 rounded border border-gray-200 bg-gray-50 flex items-center justify-center text-[10px] text-gray-400">
                                        No Img
                                      </div>
                                    )}
                                  </td>
                                  <td className="py-3 px-4 text-gray-700">{item.type}</td>
                                  <td className="py-3 px-4 font-medium text-gray-800">{item.vehicleBrand}</td>
                                  <td className="py-3 px-4 text-gray-700">{item.vehicleModel}</td>
                                  <td className="py-3 px-4 text-gray-800">{item.productName}</td>
                                  <td className="py-3 px-4">
                                    <span className="inline-block px-2 py-0.5 rounded-full text-xs bg-gray-100 text-gray-700">
                                      {item.variants}
                                    </span>
                                  </td>
                                  <td className="py-3 px-4 text-gray-700">{item.price}</td>
                                  <td className="py-3 px-4">
                                    <span
                                      className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${item.status
                                        ? 'bg-green-100 text-green-700'
                                        : 'bg-red-100 text-red-700'
                                        }`}
                                    >
                                      {item.status ? 'Active' : 'Inactive'}
                                    </span>
                                  </td>
                                  <td className="py-3 px-4">
                                    <div className="flex items-center gap-2">
                                      <button
                                        type="button"
                                        onClick={() => openEditProduct(item)}
                                        className="p-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
                                        title="View"
                                      >
                                        <Eye className="w-3.5 h-3.5" />
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => openEditProduct(item)}
                                        className="p-2 rounded-md text-white cursor-pointer"
                                        style={{ backgroundColor: '#d4af37' }}
                                        title="Edit"
                                      >
                                        <Pencil className="w-3.5 h-3.5" />
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => handleDeleteProduct(item.id)}
                                        className="p-2 rounded-md bg-red-600 text-white hover:bg-red-700 cursor-pointer"
                                        title="Delete"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              ))
                            )}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      filteredSub.map((item, idx) => (
                        <tr key={item.id} className="hover:bg-gray-50">
                          <td className="py-3 px-4 text-gray-700">{idx + 1}</td>
                          <td className="py-3 px-4 text-gray-800">{item.vehicleModel}</td>
                          <td className="py-3 px-4 text-gray-700">{item.vehicleType}</td>
                          <td className="py-3 px-4 text-gray-700">{item.brandName}</td>
                          <td className="py-3 px-4">
                            {item.image ? (
                              <img
                                src={item.image}
                                alt={item.vehicleModel}
                                className="w-12 h-12 object-cover rounded border border-gray-200 bg-white"
                              />
                            ) : null}
                          </td>
                          <td className="py-3 px-4">
                            {item.icon ? (
                              <img
                                src={item.icon}
                                alt={`${item.vehicleModel} icon`}
                                className="w-12 h-12 object-contain rounded border border-gray-200 bg-white"
                              />
                            ) : null}
                          </td>
                          <td className="py-3 px-4">
                            <span
                              className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${item.available
                                ? 'bg-green-100 text-green-700'
                                : 'bg-red-100 text-red-700'
                                }`}
                            >
                              {item.available ? 'Active' : 'Inactive'}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  const model = window.prompt('Vehicle Model:', item.vehicleModel);
                                  if (!model) return;
                                  setSubCategories((prev) =>
                                    prev.map((s) =>
                                      s.id === item.id ? { ...s, vehicleModel: model } : s
                                    )
                                  );
                                }}
                                className="p-2 rounded-md text-white cursor-pointer"
                                style={{ backgroundColor: '#d4af37' }}
                                title="Edit"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteSub(item.id)}
                                className="p-2 rounded-md bg-red-600 text-white hover:bg-red-700 cursor-pointer"
                                title="Delete"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            ) : activeTab === 'products' ? (
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr style={{ backgroundColor: '#640101' }} className="text-white">
                      <th className="py-3 px-4 font-semibold">#</th>
                      <th className="py-3 px-4 font-semibold">Image</th>
                      <th className="py-3 px-4 font-semibold">Type</th>
                      <th className="py-3 px-4 font-semibold">Vehicle Brand</th>
                      <th className="py-3 px-4 font-semibold">Vehicle Model</th>
                      <th className="py-3 px-4 font-semibold">Product Name</th>
                      <th className="py-3 px-4 font-semibold">Variants</th>
                      <th className="py-3 px-4 font-semibold">Price</th>
                      <th className="py-3 px-4 font-semibold">Status</th>
                      <th className="py-3 px-4 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredProducts.length === 0 ? (
                      <tr>
                        <td colSpan={10} className="py-8 text-center text-gray-500">
                          No products records found.
                        </td>
                      </tr>
                    ) : (
                      filteredProducts.map((item, idx) => (
                        <tr key={item.id} className="hover:bg-gray-50">
                          <td className="py-3 px-4 text-gray-700">{idx + 1}</td>
                          <td className="py-3 px-4">
                            {item.image ? (
                              <img
                                src={item.image}
                                alt={item.productName}
                                className="w-12 h-12 object-contain rounded border border-gray-200 bg-white"
                              />
                            ) : (
                              <div className="w-12 h-12 rounded border border-gray-200 bg-gray-50 flex items-center justify-center text-[10px] text-gray-400">
                                No Img
                              </div>
                            )}
                          </td>
                          <td className="py-3 px-4 text-gray-700">{item.type}</td>
                          <td className="py-3 px-4 font-medium text-gray-800">{item.vehicleBrand}</td>
                          <td className="py-3 px-4 text-gray-700">{item.vehicleModel}</td>
                          <td className="py-3 px-4 text-gray-800">{item.productName}</td>
                          <td className="py-3 px-4">
                            <span className="inline-block px-2 py-0.5 rounded-full text-xs bg-gray-100 text-gray-700">
                              {item.variants}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-gray-700">{item.price}</td>
                          <td className="py-3 px-4">
                            <span
                              className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${item.status
                                ? 'bg-green-100 text-green-700'
                                : 'bg-red-100 text-red-700'
                                }`}
                            >
                              {item.status ? 'Active' : 'Inactive'}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => openEditProduct(item)}
                                className="p-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
                                title="View"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => openEditProduct(item)}
                                className="p-2 rounded-md text-white cursor-pointer"
                                style={{ backgroundColor: '#d4af37' }}
                                title="Edit"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteProduct(item.id)}
                                className="p-2 rounded-md bg-red-600 text-white hover:bg-red-700 cursor-pointer"
                                title="Delete"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="py-12 text-center text-gray-500 text-sm">
                No {TABS.find((t) => t.key === activeTab)?.label.toLowerCase()} records found.
              </div>
            )}
          </div>

          {/* Create / Edit Modal */}
        </>
      )}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-800">
                {editingId ? 'Edit Category' : 'Create Category'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Vehicle Type
                </label>
                <input
                  type="text"
                  required
                  value={form.vehicleType}
                  onChange={(e) => setForm({ ...form, vehicleType: e.target.value })}
                  placeholder="e.g. Buses, Cars & Suvs"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Brand Name
                </label>
                <input
                  type="text"
                  required
                  value={form.brandName}
                  onChange={(e) => setForm({ ...form, brandName: e.target.value })}
                  placeholder="e.g. TATA, BMW"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Brand Image URL
                </label>
                <input
                  type="text"
                  value={form.brandImage}
                  onChange={(e) => setForm({ ...form, brandImage: e.target.value })}
                  placeholder="https://..."
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <label className="flex items-center gap-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  checked={form.available}
                  onChange={(e) => setForm({ ...form, available: e.target.checked })}
                />
                <span>Active</span>
              </label>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-gray-300 text-sm text-gray-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg text-sm text-white font-medium cursor-pointer"
                  style={{ backgroundColor: '#640101' }}
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
