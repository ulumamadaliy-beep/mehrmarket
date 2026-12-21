'use client';

import React, { useState, useMemo } from 'react';
import AppImage from '@/components/ui/AppImage';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts';

// ─── Types ───────────────────────────────────────────────────────────────────

interface Product {
  id: string;
  name_uz: string;
  name_ru: string;
  name_en: string;
  price: number;
  image: string;
  season: string;
  category: 'clothes' | 'toys' | 'shoes';
  sizes: string[];
  stock: number;
}

interface Order {
  id: string;
  customer: string;
  phone: string;
  region: string;
  city: string;
  items: string;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  notes: string;
  date: string;
  paymentMethod: 'cash' | 'card' | 'transfer';
}

interface SupportMessage {
  id: string;
  from: string;
  phone: string;
  message: string;
  reply: string;
  time: string;
  resolved: boolean;
  category: 'delivery' | 'product' | 'payment' | 'other';
}

interface User {
  id: string;
  name: string;
  phone: string;
  region: string;
  registeredAt: string;
  ordersCount: number;
  totalSpent: number;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const INITIAL_PRODUCTS: Product[] = [
  { id: '1', name_uz: "Paxta romper to'plam", name_ru: 'Хлопковый ромпер', name_en: 'Cotton Romper Set', price: 189000, image: 'https://img.rocket.new/generatedImages/rocket_gen_img_16c3507c2-1772263474047.png', season: 'Yoz', category: 'clothes', sizes: ['56','62','68','74','80'], stock: 24 },
  { id: '2', name_uz: 'Qish termal kostyum', name_ru: 'Зимний костюм', name_en: 'Winter Thermal Suit', price: 345000, image: 'https://img.rocket.new/generatedImages/rocket_gen_img_101cd32fb-1777645125408.png', season: 'Qish', category: 'clothes', sizes: ['68','74','80','86','92'], stock: 12 },
  { id: '3', name_uz: "Bahor libosi to'plam", name_ru: 'Весенний комплект', name_en: 'Spring Dress Set', price: 225000, image: 'https://img.rocket.new/generatedImages/rocket_gen_img_12ad144db-1777645118543.png', season: 'Bahor', category: 'clothes', sizes: ['62','68','74','80'], stock: 18 },
  { id: '4', name_uz: 'Kuz kombinzon', name_ru: 'Осенний комбинезон', name_en: 'Autumn Overalls', price: 275000, image: 'https://img.rocket.new/generatedImages/rocket_gen_img_1232185fd-1773162756006.png', season: 'Kuz', category: 'clothes', sizes: ['74','80','86','92','98'], stock: 9 },
  { id: '5', name_uz: "Yoz ko'ylak to'plam", name_ru: 'Летний комплект', name_en: 'Summer Dress Collection', price: 195000, image: 'https://img.rocket.new/generatedImages/rocket_gen_img_183a119dd-1765220546993.png', season: 'Yoz', category: 'clothes', sizes: ['56','62','68','74'], stock: 31 },
  { id: '6', name_uz: "Organik pijama to'plam", name_ru: 'Органическая пижама', name_en: 'Organic Pajama Set', price: 165000, image: 'https://img.rocket.new/generatedImages/rocket_gen_img_18898fc9b-1765125019904.png', season: 'Har mavsum', category: 'clothes', sizes: ['56','62','68','74','80','86'], stock: 42 },
];

const INITIAL_ORDERS: Order[] = [
  { id: 'ORD-001', customer: 'Nilufar Yusupova', phone: '+998901234567', region: "Farg'ona", city: "Qo'qon", items: "Paxta romper to'plam × 2", total: 378000, status: 'delivered', notes: '', date: '2026-04-28', paymentMethod: 'card' },
  { id: 'ORD-002', customer: 'Bobur Toshmatov', phone: '+998912345678', region: "Farg'ona", city: "Farg'ona shahri", items: 'Qish termal kostyum × 1', total: 345000, status: 'shipped', notes: 'Tez yetkazib berish kerak', date: '2026-04-29', paymentMethod: 'transfer' },
  { id: 'ORD-003', customer: 'Malika Rahimova', phone: '+998935678901', region: 'Toshkent', city: 'Toshkent shahri', items: "Bahor libosi to'plam × 1, Organik pijama × 1", total: 390000, status: 'processing', notes: '', date: '2026-04-30', paymentMethod: 'cash' },
  { id: 'ORD-004', customer: 'Jasur Mirzayev', phone: '+998946789012', region: 'Samarqand', city: 'Samarqand shahri', items: 'Kuz kombinzon × 2', total: 550000, status: 'pending', notes: '', date: '2026-05-01', paymentMethod: 'card' },
  { id: 'ORD-005', customer: 'Zulfiya Karimova', phone: '+998957890123', region: 'Buxoro', city: 'Buxoro shahri', items: "Yoz ko'ylak to'plam × 1", total: 195000, status: 'cancelled', notes: 'Mijoz bekor qildi', date: '2026-04-27', paymentMethod: 'cash' },
  { id: 'ORD-006', customer: 'Sherzod Nazarov', phone: '+998968901234', region: "Farg'ona", city: "Qo'qon", items: "Organik pijama to'plam × 3", total: 495000, status: 'delivered', notes: '', date: '2026-04-25', paymentMethod: 'card' },
];

const INITIAL_SUPPORT: SupportMessage[] = [
  { id: 's1', from: 'Nilufar Yusupova', phone: '+998901234567', message: "Mahsulot qachon yetib keladi? 3 kun bo'ldi hali kelmadi.", reply: '', time: '2026-05-01 10:30', resolved: false, category: 'delivery' },
  { id: 's2', from: 'Bobur Toshmatov', phone: '+998912345678', message: "68 razmer bormi? Saytda ko'rsatilmayapti.", reply: '', time: '2026-05-01 11:15', resolved: false, category: 'product' },
  { id: 's3', from: 'Malika Rahimova', phone: '+998935678901', message: "To'lov qildim lekin tasdiqlash kelmadi.", reply: "Salom! To'lovingiz qabul qilindi. 24 soat ichida tasdiqlash yuboriladi.", time: '2026-04-30 14:20', resolved: true, category: 'payment' },
];

const INITIAL_USERS: User[] = [
  { id: 'u1', name: 'Nilufar Yusupova', phone: '+998901234567', region: "Farg'ona", registeredAt: '2026-04-10', ordersCount: 3, totalSpent: 756000 },
  { id: 'u2', name: 'Bobur Toshmatov', phone: '+998912345678', region: "Farg'ona", registeredAt: '2026-04-15', ordersCount: 1, totalSpent: 345000 },
  { id: 'u3', name: 'Malika Rahimova', phone: '+998935678901', region: 'Toshkent', registeredAt: '2026-04-20', ordersCount: 2, totalSpent: 780000 },
  { id: 'u4', name: 'Jasur Mirzayev', phone: '+998946789012', region: 'Samarqand', registeredAt: '2026-04-28', ordersCount: 1, totalSpent: 550000 },
];

const SALES_TREND = [
  { month: 'Yan', sales: 0, orders: 0 },
  { month: 'Fev', sales: 0, orders: 0 },
  { month: 'Mar', sales: 890000, orders: 4 },
  { month: 'Apr', sales: 2340000, orders: 11 },
  { month: 'May', sales: 1463000, orders: 6 },
];

const CATEGORY_DATA = [
  { name: 'Kiyimlar', value: 85, color: '#D4A5B5' },
  { name: "O\'yinchoqlar", value: 10, color: '#E8D5C4' },
  { name: 'Oyoq kiyim', value: 5, color: '#C4B5D4' },
];

// ─── Constants ────────────────────────────────────────────────────────────────

const STATUS_COLORS: Record<Order['status'], string> = {
  pending: 'bg-amber-100 text-amber-700 border-amber-200',
  processing: 'bg-blue-100 text-blue-700 border-blue-200',
  shipped: 'bg-violet-100 text-violet-700 border-violet-200',
  delivered: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  cancelled: 'bg-red-100 text-red-700 border-red-200',
};

const STATUS_LABELS: Record<Order['status'], string> = {
  pending: 'Kutilmoqda',
  processing: 'Jarayonda',
  shipped: "Jo'natildi",
  delivered: 'Yetkazildi',
  cancelled: 'Bekor qilindi',
};

const PAYMENT_LABELS: Record<Order['paymentMethod'], string> = {
  cash: 'Naqd',
  card: 'Karta',
  transfer: "O'tkazma",
};

const SEASONS = ['Yoz', 'Qish', 'Bahor', 'Kuz', 'Har mavsum'];
const CATEGORIES = [
  { value: 'clothes', label: 'Kiyimlar' },
  { value: 'toys', label: "O\'yinchoqlar" },
  { value: 'shoes', label: 'Oyoq kiyim' },
];

type Tab = 'dashboard' | 'products' | 'orders' | 'analytics' | 'support' | 'users';

// ─── Custom Tooltip ───────────────────────────────────────────────────────────

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-xl px-4 py-3 shadow-lg text-xs">
        <p className="font-semibold text-foreground mb-1">{label}</p>
        {payload.map((p, i) => (
          <p key={i} className="text-muted-foreground">
            {p.name}: <span className="font-bold text-foreground">{typeof p.value === 'number' && p.value > 1000 ? p.value.toLocaleString() + ' UZS' : p.value}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// ─── Main Component ───────────────────────────────────────────────────────────

export default function AdminDashboardPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Products state
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productForm, setProductForm] = useState({
    name_uz: '', name_ru: '', name_en: '', price: '', image: '',
    season: 'Yoz', category: 'clothes' as Product['category'],
    sizes: [] as string[], stock: ''
  });
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [productSearch, setProductSearch] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState<string>('all');

  // Orders state
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [editingOrderId, setEditingOrderId] = useState<string | null>(null);
  const [orderNote, setOrderNote] = useState('');
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Support state
  const [supportMessages, setSupportMessages] = useState<SupportMessage[]>(INITIAL_SUPPORT);
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [supportFilter, setSupportFilter] = useState<'all' | 'unresolved' | 'resolved'>('all');

  // Users state
  const [users] = useState<User[]>(INITIAL_USERS);
  const [userSearch, setUserSearch] = useState('');

  // ─── Computed Analytics ───────────────────────────────────────────────────

  const totalSales = useMemo(() =>
    orders.filter(o => o.status === 'delivered').reduce((s, o) => s + o.total, 0), [orders]);

  const totalRevenue = useMemo(() =>
    orders.filter(o => o.status !== 'cancelled').reduce((s, o) => s + o.total, 0), [orders]);

  const regionalData = useMemo(() =>
    orders.reduce((acc, o) => {
      if (o.status !== 'cancelled') acc[o.region] = (acc[o.region] || 0) + o.total;
      return acc;
    }, {} as Record<string, number>), [orders]);

  const deliveredCount = orders.filter(o => o.status === 'delivered').length;
  const pendingCount = orders.filter(o => o.status === 'pending').length;
  const unresolvedSupport = supportMessages.filter(m => !m.resolved).length;

  // ─── Filtered Lists ───────────────────────────────────────────────────────

  const filteredProducts = useMemo(() => products.filter(p => {
    const matchSearch = !productSearch || p.name_uz.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.name_en.toLowerCase().includes(productSearch.toLowerCase());
    const matchCat = productCategoryFilter === 'all' || p.category === productCategoryFilter;
    return matchSearch && matchCat;
  }), [products, productSearch, productCategoryFilter]);

  const filteredOrders = useMemo(() => orders.filter(o => {
    const matchSearch = !orderSearch || o.customer.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.id.toLowerCase().includes(orderSearch.toLowerCase()) || o.phone.includes(orderSearch);
    const matchStatus = orderStatusFilter === 'all' || o.status === orderStatusFilter;
    return matchSearch && matchStatus;
  }), [orders, orderSearch, orderStatusFilter]);

  const filteredSupport = useMemo(() => supportMessages.filter(m => {
    if (supportFilter === 'unresolved') return !m.resolved;
    if (supportFilter === 'resolved') return m.resolved;
    return true;
  }), [supportMessages, supportFilter]);

  const filteredUsers = useMemo(() => users.filter(u =>
    !userSearch || u.name.toLowerCase().includes(userSearch.toLowerCase()) || u.phone.includes(userSearch)
  ), [users, userSearch]);

  // ─── Handlers ─────────────────────────────────────────────────────────────

  const handleLogin = () => {
    if (loginForm.username === 'admin' && loginForm.password === 'mehrmarket2026') {
      setIsLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError("Foydalanuvchi nomi yoki parol noto'g'ri");
    }
  };

  const openAddProduct = () => {
    setEditingProduct(null);
    setProductForm({ name_uz: '', name_ru: '', name_en: '', price: '', image: '', season: 'Yoz', category: 'clothes', sizes: [], stock: '' });
    setShowProductModal(true);
  };

  const openEditProduct = (p: Product) => {
    setEditingProduct(p);
    setProductForm({ name_uz: p.name_uz, name_ru: p.name_ru, name_en: p.name_en, price: String(p.price), image: p.image, season: p.season, category: p.category, sizes: [...p.sizes], stock: String(p.stock) });
    setShowProductModal(true);
  };

  const toggleSize = (size: string) => {
    setProductForm(f => ({
      ...f,
      sizes: f.sizes.includes(size) ? f.sizes.filter(s => s !== size) : [...f.sizes, size]
    }));
  };

  const handleSaveProduct = () => {
    if (!productForm.name_uz.trim() || !productForm.price) return;
    if (editingProduct) {
      setProducts(prev => prev.map(p => p.id === editingProduct.id
        ? { ...p, ...productForm, price: Number(productForm.price), stock: Number(productForm.stock) || 0 } : p));
    } else {
      const newProduct: Product = {
        id: Date.now().toString(),
        name_uz: productForm.name_uz, name_ru: productForm.name_ru, name_en: productForm.name_en,
        price: Number(productForm.price), stock: Number(productForm.stock) || 0,
        image: productForm.image || 'https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=200&q=80',
        season: productForm.season, category: productForm.category, sizes: productForm.sizes,
      };
      setProducts(prev => [...prev, newProduct]);
    }
    setShowProductModal(false);
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    setDeleteConfirm(null);
  };

  const handleUpdateOrderStatus = (id: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
    if (selectedOrder?.id === id) setSelectedOrder(prev => prev ? { ...prev, status } : null);
  };

  const handleSaveOrderNote = (id: string) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, notes: orderNote } : o));
    if (selectedOrder?.id === id) setSelectedOrder(prev => prev ? { ...prev, notes: orderNote } : null);
    setEditingOrderId(null);
    setOrderNote('');
  };

  const handleSendReply = (id: string) => {
    if (!replyText.trim()) return;
    setSupportMessages(prev => prev.map(m => m.id === id ? { ...m, reply: replyText, resolved: true } : m));
    setReplyingTo(null);
    setReplyText('');
  };

  const navItems: { key: Tab; icon: string; label: string; badge?: number }[] = [
    { key: 'dashboard', icon: 'ChartBarIcon', label: 'Dashboard' },
    { key: 'products', icon: 'ArchiveBoxIcon', label: 'Mahsulotlar' },
    { key: 'orders', icon: 'ShoppingBagIcon', label: 'Buyurtmalar', badge: pendingCount || undefined },
    { key: 'analytics', icon: 'PresentationChartLineIcon', label: 'Tahlil' },
    { key: 'support', icon: 'ChatBubbleLeftEllipsisIcon', label: "Qo'llab-quvvatlash", badge: unresolvedSupport || undefined },
    { key: 'users', icon: 'UsersIcon', label: 'Foydalanuvchilar' },
  ];

  // ─── LOGIN ─────────────────────────────────────────────────────────────────

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-2">
              <AppLogo size={44} />
              <span className="font-display text-2xl font-semibold text-foreground">MEHR MARKET</span>
            </div>
            <p className="text-muted-foreground text-sm">Manager Panel</p>
          </div>
          <div className="bg-card border border-border rounded-2xl p-8 shadow-lg">
            <h1 className="font-display text-2xl font-light mb-6 text-center">Kirish</h1>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-2">Foydalanuvchi nomi</label>
                <input type="text" value={loginForm.username}
                  onChange={e => setLoginForm(f => ({ ...f, username: e.target.value }))}
                  onKeyDown={e => e.key === 'Enter' && handleLogin()}
                  placeholder="admin"
                  className="w-full bg-input border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-2">Parol</label>
                <input type="password" value={loginForm.password}
                  onChange={e => setLoginForm(f => ({ ...f, password: e.target.value }))}
                  onKeyDown={e => e.key === 'Enter' && handleLogin()}
                  placeholder="••••••••"
                  className="w-full bg-input border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              </div>
              {loginError && (
                <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-600">{loginError}</div>
              )}
              <button onClick={handleLogin}
                className="w-full bg-foreground text-background py-4 rounded-xl font-bold hover:bg-primary hover:text-primary-foreground transition-all">
                Kirish
              </button>
            </div>
            <div className="mt-6 p-4 bg-secondary/50 rounded-xl text-xs text-muted-foreground text-center space-y-1">
              <p>Demo: <strong>admin</strong> / <strong>mehrmarket2026</strong></p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ─── MAIN LAYOUT ───────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-[#F7F4F0] flex">

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-card border-r border-border flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="flex items-center gap-3 px-6 py-5 border-b border-border">
          <AppLogo size={32} />
          <div>
            <span className="font-display text-base font-semibold text-foreground">MEHR MARKET</span>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Manager Panel</p>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="ml-auto lg:hidden p-1 text-muted-foreground hover:text-foreground">
            <Icon name="XMarkIcon" size={18} />
          </button>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map(item => (
            <button key={item.key}
              onClick={() => { setActiveTab(item.key); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === item.key ? 'bg-foreground text-background' : 'text-muted-foreground hover:bg-secondary hover:text-foreground'}`}>
              <Icon name={item.icon as 'ChartBarIcon'} size={18} />
              {item.label}
              {item.badge ? (
                <span className="ml-auto w-5 h-5 bg-primary text-primary-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                  {item.badge}
                </span>
              ) : null}
            </button>
          ))}
        </nav>
        <div className="px-3 py-4 border-t border-border">
          <button onClick={() => setIsLoggedIn(false)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:bg-red-50 hover:text-red-600 transition-all">
            <Icon name="ArrowRightOnRectangleIcon" size={18} />
            Chiqish
          </button>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 z-30 bg-black/30 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main */}
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        <header className="bg-card border-b border-border px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-secondary transition-colors">
              <Icon name="Bars3Icon" size={20} />
            </button>
            <h1 className="font-semibold text-foreground text-base">
              {navItems.find(n => n.key === activeTab)?.label}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-xs text-muted-foreground bg-secondary px-3 py-1.5 rounded-full">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Manager
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">

          {/* ═══════════════════════════════════════════════════════════════
              DASHBOARD TAB
          ═══════════════════════════════════════════════════════════════ */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <p className="text-muted-foreground text-sm">Xush kelibsiz! Do'koningizning real vaqt ko'rinishi.</p>

              {/* KPI Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Jami Sotuv', value: totalSales.toLocaleString() + ' UZS', sub: `${deliveredCount} ta yetkazildi`, icon: 'CurrencyDollarIcon', accent: true },
                  { label: 'Buyurtmalar', value: String(orders.length), sub: `${pendingCount} ta kutilmoqda`, icon: 'ShoppingBagIcon', accent: false },
                  { label: 'Mahsulotlar', value: String(products.length), sub: 'Aktiv katalog', icon: 'ArchiveBoxIcon', accent: false },
                  { label: 'Foydalanuvchilar', value: String(users.length), sub: 'Ro\'yxatdan o\'tgan', icon: 'UsersIcon', accent: false },
                ].map((kpi, i) => (
                  <div key={i} className={`rounded-2xl p-5 ${kpi.accent ? 'bg-foreground text-background' : 'bg-card border border-border'}`}>
                    <div className="flex items-start justify-between mb-3">
                      <p className={`text-xs font-bold uppercase tracking-widest ${kpi.accent ? 'opacity-60' : 'text-muted-foreground'}`}>{kpi.label}</p>
                      <Icon name={kpi.icon as 'CurrencyDollarIcon'} size={16} className={kpi.accent ? 'opacity-40' : 'text-muted-foreground'} />
                    </div>
                    <p className={`font-display text-2xl italic font-light ${kpi.accent ? '' : 'text-foreground'}`}>{kpi.value}</p>
                    <p className={`text-xs mt-1 ${kpi.accent ? 'opacity-50' : 'text-muted-foreground'}`}>{kpi.sub}</p>
                  </div>
                ))}
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Sales Trend */}
                <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Sotuv Trendi (UZS)</p>
                  <ResponsiveContainer width="100%" height={200}>
                    <AreaChart data={SALES_TREND}>
                      <defs>
                        <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#D4A5B5" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#D4A5B5" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5D8CE" />
                      <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#7A6A62' }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11, fill: '#7A6A62' }} axisLine={false} tickLine={false} tickFormatter={v => v > 0 ? (v / 1000) + 'K' : '0'} />
                      <Tooltip content={<CustomTooltip />} />
                      <Area type="monotone" dataKey="sales" name="Sotuv" stroke="#D4A5B5" strokeWidth={2} fill="url(#salesGrad)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                {/* Category Pie */}
                <div className="bg-card border border-border rounded-2xl p-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Kategoriyalar</p>
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie data={CATEGORY_DATA} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                        {CATEGORY_DATA.map((entry, index) => (
                          <Cell key={index} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => [`${value}%`, '']} />
                      <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '11px' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Regional + Recent Orders */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Regional */}
                <div className="bg-card border border-border rounded-2xl p-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Mintaqaviy Taqsimot</p>
                  {Object.keys(regionalData).length === 0 ? (
                    <div className="text-center py-8">
                      <Icon name="MapPinIcon" size={28} className="text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Hali buyurtmalar yo'q</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {Object.entries(regionalData).sort(([, a], [, b]) => b - a).map(([region, amount]) => {
                        const max = Math.max(...Object.values(regionalData));
                        const pct = max > 0 ? (amount / max) * 100 : 0;
                        return (
                          <div key={region}>
                            <div className="flex justify-between text-xs mb-1">
                              <span className="font-medium text-foreground">{region}</span>
                              <span className="text-muted-foreground">{amount.toLocaleString()} UZS</span>
                            </div>
                            <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                              <div className="h-full bg-primary rounded-full transition-all duration-700" style={{ width: `${pct}%` }} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Recent Orders */}
                <div className="bg-card border border-border rounded-2xl overflow-hidden">
                  <div className="flex items-center justify-between px-6 py-4 border-b border-border">
                    <h3 className="font-semibold text-sm">So'nggi Buyurtmalar</h3>
                    <button onClick={() => setActiveTab('orders')} className="text-xs text-primary hover:underline">Barchasini ko'rish →</button>
                  </div>
                  <div className="divide-y divide-border">
                    {orders.slice(0, 5).map(order => (
                      <div key={order.id} className="flex items-center justify-between px-6 py-3">
                        <div>
                          <p className="text-sm font-medium text-foreground">{order.customer}</p>
                          <p className="text-xs text-muted-foreground">{order.id} · {order.date}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-foreground hidden sm:block">{order.total.toLocaleString()} UZS</span>
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium border ${STATUS_COLORS[order.status]}`}>{STATUS_LABELS[order.status]}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ═══════════════════════════════════════════════════════════════
              PRODUCTS TAB
          ═══════════════════════════════════════════════════════════════ */}
          {activeTab === 'products' && (
            <div className="space-y-4">
              {/* Toolbar */}
              <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
                <div className="flex flex-col sm:flex-row gap-2 flex-1 w-full sm:w-auto">
                  <div className="relative flex-1 max-w-xs">
                    <Icon name="MagnifyingGlassIcon" size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input type="text" value={productSearch} onChange={e => setProductSearch(e.target.value)}
                      placeholder="Mahsulot qidirish..."
                      className="w-full bg-card border border-border rounded-xl pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                  </div>
                  <select value={productCategoryFilter} onChange={e => setProductCategoryFilter(e.target.value)}
                    className="bg-card border border-border rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                    <option value="all">Barcha kategoriyalar</option>
                    {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                  </select>
                </div>
                <button onClick={openAddProduct}
                  className="inline-flex items-center gap-2 bg-foreground text-background px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-all whitespace-nowrap">
                  <Icon name="PlusIcon" size={16} />
                  Mahsulot qo'shish
                </button>
              </div>

              <p className="text-xs text-muted-foreground">{filteredProducts.length} ta mahsulot</p>

              {/* Products Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {filteredProducts.map(p => (
                  <div key={p.id} className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-md transition-shadow">
                    <div className="relative h-40 bg-secondary/30">
                      <AppImage src={p.image} alt={p.name_uz} fill className="object-cover" />
                      <div className="absolute top-2 right-2 flex gap-1">
                        <span className="text-[10px] bg-white/90 text-foreground px-2 py-0.5 rounded-full font-medium">{p.season}</span>
                        <span className="text-[10px] bg-primary/90 text-primary-foreground px-2 py-0.5 rounded-full font-medium capitalize">{p.category}</span>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-sm text-foreground mb-0.5">{p.name_uz}</h3>
                      <p className="text-xs text-muted-foreground mb-3">{p.name_en}</p>
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-bold text-foreground">{p.price.toLocaleString()} UZS</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${p.stock > 10 ? 'bg-emerald-100 text-emerald-700' : p.stock > 0 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>
                          {p.stock > 0 ? `${p.stock} ta` : 'Tugagan'}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {p.sizes.map(s => (
                          <span key={s} className="text-[10px] bg-secondary text-foreground px-1.5 py-0.5 rounded font-medium">{s}</span>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => openEditProduct(p)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 bg-secondary text-foreground rounded-xl text-xs font-semibold hover:bg-muted transition-all">
                          <Icon name="PencilIcon" size={13} />
                          Tahrirlash
                        </button>
                        <button onClick={() => setDeleteConfirm(p.id)}
                          className="p-2 rounded-xl hover:bg-red-50 hover:text-red-600 text-muted-foreground transition-colors">
                          <Icon name="TrashIcon" size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Product Modal */}
              {showProductModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                  <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowProductModal(false)} />
                  <div className="relative bg-card border border-border rounded-2xl p-6 w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="font-display text-xl font-semibold">{editingProduct ? 'Mahsulotni tahrirlash' : 'Yangi mahsulot'}</h3>
                      <button onClick={() => setShowProductModal(false)} className="p-2 hover:bg-secondary rounded-full transition-colors">
                        <Icon name="XMarkIcon" size={18} />
                      </button>
                    </div>
                    <div className="space-y-4">
                      {[
                        { key: 'name_uz', label: "Nomi (O'zbekcha)" },
                        { key: 'name_ru', label: 'Nomi (Ruscha)' },
                        { key: 'name_en', label: 'Nomi (Inglizcha)' },
                        { key: 'image', label: 'Rasm URL' },
                      ].map(({ key, label }) => (
                        <div key={key}>
                          <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-2">{label}</label>
                          <input type="text" value={productForm[key as keyof typeof productForm] as string}
                            onChange={e => setProductForm(f => ({ ...f, [key]: e.target.value }))}
                            className="w-full bg-input border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                        </div>
                      ))}

                      {/* Image Preview */}
                      {productForm.image && (
                        <div className="h-32 rounded-xl overflow-hidden bg-secondary/30 relative">
                          <AppImage src={productForm.image} alt="Preview" fill className="object-cover" />
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-2">Mavsum</label>
                          <select value={productForm.season} onChange={e => setProductForm(f => ({ ...f, season: e.target.value }))}
                            className="w-full bg-input border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                            {SEASONS.map(s => <option key={s} value={s}>{s}</option>)}
                          </select>
                        </div>
                        <div>
                          <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-2">Kategoriya</label>
                          <select value={productForm.category} onChange={e => setProductForm(f => ({ ...f, category: e.target.value as Product['category'] }))}
                            className="w-full bg-input border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                            {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-2">Narx (UZS)</label>
                          <input type="number" value={productForm.price} onChange={e => setProductForm(f => ({ ...f, price: e.target.value }))}
                            placeholder="189000"
                            className="w-full bg-input border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                        </div>
                        <div>
                          <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-2">Ombordagi soni</label>
                          <input type="number" value={productForm.stock} onChange={e => setProductForm(f => ({ ...f, stock: e.target.value }))}
                            placeholder="0"
                            className="w-full bg-input border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-2">O'lchamlar</label>
                        <div className="flex flex-wrap gap-2">
                          {['50','56','62','68','74','80','86','92','98','104'].map(size => (
                            <button key={size} type="button" onClick={() => toggleSize(size)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${productForm.sizes.includes(size) ? 'bg-foreground text-background border-foreground' : 'bg-input border-border text-muted-foreground hover:border-foreground'}`}>
                              {size}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="flex gap-3 pt-2">
                        <button onClick={handleSaveProduct}
                          className="flex-1 bg-foreground text-background py-3 rounded-xl font-bold hover:bg-primary hover:text-primary-foreground transition-all">
                          Saqlash
                        </button>
                        <button onClick={() => setShowProductModal(false)}
                          className="flex-1 bg-secondary text-foreground py-3 rounded-xl font-semibold hover:bg-muted transition-all">
                          Bekor qilish
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Delete Confirm */}
              {deleteConfirm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                  <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setDeleteConfirm(null)} />
                  <div className="relative bg-card border border-border rounded-2xl p-6 w-full max-w-sm shadow-2xl text-center">
                    <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon name="TrashIcon" size={24} className="text-red-600" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">Mahsulotni o'chirish</h3>
                    <p className="text-muted-foreground text-sm mb-6">Bu amalni bekor qilib bo'lmaydi.</p>
                    <div className="flex gap-3">
                      <button onClick={() => handleDeleteProduct(deleteConfirm)}
                        className="flex-1 bg-red-600 text-white py-3 rounded-xl font-bold hover:bg-red-700 transition-all">
                        O'chirish
                      </button>
                      <button onClick={() => setDeleteConfirm(null)}
                        className="flex-1 bg-secondary text-foreground py-3 rounded-xl font-semibold hover:bg-muted transition-all">
                        Bekor
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ═══════════════════════════════════════════════════════════════
              ORDERS TAB
          ═══════════════════════════════════════════════════════════════ */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              {/* Toolbar */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Icon name="MagnifyingGlassIcon" size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input type="text" value={orderSearch} onChange={e => setOrderSearch(e.target.value)}
                    placeholder="Mijoz nomi, telefon yoki buyurtma ID..."
                    className="w-full bg-card border border-border rounded-xl pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                </div>
                <select value={orderStatusFilter} onChange={e => setOrderStatusFilter(e.target.value)}
                  className="bg-card border border-border rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                  <option value="all">Barcha holatlar</option>
                  {(Object.keys(STATUS_LABELS) as Order['status'][]).map(s => (
                    <option key={s} value={s}>{STATUS_LABELS[s]}</option>
                  ))}
                </select>
              </div>

              {/* Status Summary Pills */}
              <div className="flex flex-wrap gap-2">
                {(Object.keys(STATUS_LABELS) as Order['status'][]).map(s => {
                  const count = orders.filter(o => o.status === s).length;
                  return (
                    <button key={s} onClick={() => setOrderStatusFilter(orderStatusFilter === s ? 'all' : s)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${orderStatusFilter === s ? STATUS_COLORS[s] : 'bg-card border-border text-muted-foreground hover:border-foreground'}`}>
                      {STATUS_LABELS[s]}
                      <span className="font-bold">{count}</span>
                    </button>
                  );
                })}
              </div>

              <p className="text-xs text-muted-foreground">{filteredOrders.length} ta buyurtma</p>

              {filteredOrders.length === 0 ? (
                <div className="bg-card border border-border rounded-2xl text-center py-20">
                  <Icon name="ShoppingBagIcon" size={40} className="text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-display text-xl font-light mb-2">Buyurtmalar topilmadi</h3>
                  <p className="text-muted-foreground text-sm">Qidiruv yoki filtrni o'zgartiring</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredOrders.map(order => (
                    <div key={order.id} className="bg-card border border-border rounded-2xl overflow-hidden">
                      {/* Order Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 border-b border-border/50">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                            <Icon name="UserIcon" size={16} className="text-muted-foreground" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="font-semibold text-sm text-foreground">{order.customer}</h3>
                              <span className={`text-xs px-2 py-0.5 rounded-full font-medium border ${STATUS_COLORS[order.status]}`}>{STATUS_LABELS[order.status]}</span>
                              <span className="text-xs bg-secondary text-muted-foreground px-2 py-0.5 rounded-full">{PAYMENT_LABELS[order.paymentMethod]}</span>
                            </div>
                            <p className="text-xs text-muted-foreground mt-0.5">{order.phone} · {order.region}, {order.city} · {order.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-foreground">{order.total.toLocaleString()} UZS</span>
                          <button onClick={() => setSelectedOrder(selectedOrder?.id === order.id ? null : order)}
                            className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors">
                            <Icon name={selectedOrder?.id === order.id ? 'ChevronUpIcon' : 'ChevronDownIcon'} size={16} />
                          </button>
                        </div>
                      </div>

                      {/* Order Body */}
                      <div className="px-5 py-3">
                        <p className="text-sm text-muted-foreground">{order.items}</p>
                        <p className="text-xs text-muted-foreground mt-1 font-mono">{order.id}</p>
                      </div>

                      {/* Expanded Detail */}
                      {selectedOrder?.id === order.id && (
                        <div className="px-5 pb-5 space-y-3 border-t border-border/50 pt-4">
                          <div className="flex flex-col sm:flex-row gap-3">
                            <select value={order.status} onChange={e => handleUpdateOrderStatus(order.id, e.target.value as Order['status'])}
                              className="bg-input border border-border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                              {(Object.keys(STATUS_LABELS) as Order['status'][]).map(s => (
                                <option key={s} value={s}>{STATUS_LABELS[s]}</option>
                              ))}
                            </select>
                            {editingOrderId === order.id ? (
                              <div className="flex gap-2 flex-1">
                                <input type="text" value={orderNote} onChange={e => setOrderNote(e.target.value)}
                                  placeholder="Eslatma qo'shish..."
                                  className="flex-1 bg-input border border-border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                                <button onClick={() => handleSaveOrderNote(order.id)}
                                  className="px-4 py-2 bg-foreground text-background rounded-xl text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-all">
                                  Saqlash
                                </button>
                              </div>
                            ) : (
                              <button onClick={() => { setEditingOrderId(order.id); setOrderNote(order.notes); }}
                                className="inline-flex items-center gap-2 px-4 py-2 bg-secondary text-foreground rounded-xl text-sm font-medium hover:bg-muted transition-all">
                                <Icon name="PencilSquareIcon" size={14} />
                                {order.notes || "Eslatma qo'shish"}
                              </button>
                            )}
                          </div>
                          {order.notes && editingOrderId !== order.id && (
                            <p className="text-xs text-muted-foreground bg-secondary/50 rounded-lg px-3 py-2">📝 {order.notes}</p>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ═══════════════════════════════════════════════════════════════
              ANALYTICS TAB
          ═══════════════════════════════════════════════════════════════ */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <p className="text-muted-foreground text-sm">Do'koningizning to'liq tahlili va statistikasi.</p>

              {/* Summary KPIs */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Jami Daromad', value: totalRevenue.toLocaleString() + ' UZS', change: '+23%', positive: true },
                  { label: 'Yetkazilgan', value: String(deliveredCount), change: `${orders.length} dan`, positive: true },
                  { label: 'Bekor qilingan', value: String(orders.filter(o => o.status === 'cancelled').length), change: 'buyurtma', positive: false },
                  { label: "O'rtacha buyurtma", value: orders.length > 0 ? Math.round(totalRevenue / orders.length).toLocaleString() + ' UZS' : '0', change: 'har bir buyurtma', positive: true },
                ].map((stat, i) => (
                  <div key={i} className="bg-card border border-border rounded-2xl p-5">
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">{stat.label}</p>
                    <p className="font-display text-2xl italic font-light text-foreground">{stat.value}</p>
                    <p className={`text-xs mt-1 font-medium ${stat.positive ? 'text-emerald-600' : 'text-red-500'}`}>{stat.change}</p>
                  </div>
                ))}
              </div>

              {/* Monthly Orders Bar Chart */}
              <div className="bg-card border border-border rounded-2xl p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Oylik Buyurtmalar</p>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={SALES_TREND} barSize={32}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5D8CE" vertical={false} />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#7A6A62' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: '#7A6A62' }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="orders" name="Buyurtmalar" fill="#D4A5B5" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Regional + Payment Method */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Regional Breakdown */}
                <div className="bg-card border border-border rounded-2xl p-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Mintaqalar bo'yicha Sotuv</p>
                  {Object.keys(regionalData).length === 0 ? (
                    <div className="text-center py-8">
                      <Icon name="MapPinIcon" size={28} className="text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Ma'lumot yo'q</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {Object.entries(regionalData).sort(([, a], [, b]) => b - a).map(([region, amount], i) => {
                        const max = Math.max(...Object.values(regionalData));
                        const pct = max > 0 ? (amount / max) * 100 : 0;
                        const colors = ['#D4A5B5', '#E8D5C4', '#C4B5D4', '#B5D4C4', '#D4C4B5'];
                        return (
                          <div key={region}>
                            <div className="flex justify-between text-xs mb-1.5">
                              <span className="font-semibold text-foreground">{region}</span>
                              <span className="text-muted-foreground">{amount.toLocaleString()} UZS</span>
                            </div>
                            <div className="h-2 bg-secondary rounded-full overflow-hidden">
                              <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, backgroundColor: colors[i % colors.length] }} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Payment Methods */}
                <div className="bg-card border border-border rounded-2xl p-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">To'lov Usullari</p>
                  <div className="space-y-4">
                    {(['cash', 'card', 'transfer'] as Order['paymentMethod'][]).map(method => {
                      const count = orders.filter(o => o.paymentMethod === method).length;
                      const pct = orders.length > 0 ? (count / orders.length) * 100 : 0;
                      return (
                        <div key={method}>
                          <div className="flex justify-between text-xs mb-1.5">
                            <span className="font-semibold text-foreground">{PAYMENT_LABELS[method]}</span>
                            <span className="text-muted-foreground">{count} ta ({Math.round(pct)}%)</span>
                          </div>
                          <div className="h-2 bg-secondary rounded-full overflow-hidden">
                            <div className="h-full bg-primary rounded-full transition-all duration-700" style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-6 pt-4 border-t border-border">
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">Buyurtma Holatlari</p>
                    <div className="grid grid-cols-2 gap-2">
                      {(Object.keys(STATUS_LABELS) as Order['status'][]).map(s => (
                        <div key={s} className={`flex items-center justify-between px-3 py-2 rounded-lg border text-xs ${STATUS_COLORS[s]}`}>
                          <span>{STATUS_LABELS[s]}</span>
                          <span className="font-bold">{orders.filter(o => o.status === s).length}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Top Products */}
              <div className="bg-card border border-border rounded-2xl p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Mahsulotlar Reytingi (Narx bo'yicha)</p>
                <div className="space-y-3">
                  {[...products].sort((a, b) => b.price - a.price).map((p, i) => (
                    <div key={p.id} className="flex items-center gap-4">
                      <span className="text-xs font-bold text-muted-foreground w-5 text-center">{i + 1}</span>
                      <div className="w-10 h-10 rounded-lg overflow-hidden bg-secondary/30 flex-shrink-0 relative">
                        <AppImage src={p.image} alt={p.name_uz} fill className="object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">{p.name_uz}</p>
                        <p className="text-xs text-muted-foreground">{p.season} · {p.stock} ta omborda</p>
                      </div>
                      <span className="font-bold text-sm text-foreground whitespace-nowrap">{p.price.toLocaleString()} UZS</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ═══════════════════════════════════════════════════════════════
              SUPPORT TAB
          ═══════════════════════════════════════════════════════════════ */}
          {activeTab === 'support' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex gap-2">
                  {(['all', 'unresolved', 'resolved'] as const).map(f => (
                    <button key={f} onClick={() => setSupportFilter(f)}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${supportFilter === f ? 'bg-foreground text-background' : 'bg-card border border-border text-muted-foreground hover:text-foreground'}`}>
                      {f === 'all' ? 'Barchasi' : f === 'unresolved' ? 'Javobsiz' : 'Javob berilgan'}
                      <span className="ml-1.5 opacity-60">
                        {f === 'all' ? supportMessages.length : f === 'unresolved' ? supportMessages.filter(m => !m.resolved).length : supportMessages.filter(m => m.resolved).length}
                      </span>
                    </button>
                  ))}
                </div>
                {unresolvedSupport > 0 && (
                  <span className="text-xs bg-red-100 text-red-700 border border-red-200 px-3 py-1.5 rounded-full font-semibold">
                    {unresolvedSupport} ta javobsiz xabar
                  </span>
                )}
              </div>

              <div className="space-y-4">
                {filteredSupport.length === 0 ? (
                  <div className="bg-card border border-border rounded-2xl text-center py-16">
                    <Icon name="ChatBubbleLeftEllipsisIcon" size={36} className="text-muted-foreground mx-auto mb-3" />
                    <p className="text-sm text-muted-foreground">Xabarlar topilmadi</p>
                  </div>
                ) : filteredSupport.map(msg => (
                  <div key={msg.id} className={`bg-card border rounded-2xl p-5 transition-all ${msg.resolved ? 'border-emerald-200 bg-emerald-50/20' : 'border-border'}`}>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                          <Icon name="UserIcon" size={16} className="text-muted-foreground" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-foreground">{msg.from}</p>
                          <p className="text-xs text-muted-foreground">{msg.phone}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium border ${
                          msg.category === 'delivery' ? 'bg-blue-50 text-blue-600 border-blue-200' :
                          msg.category === 'payment' ? 'bg-amber-50 text-amber-600 border-amber-200' :
                          msg.category === 'product' ? 'bg-violet-50 text-violet-600 border-violet-200' :
                          'bg-secondary text-muted-foreground border-border'
                        }`}>
                          {msg.category === 'delivery' ? 'Yetkazib berish' : msg.category === 'payment' ? "To'lov" : msg.category === 'product' ? 'Mahsulot' : 'Boshqa'}
                        </span>
                        <span className="text-xs text-muted-foreground">{msg.time}</span>
                        {msg.resolved && (
                          <span className="text-xs bg-emerald-100 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full font-medium">✓ Javob berildi</span>
                        )}
                      </div>
                    </div>

                    <div className="bg-secondary/60 rounded-xl px-4 py-3 mb-3">
                      <p className="text-sm text-foreground">{msg.message}</p>
                    </div>

                    {msg.reply && (
                      <div className="bg-primary/10 border border-primary/20 rounded-xl px-4 py-3 mb-3">
                        <p className="text-xs font-bold text-primary mb-1">Manager javobi:</p>
                        <p className="text-sm text-foreground">{msg.reply}</p>
                      </div>
                    )}

                    {replyingTo === msg.id ? (
                      <div className="flex gap-2">
                        <input type="text" value={replyText} onChange={e => setReplyText(e.target.value)}
                          onKeyDown={e => e.key === 'Enter' && handleSendReply(msg.id)}
                          placeholder="Javob yozing..."
                          className="flex-1 bg-input border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                        <button onClick={() => handleSendReply(msg.id)}
                          className="px-4 py-2.5 bg-foreground text-background rounded-xl text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-all">
                          Yuborish
                        </button>
                        <button onClick={() => { setReplyingTo(null); setReplyText(''); }}
                          className="px-3 py-2.5 bg-secondary text-foreground rounded-xl text-sm hover:bg-muted transition-all">
                          Bekor
                        </button>
                      </div>
                    ) : (
                      <button onClick={() => { setReplyingTo(msg.id); setReplyText(msg.reply || ''); }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-secondary text-foreground rounded-xl text-sm font-medium hover:bg-muted transition-all">
                        <Icon name="ChatBubbleLeftEllipsisIcon" size={14} />
                        {msg.reply ? 'Javobni tahrirlash' : 'Javob berish'}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ═══════════════════════════════════════════════════════════════
              USERS TAB
          ═══════════════════════════════════════════════════════════════ */}
          {activeTab === 'users' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="relative flex-1 max-w-sm">
                  <Icon name="MagnifyingGlassIcon" size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input type="text" value={userSearch} onChange={e => setUserSearch(e.target.value)}
                    placeholder="Ism yoki telefon..."
                    className="w-full bg-card border border-border rounded-xl pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                </div>
                <p className="text-xs text-muted-foreground whitespace-nowrap">{filteredUsers.length} ta foydalanuvchi</p>
              </div>

              {/* Summary Cards */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: "Jami foydalanuvchilar", value: String(users.length) },
                  { label: "Jami buyurtmalar", value: String(users.reduce((s, u) => s + u.ordersCount, 0)) },
                  { label: "Jami xarajat", value: users.reduce((s, u) => s + u.totalSpent, 0).toLocaleString() + ' UZS' },
                ].map((s, i) => (
                  <div key={i} className="bg-card border border-border rounded-2xl p-4 text-center">
                    <p className="text-xs text-muted-foreground mb-1">{s.label}</p>
                    <p className="font-display text-xl italic font-light text-foreground">{s.value}</p>
                  </div>
                ))}
              </div>

              {filteredUsers.length === 0 ? (
                <div className="bg-card border border-border rounded-2xl text-center py-16">
                  <Icon name="UsersIcon" size={36} className="text-muted-foreground mx-auto mb-3" />
                  <p className="text-sm text-muted-foreground">Foydalanuvchilar topilmadi</p>
                </div>
              ) : (
                <div className="bg-card border border-border rounded-2xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-border bg-secondary/30">
                          {['Foydalanuvchi', 'Telefon', 'Mintaqa', "Ro'yxat sanasi", 'Buyurtmalar', 'Jami xarajat'].map(h => (
                            <th key={h} className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted-foreground whitespace-nowrap">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {filteredUsers.map(user => (
                          <tr key={user.id} className="hover:bg-secondary/20 transition-colors">
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                                  <span className="text-xs font-bold text-primary">{user.name.charAt(0)}</span>
                                </div>
                                <span className="text-sm font-medium text-foreground">{user.name}</span>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-sm text-muted-foreground">{user.phone}</td>
                            <td className="px-4 py-3">
                              <span className="text-xs bg-secondary text-foreground px-2 py-1 rounded-full">{user.region}</span>
                            </td>
                            <td className="px-4 py-3 text-xs text-muted-foreground">{user.registeredAt}</td>
                            <td className="px-4 py-3">
                              <span className="text-sm font-semibold text-foreground">{user.ordersCount}</span>
                            </td>
                            <td className="px-4 py-3">
                              <span className="text-sm font-bold text-foreground">{user.totalSpent.toLocaleString()} UZS</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
