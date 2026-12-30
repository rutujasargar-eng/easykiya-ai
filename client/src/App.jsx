
import { useMemo, useState } from "react";

import {
  Flower2,
  Sparkles,
  BarChart3,
  CalendarDays,
  ArrowRight,
  Bell,
  Search,
  TrendingUp,
  X,
  CheckCheck,
  Package,
  Truck,
  ShoppingBag,
  Info,
} from "lucide-react";

import EasyPuja from "./pages/EasyPuja";
import BusinessDashboard from "./pages/BusinessDashboard";

// Demo product catalogue.
// We will connect this to MongoDB Atlas later.
const products = [
  { id: 1, name: "Fresh Flowers", category: "Flowers", description: "Fresh flowers for daily puja and offerings." },
  { id: 2, name: "Flower Garland", category: "Garlands", description: "Traditional flower garlands for puja." },
  { id: 3, name: "Marigold Flowers", category: "Flowers", description: "Fresh marigold flowers for decoration." },
  { id: 4, name: "Puja Samagri Kit", category: "Puja Kits", description: "Essential materials for puja preparation." },
  { id: 5, name: "Ganesh Puja Kit", category: "Puja Kits", description: "A collection of Ganesh puja essentials." },
  { id: 6, name: "Mango Leaves", category: "Green Leaves", description: "Fresh mango leaves for rituals." },
  { id: 7, name: "Durva Grass", category: "Green Leaves", description: "Fresh durva grass for Ganesh puja." },
  { id: 8, name: "Decorative Toran", category: "Decorations", description: "Traditional entrance decoration." },
  { id: 9, name: "Tulsi Leaves", category: "Green Leaves", description: "Fresh tulsi leaves for offerings." },
  { id: 10, name: "Puja Decoration Set", category: "Decorations", description: "Decorative items for your puja space." },
];

// Demo notifications.
// Later these will come from MongoDB.
const initialNotifications = [
  {
    id: 1,
    title: "Welcome to EasyKiya AI",
    message: "Explore smart puja planning and shopping features.",
    time: "Just now",
    type: "info",
    read: false,
  },
  {
    id: 2,
    title: "EasyPuja is ready",
    message: "Create your personalised puja preparation plan.",
    time: "Today",
    type: "puja",
    read: false,
  },
  {
    id: 3,
    title: "Smart delivery planning",
    message: "You can create a delivery schedule using EasyPuja.",
    time: "Today",
    type: "delivery",
    read: true,
  },
];

