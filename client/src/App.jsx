
import {
  Flower2,
  Sparkles,
  BarChart3,
  CalendarDays,
  ArrowRight,
  Bell,
  Search,
  TrendingUp,
} from "lucide-react";

import EasyPuja from "./pages/EasyPuja";
import BusinessDashboard from "./pages/BusinessDashboard";

function App() {
  const currentPath = window.location.pathname;

  // EasyPuja page
  if (currentPath === "/puja") {
    return <EasyPuja />;
  }

  // Business Intelligence page
  if (currentPath === "/business") {
    return <BusinessDashboard />;
  }

  return (
    <div className="min-h-screen bg-[#f8f7f2] text-[#203b31]">

      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 md:px-12 py-5 border-b border-[#e9e7dd] bg-white">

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
          <Search size={19} className="cursor-pointer" />
          <Bell size={19} className="cursor-pointer" />

          <div className="w-9 h-9 rounded-full bg-[#e8eee7] flex items-center justify-center font-semibold">
            E
          </div>
        </div>
      </nav>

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