function App() {
  const currentPath = window.location.pathname;

  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [notifications, setNotifications] = useState(initialNotifications);

  // Existing page navigation
  if (currentPath === "/puja") {
    return <EasyPuja />;
  }

  if (currentPath === "/business") {
    return <BusinessDashboard />;
  }

  // Search product catalogue
  const filteredProducts = products.filter((product) => {
    const query = searchQuery.trim().toLowerCase();

    return (
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query)
    );
  });

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const markAllAsRead = () => {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  const markAsRead = (id) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const closePopups = () => {
    setSearchOpen(false);
    setNotificationOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#f8f7f2] text-[#203b31]">

      {/* Navigation */}
      <nav className="relative z-30 flex items-center justify-between px-6 md:px-12 py-5 border-b border-[#e9e7dd] bg-white">

        <a href="/" className="flex items-center gap-2">
          <div className="bg-[#214b3a] p-2 rounded-xl text-white">
            <Flower2 size={24} />
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-tight">
              easykiya<span className="text-[#c47c42]">AI</span>
            </h1>

            <p className="text-[10px] tracking-widest text-gray-500">
              INTELLIGENT RITUAL COMMERCE
            </p>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="/" className="hover:text-[#b4773d] transition">
            Home
          </a>

          <a href="/puja" className="hover:text-[#b4773d] transition">
            EasyPuja
          </a>

          <a href="/business" className="hover:text-[#b4773d] transition">
            Business Intelligence
          </a>
        </div>

        <div className="flex items-center gap-4">

          {/* Search Button */}
          <button
            onClick={() => {
              setSearchOpen(true);
              setNotificationOpen(false);
            }}
            aria-label="Open product search"
            className="p-2 rounded-full hover:bg-[#f5f5ef] transition"
          >
            <Search size={20} />
          </button>

          {/* Notification Button */}
          <button
            onClick={() => {
              setNotificationOpen(!notificationOpen);
              setSearchOpen(false);
            }}
            aria-label="Open notifications"
            className="relative p-2 rounded-full hover:bg-[#f5f5ef] transition"
          >
            <Bell size={20} />

            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          <div className="w-9 h-9 rounded-full bg-[#e8eee7] flex items-center justify-center font-semibold">
            E
          </div>
        </div>

        {/* Notification Dropdown */}
        {notificationOpen && (
          <div className="absolute right-4 md:right-12 top-[75px] w-[min(360px,calc(100vw-32px))] bg-white border border-[#e9e7dd] rounded-2xl shadow-xl z-50 overflow-hidden">

            <div className="flex items-center justify-between p-4 border-b border-gray-100">

              <div>
                <h3 className="font-bold text-base">
                  Notifications
                </h3>

                <p className="text-xs text-gray-500 mt-1">
                  {unreadCount} unread notifications
                </p>
              </div>

              <button
                onClick={markAllAsRead}
                className="text-xs text-[#214b3a] font-semibold hover:underline flex items-center gap-1"
              >
                <CheckCheck size={15} />
                Mark all read
              </button>
            </div>

            <div className="max-h-[360px] overflow-y-auto">

              {notifications.length === 0 ? (
                <div className="p-8 text-center">
                  <Bell size={30} className="mx-auto text-gray-300" />

                  <p className="text-sm font-semibold mt-3">
                    No notifications
                  </p>

                  <p className="text-xs text-gray-400 mt-1">
                    You're all caught up.
                  </p>
                </div>
              ) : (
                notifications.map((notification) => (
                  <button
                    key={notification.id}
                    onClick={() => markAsRead(notification.id)}
                    className={`w-full text-left flex gap-3 p-4 border-b border-gray-50 hover:bg-[#f8f7f2] transition ${
                      !notification.read ? "bg-[#f5f8f3]" : "bg-white"
                    }`}
                  >
                    <div className="w-9 h-9 shrink-0 rounded-full bg-[#e8eee7] text-[#214b3a] flex items-center justify-center">
                      {notification.type === "delivery" ? (
                        <Truck size={17} />
                      ) : notification.type === "puja" ? (
                        <Flower2 size={17} />
                      ) : (
                        <Info size={17} />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between gap-2">
                        <p className="font-semibold text-sm">
                          {notification.title}
                        </p>

                        {!notification.read && (
                          <span className="w-2 h-2 rounded-full bg-[#b4773d] shrink-0 mt-1" />
                        )}
                      </div>

                      <p className="text-xs text-gray-500 mt-1 leading-5">
                        {notification.message}
                      </p>

                      <p className="text-[10px] text-gray-400 mt-2">
                        {notification.time}
                      </p>
                    </div>
                  </button>
                ))
              )}

            </div>

            <div className="p-3 text-center">
              <p className="text-[10px] text-gray-400">
                EasyKiya AI Notification Centre · Demo data
              </p>
            </div>

          </div>
        )}

      </nav>

      {/* Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 flex items-start justify-center px-4 pt-24"
          onClick={closePopups}
        >
          <div
            className="w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden"
            onClick={(event) => event.stopPropagation()}
          >

            <div className="flex items-center gap-3 p-5 border-b border-gray-100">

              <Search size={21} className="text-[#214b3a]" />

              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search flowers, puja kits, garlands..."
                className="flex-1 outline-none text-sm bg-transparent"
              />

              <button
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery("");
                }}
                className="p-2 rounded-full hover:bg-gray-100"
                aria-label="Close search"
              >
                <X size={19} />
              </button>

            </div>

            <div className="p-5 max-h-[60vh] overflow-y-auto">

              <p className="text-xs font-bold tracking-widest text-gray-400 mb-4">
                {searchQuery.trim()
                  ? "SEARCH RESULTS"
                  : "POPULAR PRODUCTS"}
              </p>

              {!searchQuery.trim() && (
                <div className="flex flex-wrap gap-2 mb-5">
                  {["Flowers", "Puja Kits", "Garlands", "Green Leaves"].map(
                    (category) => (
                      <button
                        key={category}
                        onClick={() => setSearchQuery(category)}
                        className="px-3 py-2 rounded-full bg-[#f5f5ef] text-xs hover:bg-[#e8eee7] transition"
                      >
                        {category}
                      </button>
                    )
                  )}
                </div>
              )}

              {filteredProducts.length === 0 ? (
                <div className="py-10 text-center">
                  <Package size={32} className="mx-auto text-gray-300" />

                  <p className="font-semibold mt-3 text-sm">
                    No matching products found
                  </p>

                  <p className="text-xs text-gray-400 mt-1">
                    Try searching for flowers, leaves or puja kits.
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {filteredProducts.map((product) => (
                    <div
                      key={product.id}
                      className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:border-[#d5dfd3] transition"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#e8eee7] flex items-center justify-center text-[#214b3a]">
                        <ShoppingBag size={18} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold">
                          {product.name}
                        </p>

                        <p className="text-xs text-gray-400 mt-1">
                          {product.category}
                        </p>

                        <p className="text-xs text-gray-500 mt-1">
                          {product.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <p className="text-[10px] text-gray-400 mt-5 text-center">
                Search results currently use an illustrative product catalogue.
              </p>

            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 md:px-12 py-12">

        {/* Hero Section */}
        <section className="mb-12">

          <p className="text-sm text-[#b4773d] font-semibold mb-3">
            YOUR INTELLIGENT BUSINESS COMPANION
          </p>

          <h2 className="text-4xl md:text-6xl font-bold leading-tight max-w-3xl">
            Tradition meets
            <span className="text-[#b4773d]">
              {" "}Intelligence.
            </span>
          </h2>

          <p className="text-gray-500 mt-5 max-w-xl leading-7">
            Making spiritual shopping simpler for customers
            and smarter for businesses through artificial
            intelligence.
          </p>

          <div className="flex flex-wrap gap-3 mt-7">

            <a
              href="/puja"
              className="bg-[#214b3a] text-white px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-[#173b2d] transition"
            >
              Explore EasyPuja
              <ArrowRight size={17} />
            </a>

            <a
              href="/business"
              className="border border-[#214b3a] px-6 py-3 rounded-xl hover:bg-[#e8eee7] transition"
            >
              View Business AI
            </a>

          </div>
        </section>

        {/* Feature Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* EasyPuja Card */}
          <div className="bg-white border border-[#e9e7dd] rounded-3xl p-8 shadow-sm hover:shadow-md transition">

            <div className="w-12 h-12 rounded-xl bg-[#f8eee0] flex items-center justify-center text-[#b4773d]">
              <Flower2 size={25} />
            </div>

            <p className="text-xs font-bold tracking-widest text-[#b4773d] mt-7">
              CUSTOMER EXPERIENCE
            </p>

            <h3 className="text-2xl font-bold mt-3">
              EasyPuja
            </h3>

            <p className="text-gray-500 mt-3 leading-7">
              New to performing a puja? Let AI guide you
              through the essentials, personalised shopping
              lists and delivery planning.
            </p>

            <div className="flex flex-wrap gap-2 mt-5">
              {["AI Guidance", "Smart Shopping", "Custom Kits"].map(
                (item) => (
                  <span
                    key={item}
                    className="text-xs bg-[#f5f5ef] px-3 py-2 rounded-full"
                  >
                    {item}
                  </span>
                )
              )}
            </div>

            <a
              href="/puja"
              className="mt-8 flex items-center gap-2 font-semibold text-[#214b3a]"
            >
              Open EasyPuja
              <ArrowRight size={17} />
            </a>

          </div>

          {/* Business Intelligence Card */}
          <div className="bg-[#214b3a] text-white rounded-3xl p-8 shadow-sm hover:shadow-md transition">

            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-[#e7bc82]">
              <BarChart3 size={25} />
            </div>

            <p className="text-xs font-bold tracking-widest text-[#e7bc82] mt-7">
              BUSINESS INTELLIGENCE
            </p>

            <h3 className="text-2xl font-bold mt-3">
              EasyKiya Intelligence
            </h3>

            <p className="text-white/70 mt-3 leading-7">
              Turn business data into meaningful insights
              with AI-powered sales analysis, demand
              forecasting and inventory recommendations.
            </p>

            <div className="flex flex-wrap gap-2 mt-5">
              {["Sales Analytics", "Forecasting", "AI Insights"].map(
                (item) => (
                  <span
                    key={item}
                    className="text-xs bg-white/10 px-3 py-2 rounded-full"
                  >
                    {item}
                  </span>
                )
              )}
            </div>

            <a
              href="/business"
              className="mt-8 flex items-center gap-2 font-semibold text-[#e7bc82]"
            >
              Open Intelligence
              <ArrowRight size={17} />
            </a>

          </div>

        </section>

        {/* Information Cards */}
        <section className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">

          <div className="bg-white rounded-2xl p-5 border border-[#e9e7dd]">
            <Sparkles className="text-[#b4773d]" />

            <h4 className="font-semibold mt-3">
              AI Powered
            </h4>

            <p className="text-sm text-gray-500 mt-1">
              Intelligent customer experiences.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#e9e7dd]">
            <CalendarDays className="text-[#b4773d]" />

            <h4 className="font-semibold mt-3">
              Smart Planning
            </h4>

            <p className="text-sm text-gray-500 mt-1">
              Personalised shopping and schedules.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#e9e7dd]">
            <TrendingUp className="text-[#b4773d]" />

            <h4 className="font-semibold mt-3">
              Business Growth
            </h4>

            <p className="text-sm text-gray-500 mt-1">
              Data-driven business decisions.
            </p>
          </div>

        </section>

        {/* Footer */}
        <footer className="text-center text-sm text-gray-400 mt-14 pb-5">
          © 2026 Easykiya AI Innovation Project · Prototype
        </footer>

      </main>
    </div>
  );
}

export default App;
