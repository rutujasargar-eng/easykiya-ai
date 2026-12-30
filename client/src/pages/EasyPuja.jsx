import { useMemo, useState } from "react";
import EasyKiyaAI from "../components/EasyKiyaAI";

// Use the deployed Render backend in production and localhost during development.
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Flower2,
  CalendarDays,
  Users,
  ShoppingBag,
  CheckCircle2,
  Plus,
  Minus,
  Info,
  RotateCcw,
  Truck,
  Wallet
} from "lucide-react";

const catalogues = {
  "Ganesh Puja": [
    {
      id: "idol",
      name: "Ganesh Idol",
      price: 250,
      unit: "piece",
      type: "Reusable",
      priority: "Essential",
      frequency: "once",
      days: [1],
      reason: "For Ganesh sthapana. Skip if you already have your idol.",
      emoji: "🙏",
      defaultSelected: true
    },
    {
      id: "chowki",
      name: "Puja Chowki",
      price: 180,
      unit: "piece",
      type: "Reusable",
      priority: "Essential",
      frequency: "once",
      days: [1],
      reason: "A clean platform for arranging the puja setup.",
      emoji: "🪔",
      defaultSelected: true
    },
    {
      id: "cloth",
      name: "Red or Yellow Puja Cloth",
      price: 80,
      unit: "piece",
      type: "Reusable",
      priority: "Essential",
      frequency: "once",
      days: [1],
      reason: "For decorating the puja platform.",
      emoji: "🧣",
      defaultSelected: true
    },
    {
      id: "samagri",
      name: "Basic Puja Samagri Kit",
      price: 250,
      unit: "kit",
      type: "Reusable + Consumable",
      priority: "Essential",
      frequency: "once",
      days: [1],
      reason: "Check its contents to avoid duplicate purchases.",
      emoji: "🪔",
      defaultSelected: true
    },
    {
      id: "durva",
      name: "Fresh Durva Grass",
      price: 30,
      unit: "bundle",
      type: "Fresh",
      priority: "Essential",
      frequency: "daily",
      days: [1,2,3,4,5,6,7,8,9,10],
      reason: "Commonly offered to Lord Ganesha.",
      emoji: "🌿",
      defaultSelected: true
    },
    {
      id: "flowers",
      name: "Fresh Flowers",
      price: 50,
      unit: "packet",
      type: "Fresh",
      priority: "Essential",
      frequency: "daily",
      days: [1,2,3,4,5,6,7,8,9,10],
      reason: "For daily offerings and decoration.",
      emoji: "🌼",
      defaultSelected: true
    },
    {
      id: "coconut",
      name: "Coconut",
      price: 40,
      unit: "piece",
      type: "Consumable",
      priority: "Essential",
      frequency: "once",
      days: [1],
      reason: "Commonly included in Ganesh Puja offerings.",
      emoji: "🥥",
      defaultSelected: true
    },
    {
      id: "fruits",
      name: "Fresh Fruits",
      price: 100,
      unit: "plate",
      type: "Fresh",
      priority: "Essential",
      frequency: "daily",
      days: [1,2,3,4,5,6,7,8,9,10],
      reason: "For daily offerings according to your tradition.",
      emoji: "🍎",
      defaultSelected: true
    },
    {
      id: "modak",
      name: "Modak",
      price: 150,
      unit: "box",
      type: "Fresh",
      priority: "Optional",
      frequency: "selected",
      days: [1,7,10],
      reason: "A popular Ganesh offering.",
      emoji: "🍬",
      defaultSelected: false
    },
    {
      id: "incense",
      name: "Incense Sticks",
      price: 40,
      unit: "pack",
      type: "Consumable",
      priority: "Essential",
      frequency: "once",
      days: [1],
      reason: "One pack may last several days.",
      emoji: "🪷",
      defaultSelected: true
    },
    {
      id: "camphor",
      name: "Camphor",
      price: 35,
      unit: "pack",
      type: "Consumable",
      priority: "Essential",
      frequency: "once",
      days: [1],
      reason: "Used for aarti according to your puja practice.",
      emoji: "✨",
      defaultSelected: true
    },
    {
      id: "garland",
      name: "Fresh Flower Garland",
      price: 120,
      unit: "piece",
      type: "Fresh",
      priority: "Optional",
      frequency: "selected",
      days: [1,7,10],
      reason: "Optional decoration for the idol or puja space.",
      emoji: "💐",
      defaultSelected: false
    },
    {
      id: "toran",
      name: "Decorative Toran",
      price: 150,
      unit: "piece",
      type: "Reusable",
      priority: "Optional",
      frequency: "once",
      days: [1],
      reason: "Optional decoration for the entrance.",
      emoji: "🌺",
      defaultSelected: false
    },
    {
      id: "visarjan",
      name: "Visarjan Preparation Supplies",
      price: 100,
      unit: "set",
      type: "Consumable",
      priority: "Optional",
      frequency: "once",
      days: [7,10],
      reason: "Only if your celebration includes visarjan.",
      emoji: "🙏",
      defaultSelected: false
    }
  ],
    "Lakshmi Puja": [
    {
      id: "lakshmi-idol",
      name: "Lakshmi Idol or Photo",
      price: 250,
      unit: "piece",
      type: "Reusable",
      priority: "Essential",
      frequency: "once",
      days: [1],
      reason: "For the puja setup. Skip if you already have one.",
      emoji: "🙏",
      defaultSelected: true
    },
    {
      id: "lakshmi-kalash",
      name: "Kalash and Coconut",
      price: 140,
      unit: "set",
      type: "Reusable + Consumable",
      priority: "Essential",
      frequency: "once",
      days: [1],
      reason: "Commonly included in the puja arrangement.",
      emoji: "🏺",
      defaultSelected: true
    },
    {
      id: "lakshmi-samagri",
      name: "Haldi, Kumkum, Rice and Chandan",
      price: 120,
      unit: "set",
      type: "Consumable",
      priority: "Essential",
      frequency: "once",
      days: [1],
      reason: "Basic puja materials; check existing supplies first.",
      emoji: "🪔",
      defaultSelected: true
    },
    {
      id: "lakshmi-flowers",
      name: "Fresh Flowers",
      price: 50,
      unit: "packet",
      type: "Fresh",
      priority: "Essential",
      frequency: "daily",
      days: [1,2,3,4,5,6,7,8,9,10],
      reason: "For offerings and decoration.",
      emoji: "🌼",
      defaultSelected: true
    },
    {
      id: "lakshmi-garland",
      name: "Fresh Flower Garland",
      price: 120,
      unit: "piece",
      type: "Fresh",
      priority: "Optional",
      frequency: "once",
      days: [1],
      reason: "Optional decoration for the puja space.",
      emoji: "💐",
      defaultSelected: false
    },
    {
      id: "lakshmi-diya",
      name: "Diya, Oil and Wicks",
      price: 100,
      unit: "set",
      type: "Consumable",
      priority: "Essential",
      frequency: "once",
      days: [1],
      reason: "For lighting during puja and aarti.",
      emoji: "🪔",
      defaultSelected: true
    },
    {
      id: "lakshmi-incense",
      name: "Incense Sticks and Camphor",
      price: 75,
      unit: "set",
      type: "Consumable",
      priority: "Essential",
      frequency: "once",
      days: [1],
      reason: "For aarti according to your practice.",
      emoji: "✨",
      defaultSelected: true
    },
    {
      id: "lakshmi-fruits",
      name: "Fresh Fruits",
      price: 100,
      unit: "plate",
      type: "Fresh",
      priority: "Essential",
      frequency: "once",
      days: [1],
      reason: "For the puja offering. Choose the delivery day that suits your preparation.",
      emoji: "🍎",
      defaultSelected: true
    },
    {
      id: "lakshmi-sweets",
      name: "Sweets or Prasad",
      price: 150,
      unit: "box",
      type: "Fresh",
      priority: "Optional",
      frequency: "once",
      days: [1],
      reason: "Choose the offering followed by your family.",
      emoji: "🍬",
      defaultSelected: false
    },
    {
      id: "lakshmi-coins",
      name: "Puja Coins",
      price: 50,
      unit: "set",
      type: "Reusable",
      priority: "Optional",
      frequency: "once",
      days: [1],
      reason: "Optional symbolic offering or decoration.",
      emoji: "🪙",
      defaultSelected: false
    },
    {
      id: "lakshmi-toran",
      name: "Decorative Toran",
      price: 150,
      unit: "piece",
      type: "Reusable",
      priority: "Optional",
      frequency: "once",
      days: [1],
      reason: "Optional entrance decoration.",
      emoji: "🌺",
      defaultSelected: false
    }
  ],

  "Satyanarayan Puja": [
    {
      id: "satya-idol",
      name: "Satyanarayan Idol or Photo",
      price: 250,
      unit: "piece",
      type: "Reusable",
      priority: "Essential",
      frequency: "once",
      days: [1],
      reason: "For the puja setup. Skip if you already have one.",
      emoji: "🙏",
      defaultSelected: true
    },
    {
      id: "satya-kalash",
      name: "Kalash, Coconut and Mango Leaves",
      price: 170,
      unit: "set",
      type: "Fresh + Reusable",
      priority: "Essential",
      frequency: "once",
      days: [1],
      reason: "Common materials for the puja arrangement.",
      emoji: "🏺",
      defaultSelected: true
    },
    {
      id: "satya-samagri",
      name: "Haldi, Kumkum, Rice and Chandan",
      price: 120,
      unit: "set",
      type: "Consumable",
      priority: "Essential",
      frequency: "once",
      days: [1],
      reason: "Basic puja materials; check existing supplies first.",
      emoji: "🪔",
      defaultSelected: true
    },
    {
      id: "satya-flowers",
      name: "Fresh Flowers",
      price: 50,
      unit: "packet",
      type: "Fresh",
      priority: "Essential",
      frequency: "daily",
      days: [1,2,3,4,5,6,7,8,9,10],
      reason: "For offerings and decoration.",
      emoji: "🌼",
      defaultSelected: true
    },
    {
      id: "satya-garland",
      name: "Fresh Flower Garland",
      price: 120,
      unit: "piece",
      type: "Fresh",
      priority: "Optional",
      frequency: "once",
      days: [1],
      reason: "Optional decoration for the puja space.",
      emoji: "💐",
      defaultSelected: false
    },
    {
      id: "satya-panchamrit",
      name: "Panchamrit Ingredients",
      price: 100,
      unit: "set",
      type: "Fresh",
      priority: "Essential",
      frequency: "once",
      days: [1],
      reason: "Ingredients commonly used to prepare panchamrit.",
      emoji: "🥛",
      defaultSelected: true
    },
    {
      id: "satya-fruits",
      name: "Fruits and Betel Leaves",
      price: 120,
      unit: "set",
      type: "Fresh",
      priority: "Essential",
      frequency: "once",
      days: [1],
      reason: "For offerings; confirm quantities with your family or priest.",
      emoji: "🍎",
      defaultSelected: true
    },
    {
      id: "satya-diya",
      name: "Diya, Oil and Wicks",
      price: 100,
      unit: "set",
      type: "Consumable",
      priority: "Essential",
      frequency: "once",
      days: [1],
      reason: "For lighting during puja and aarti.",
      emoji: "🪔",
      defaultSelected: true
    },
    {
      id: "satya-incense",
      name: "Incense Sticks and Camphor",
      price: 75,
      unit: "set",
      type: "Consumable",
      priority: "Essential",
      frequency: "once",
      days: [1],
      reason: "For aarti according to your practice.",
      emoji: "✨",
      defaultSelected: true
    },
    {
      id: "satya-prasad",
      name: "Sheera or Prasad Ingredients",
      price: 180,
      unit: "set",
      type: "Fresh",
      priority: "Essential",
      frequency: "once",
      days: [1],
      reason: "Choose the prasad preparation followed by your family.",
      emoji: "🍮",
      defaultSelected: true
    },
    {
      id: "satya-decor",
      name: "Puja Decoration Set",
      price: 150,
      unit: "set",
      type: "Reusable",
      priority: "Optional",
      frequency: "once",
      days: [1],
      reason: "Optional decoration for the puja space.",
      emoji: "🌺",
      defaultSelected: false
    }
  ]
};
function EasyPuja() {
  const [occasion, setOccasion] = useState("Ganesh Puja");
  const [duration, setDuration] = useState(7);
  const [customDays, setCustomDays] = useState(5);
  const [family, setFamily] = useState(5);
  const [budget, setBudget] = useState(1500);
  const [delivery, setDelivery] = useState("Daily delivery");
  const [selectedDeliveryDays, setSelectedDeliveryDays] = useState([]);
  const [generated, setGenerated] = useState(false);
  const [activeDay, setActiveDay] = useState(1);
  const [selected, setSelected] = useState({});
  const [owned, setOwned] = useState({});
  const [quantities, setQuantities] = useState({});
  const [showOptional, setShowOptional] = useState(true);
  const [finalDayVisarjan, setFinalDayVisarjan] = useState(false);

  // Backend delivery scheduling state
  const [isScheduling, setIsScheduling] = useState(false);
  const [scheduleResult, setScheduleResult] = useState(null);
  const [scheduleError, setScheduleError] = useState("");

  const actualDuration =
    duration === "Custom" ? customDays : duration;

  const days = Array.from(
    { length: actualDuration },
    (_, i) => i + 1
  );

  const deliveryDays = useMemo(() => {
    if (delivery === "One-time delivery") return [1];

    if (delivery === "Daily delivery") return days;

    return [...selectedDeliveryDays].sort((a, b) => a - b);
  }, [delivery, selectedDeliveryDays, actualDuration]);

  const availableProducts = useMemo(
    () =>
      catalogues[occasion].filter(product =>
        product.days.some(day => day <= actualDuration)
      ),
    [actualDuration, occasion]
  );

  const getQuantity = (product) =>
    Math.max(1, Math.ceil(family / 5));

  const resetPlan = () => {
    setGenerated(false);
    setSelected({});
    setOwned({});
    setQuantities({});
    setActiveDay(1);
    setShowOptional(true);
    setScheduleResult(null);
    setScheduleError("");
  };

  const generatePlan = () => {
    const nextSelected = {};
    const nextQuantities = {};

    availableProducts.forEach(product => {
      nextSelected[product.id] =
        product.defaultSelected ||
        (product.id === "visarjan" && finalDayVisarjan);

      nextQuantities[product.id] = getQuantity(product);
    });

    setSelected(nextSelected);
    setQuantities(nextQuantities);
    setActiveDay(1);
    setGenerated(true);
  };

  const getProductDeliveryDays = (product) => {
    // Visarjan supplies are assigned to the final applicable day.
    if (product.id === "visarjan") {
      // For one-time delivery, all selected items arrive together on Day 1.
      if (delivery === "One-time delivery") return deliveryDays;
      return deliveryDays.filter(day => day === actualDuration);
    }

    // One-time items arrive with the first selected delivery day.
    if (product.frequency === "once") {
      return deliveryDays.length > 0 ? [deliveryDays[0]] : [];
    }

    // Fresh daily items arrive on every selected delivery day.
    if (product.frequency === "daily") {
      return deliveryDays;
    }

    // Selected-frequency items arrive only on their assigned days.
    return deliveryDays.filter(day => {
      if (product.days.includes(day)) {
        return true;
      }

      if (day === actualDuration) {
        return (
          (actualDuration >= 7 && product.days.includes(7)) ||
          (actualDuration >= 10 && product.days.includes(10))
        );
      }

      return false;
    });
  };

  const selectedProducts = availableProducts.filter(
    product => selected[product.id] && !owned[product.id]
  );

  const getProductTotal = (product) => {
    const deliveryCount = getProductDeliveryDays(product).length;
    const quantity = quantities[product.id] || 1;

    return product.price * quantity * deliveryCount;
  };

  const total = selectedProducts.reduce(
    (sum, product) => sum + getProductTotal(product),
    0
  );

  const essentialTotal = selectedProducts
    .filter(product => product.priority === "Essential")
    .reduce(
      (sum, product) => sum + getProductTotal(product),
      0
    );

  const dayProducts = availableProducts.filter(product => {
    if (!showOptional && product.priority === "Optional") {
      return false;
    }

    return getProductDeliveryDays(product).includes(activeDay);
  });

  const changeQuantity = (id, amount) => {
    setQuantities(prev => ({
      ...prev,
      [id]: Math.max(1, (prev[id] || 1) + amount)
    }));
  };

  const toggleSelected = id => {
    setSelected(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const deliveryText =
    delivery === "Daily delivery"
      ? "Fresh items delivered daily"
      : delivery === "One-time delivery"
        ? "All selected items delivered together"
        : "Delivery on your selected days";

  // Send the selected shopping plan to the backend.
  const scheduleDelivery = async () => {
    if (deliveryDays.length === 0) {
      setScheduleError("Please select at least one delivery day.");
      return;
    }

    if (selectedProducts.length === 0) {
      setScheduleError("Please select at least one product.");
      return;
    }

    setIsScheduling(true);
    setScheduleError("");
    setScheduleResult(null);

    try {
      const response = await fetch(
        `${API_URL}/api/deliveries/schedule`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            duration: actualDuration,
            deliveryDays,
            products: selectedProducts.map(product => ({
              id: product.id,
              name: product.name,
              quantity: quantities[product.id] || 1,
              price: product.price,
              deliveryDays: getProductDeliveryDays(product)
            }))
          })
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Could not schedule delivery."
        );
      }

      setScheduleResult(data.schedule);

    } catch (error) {
      console.error("Delivery scheduling error:", error);

      setScheduleError(
        error.message ||
        "Unable to connect to the backend. Please check that the backend is running."
      );

    } finally {
      setIsScheduling(false);
    }
  };

  // JSX begins in Part 3.
    return (
    <div className="min-h-screen bg-[#f8f7f2] text-[#203b31]">

      {/* Header */}
      <header className="bg-white border-b border-[#e9e7dd] px-5 md:px-12 py-5">
        <div className="max-w-7xl mx-auto flex justify-between items-center">

          <a href="/" className="flex items-center gap-2">
            <div className="bg-[#214b3a] text-white p-2 rounded-xl">
              <Flower2 size={23} />
            </div>

            <div>
              <h1 className="font-bold text-xl">
                easykiya<span className="text-[#c47c42]">AI</span>
              </h1>

              <p className="text-[10px] tracking-widest text-gray-500">
                EASYPUJA PLANNER
              </p>
            </div>
          </a>

          <a href="/" className="flex items-center gap-2 text-sm font-medium">
            <ArrowLeft size={16} />
            Back to Home
          </a>

        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 md:px-12 py-10">

        {/* Introduction */}
        <section className="max-w-3xl mb-10">

          <div className="inline-flex items-center gap-2 bg-[#eee9dc] text-[#a16a34] px-4 py-2 rounded-full text-xs font-semibold">
            <Sparkles size={15} />
            YOUR PERSONAL PUJA ASSISTANT
          </div>

          <h2 className="text-3xl md:text-5xl font-bold mt-5 leading-tight">
            Your puja, your way.
            <span className="text-[#b4773d]"> We'll plan it.</span>
          </h2>

          <p className="text-gray-500 mt-4 leading-7">
            New to performing a puja? Tell us about your plans.
            We'll organise your preparation into a simple day-wise
            guide and a budget-aware shopping list.
          </p>

        </section>

        {!generated ? (
          <>
          {/* Preference Form */}
          <section className="max-w-3xl bg-white rounded-3xl border border-[#e9e7dd] p-6 md:p-8">

            <h3 className="text-xl font-bold">
              Let's understand your puja
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              Your answers help us prepare a shopping plan.
            </p>

            {/* Puja Selection */}
            <div className="mt-8">

              <label className="font-semibold text-sm">
                1. Which puja are you planning?
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">

                {["Ganesh Puja", "Lakshmi Puja", "Satyanarayan Puja"].map(item => (

                  <button
                    key={item}
                    onClick={() => setOccasion(item)}
                    className={`p-4 rounded-xl border text-sm font-medium ${
                      occasion === item
                        ? "border-[#214b3a] bg-[#eaf0e9] text-[#214b3a]"
                        : "border-gray-200 hover:border-[#214b3a]"
                    }`}
                  >
                    <Flower2 className="mx-auto mb-2" size={22} />
                    {item}
                  </button>

                ))}

              </div>
            </div>

            {/* Duration */}
            <div className="mt-8">

              <label className="font-semibold text-sm">
                2. How many days are you planning?
              </label>

              <div className="grid grid-cols-4 gap-2 mt-4">

                {[1, 7, 10, "Custom"].map(day => (

                  <button
                    key={day}
                    onClick={() => {
                      setDuration(day);
                      setSelectedDeliveryDays([]);
                    }}
                    className={`py-3 rounded-xl border text-sm font-semibold ${
                      duration === day
                        ? "bg-[#214b3a] text-white border-[#214b3a]"
                        : "border-gray-200 hover:border-[#214b3a]"
                    }`}
                  >
                    {day === "Custom" ? "Custom" : `${day} Days`}
                  </button>

                ))}

              </div>

              {duration === "Custom" && (

                <div className="mt-4">

                  <label className="text-sm text-gray-600">
                    Enter number of days (1–30)
                  </label>

                  <input
                    type="number"
                    min="1"
                    max="30"
                    value={customDays}
                    onChange={e =>
                      setCustomDays(
                        Math.min(30, Math.max(1, Number(e.target.value) || 1))
                      )
                    }
                    className="mt-2 border border-gray-200 rounded-xl p-3 w-full"
                  />

                </div>

              )}

            </div>

            {/* Family Size */}
            <div className="mt-8">

              <label className="font-semibold text-sm flex items-center gap-2">
                <Users size={17} />
                3. How many people are participating?
              </label>

              <div className="flex items-center gap-5 mt-4">

                <button
                  onClick={() => setFamily(Math.max(1, family - 1))}
                  className="border rounded-xl p-3"
                >
                  <Minus size={17} />
                </button>

                <span className="text-2xl font-bold">
                  {family}
                </span>

                <button
                  onClick={() => setFamily(Math.min(50, family + 1))}
                  className="border rounded-xl p-3"
                >
                  <Plus size={17} />
                </button>

              </div>

            </div>

            {/* Budget */}
            <div className="mt-8">

              <label className="font-semibold text-sm flex items-center gap-2">
                <Wallet size={17} />
                4. What is your shopping budget?
              </label>

              <p className="text-2xl font-bold mt-3">
                ₹{budget.toLocaleString("en-IN")}
              </p>

              <input
                type="range"
                min="300"
                max="5000"
                step="100"
                value={Math.min(5000, Math.max(300, budget))}
                onChange={e => setBudget(Number(e.target.value))}
                className="w-full mt-4 accent-[#214b3a]"
              />

              <div className="flex justify-between text-xs text-gray-400">
                <span>₹300</span>
                <span>₹5,000</span>
              </div>

              <label className="text-sm font-medium block mt-4">
                Enter your own budget
              </label>

              <input
                type="number"
                min="300"
                max="1000000"
                value={budget}
                onChange={e =>
                  setBudget(
                    Math.min(1000000, Math.max(300, Number(e.target.value) || 300))
                  )
                }
                className="mt-2 border border-gray-200 rounded-xl p-3 w-full"
                placeholder="Enter budget in ₹"
              />

              <p className="text-xs text-gray-400 mt-2">
                You can enter ₹6,000, ₹10,000, ₹20,000 or more.
              </p>

            </div>

            {/* Delivery Preference */}
            <div className="mt-8">

              <label className="font-semibold text-sm flex items-center gap-2">
                <Truck size={17} />
                5. How would you like delivery?
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">

                {["One-time delivery", "Daily delivery", "Selected days"].map(item => (

                  <button
                    key={item}
                    onClick={() => {
                      setDelivery(item);
                      setSelectedDeliveryDays([]);
                    }}
                    className={`p-3 rounded-xl border text-sm ${
                      delivery === item
                        ? "bg-[#eaf0e9] border-[#214b3a] font-semibold"
                        : "border-gray-200"
                    }`}
                  >
                    {item}
                  </button>

                ))}

              </div>

              {delivery === "Selected days" && (

                <div className="mt-5 bg-[#f8f7f2] rounded-2xl p-5">

                  <h4 className="font-bold text-sm">
                    Choose your delivery days
                  </h4>

                  <p className="text-xs text-gray-500 mt-2">
                    Select the days when you want your items delivered.
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">

                    {days.map(day => (

                      <label
                        key={day}
                        className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl p-3 text-sm cursor-pointer"
                      >

                        <input
                          type="checkbox"
                          checked={selectedDeliveryDays.includes(day)}
                          onChange={e => {
                            setSelectedDeliveryDays(prev =>
                              e.target.checked
                                ? [...prev, day].sort((a, b) => a - b)
                                : prev.filter(item => item !== day)
                            );
                          }}
                          className="accent-[#214b3a]"
                        />

                        Day {day}

                      </label>

                    ))}

                  </div>

                  <p className="text-xs text-[#214b3a] font-semibold mt-4">
                    {selectedDeliveryDays.length} delivery days selected
                  </p>

                </div>

              )}

            </div>

            {/* Visarjan Option */}
            {occasion === "Ganesh Puja" && (

              <div className="mt-8 bg-[#f8f7f2] rounded-xl p-4">

                <label className="flex items-start gap-3 text-sm">

                  <input
                    type="checkbox"
                    checked={finalDayVisarjan}
                    onChange={e => setFinalDayVisarjan(e.target.checked)}
                    className="mt-1 accent-[#214b3a]"
                  />

                  <span>
                    <strong>
                      Include final-day visarjan preparation
                    </strong>

                    <span className="block text-gray-500 mt-1">
                      Select this only if it applies to your celebration.
                    </span>
                  </span>

                </label>

              </div>

            )}

            {/* Generate Plan */}
            <button
              onClick={generatePlan}
              disabled={
                delivery === "Selected days" &&
                selectedDeliveryDays.length === 0
              }
              className="mt-9 w-full bg-[#214b3a] text-white py-4 rounded-xl font-semibold flex justify-center items-center gap-2 hover:bg-[#173b2d] disabled:opacity-40"
            >
              <Sparkles size={19} />
              Create My Day-wise Plan
              <ArrowRight size={18} />
            </button>

                  </section>
  </>
) : (
                      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* Main Shopping Planner */}
            <div className="lg:col-span-2 bg-white rounded-3xl border border-[#e9e7dd] p-6 md:p-8">

              <div className="flex flex-wrap items-center justify-between gap-3">

                <div>
                  <p className="text-sm text-[#b4773d] font-semibold">
                    YOUR PERSONAL PLAN
                  </p>

                  <h3 className="text-2xl font-bold mt-1">
                    {occasion} preparation
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    {actualDuration} days · {family} participants
                  </p>
                </div>

                <button
                  onClick={resetPlan}
                  className="flex items-center gap-2 text-sm text-gray-500 border rounded-xl px-3 py-2"
                >
                  <RotateCcw size={15} />
                  Edit preferences
                </button>

              </div>

              {/* Product Categories */}
              <div className="flex flex-wrap gap-2 mt-6 text-xs">

                <span className="bg-green-50 text-green-800 px-3 py-2 rounded-full">
                  Essential
                </span>

                <span className="bg-amber-50 text-amber-800 px-3 py-2 rounded-full">
                  Optional
                </span>

                <span className="bg-blue-50 text-blue-800 px-3 py-2 rounded-full">
                  Reusable
                </span>

                <span className="bg-purple-50 text-purple-800 px-3 py-2 rounded-full">
                  Fresh
                </span>

              </div>

              {/* Day Selection */}
              <div className="mt-7 flex gap-2 overflow-x-auto pb-2">

                {days.map(day => (

                  <button
                    key={day}
                    onClick={() => setActiveDay(day)}
                    className={`shrink-0 px-4 py-3 rounded-xl border text-sm font-semibold ${
                      activeDay === day
                        ? "bg-[#214b3a] text-white border-[#214b3a]"
                        : "border-gray-200 hover:border-[#214b3a]"
                    }`}
                  >
                    Day {day}
                  </button>

                ))}

              </div>

              {/* Active Day Information */}
              <div className="mt-5 bg-[#f8f7f2] rounded-2xl p-5">

                <div className="flex items-center gap-2">

                  <CalendarDays
                    size={19}
                    className="text-[#b4773d]"
                  />

                  <h4 className="font-bold">
                    Day {activeDay} — {
                      activeDay === 1
                        ? "Puja Setup & Preparation"
                        : activeDay === actualDuration
                          ? "Final Day & Preparation"
                          : "Daily Puja"
                    }
                  </h4>

                </div>

                <p className="text-sm text-gray-500 mt-2">
                  {activeDay === 1
                    ? "Arrange the puja space and prepare the items needed for your chosen puja."
                    : activeDay === actualDuration
                      ? "Prepare fresh offerings and any final-day items applicable to your family tradition."
                      : "Check fresh supplies and prepare today's puja items."}
                </p>

                {delivery === "Selected days" && (

                  <p className="text-xs text-[#214b3a] mt-3 font-semibold">
                    {selectedDeliveryDays.includes(activeDay)
                      ? "Delivery scheduled for this day."
                      : "No delivery scheduled for this day."}
                  </p>

                )}

              </div>

              {/* Product List */}
              <div className="mt-6 space-y-4">

                {dayProducts.length === 0 && (

                  <div className="text-center p-8 text-gray-500">
                    No catalogue items are assigned to this day.
                  </div>

                )}

                {dayProducts.map(product => {

                  const isOwned = !!owned[product.id];
                  const isSelected = !!selected[product.id];
                  const quantity = quantities[product.id] || 1;

                  return (

                    <div
                      key={product.id}
                      className={`border rounded-2xl p-4 ${
                        isSelected && !isOwned
                          ? "border-[#d9e5d9]"
                          : "border-gray-200"
                      }`}
                    >

                      <div className="flex items-start gap-3">

                        <div className="w-11 h-11 bg-[#f5f3eb] rounded-xl flex items-center justify-center text-xl shrink-0">
                          {product.emoji}
                        </div>

                        <div className="flex-1 min-w-0">

                          <div className="flex flex-wrap items-center gap-2">

                            <h4 className="font-semibold text-sm">
                              {product.name}
                            </h4>

                            <span className="text-[10px] px-2 py-1 rounded-full bg-green-50 text-green-800">
                              {product.priority}
                            </span>

                            <span className="text-[10px] px-2 py-1 rounded-full bg-blue-50 text-blue-800">
                              {product.type}
                            </span>

                          </div>

                          <p className="text-xs text-gray-500 mt-2">
                            {product.reason}
                          </p>

                          <p className="text-xs text-gray-400 mt-1">
                            ₹{product.price} / {product.unit}
                          </p>

                          <p className="text-xs text-[#214b3a] mt-2">
                            {getProductDeliveryDays(product).length} planned delivery occurrence(s)
                          </p>

                        </div>

                      </div>

                      {/* Product Selection */}
                      <div className="flex flex-wrap items-center justify-between gap-3 mt-4">

                        <label className="flex items-center gap-2 text-xs">

                          <input
                            type="checkbox"
                            checked={isOwned}
                            onChange={() =>
                              setOwned(prev => ({
                                ...prev,
                                [product.id]: !prev[product.id]
                              }))
                            }
                            className="accent-[#214b3a]"
                          />

                          I already have this

                        </label>

                        <label className="flex items-center gap-2 text-xs">

                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleSelected(product.id)}
                            disabled={isOwned}
                            className="accent-[#214b3a]"
                          />

                          Add to shopping

                        </label>

                      </div>

                      {/* Quantity Controls */}
                      {isSelected && !isOwned && (

                        <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">

                          <div className="flex items-center border rounded-lg">

                            <button
                              onClick={() => changeQuantity(product.id, -1)}
                              className="p-2"
                            >
                              <Minus size={13} />
                            </button>

                            <span className="text-sm px-2">
                              {quantity}
                            </span>

                            <button
                              onClick={() => changeQuantity(product.id, 1)}
                              className="p-2"
                            >
                              <Plus size={13} />
                            </button>

                          </div>

                          <span className="text-sm font-bold">
                            ₹{getProductTotal(product).toLocaleString("en-IN")}
                          </span>

                        </div>

                      )}

                      {/* Already Owned Message */}
                      {isOwned && (

                        <p className="text-xs text-green-700 mt-3 flex items-center gap-1">

                          <CheckCircle2 size={14} />

                          No need to purchase this again.

                        </p>

                      )}

                    </div>

                  );

                })}

              </div>

              {/* Disclaimer */}
              <div className="mt-6 flex items-start gap-2 text-xs text-gray-500 bg-blue-50 p-4 rounded-xl">

                <Info size={16} className="shrink-0" />

                This is an illustrative planning guide. Confirm ritual requirements and quantities with your family or priest.

              </div>

            </div>
                        {/* Shopping Summary */}
            <aside className="bg-white rounded-3xl border border-[#e9e7dd] p-6 h-fit lg:sticky lg:top-5">

              <div className="flex items-center gap-2">
                <ShoppingBag size={20} />
                <h3 className="font-bold text-lg">
                  Shopping Summary
                </h3>
              </div>

              <p className="text-xs text-gray-500 mt-2">
                {deliveryText}
              </p>

              {delivery === "Selected days" && (
                <p className="text-xs text-[#214b3a] mt-2 font-medium">
                  Delivery schedule:{" "}
                  {selectedDeliveryDays.map(day => `Day ${day}`).join(", ")}
                </p>
              )}

              <div className="mt-6 bg-[#edf2eb] p-4 rounded-xl">
                <p className="text-sm font-semibold">
                  Your budget
                </p>

                <p className="text-2xl font-bold mt-1">
                  ₹{budget.toLocaleString("en-IN")}
                </p>
              </div>

              <div className="mt-5 space-y-3">

                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Essential items</span>
                  <strong>
                    ₹{essentialTotal.toLocaleString("en-IN")}
                  </strong>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Selected products</span>
                  <strong>{selectedProducts.length}</strong>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Already owned</span>
                  <strong>
                    {Object.values(owned).filter(Boolean).length}
                  </strong>
                </div>

              </div>

              <div className="border-t mt-5 pt-5">

                <p className="text-sm text-gray-500">
                  Estimated shopping total
                </p>

                <p className="text-3xl font-bold mt-1">
                  ₹{total.toLocaleString("en-IN")}
                </p>

                <p className={`text-xs mt-2 ${
                  total > budget ? "text-red-600" : "text-green-700"
                }`}>
                  {total > budget
                    ? `₹${(total - budget).toLocaleString("en-IN")} above budget`
                    : `₹${(budget - total).toLocaleString("en-IN")} remaining`}
                </p>

              </div>

              {total > budget && (

                <div className="mt-5 bg-amber-50 rounded-xl p-4">

                  <p className="font-semibold text-sm text-amber-900">
                    Let's review your budget
                  </p>

                  <p className="text-xs text-amber-800 mt-2">
                    Show or hide optional products in the day-wise list. The estimate still includes all selected products.
                  </p>

                  <button
                    onClick={() => setShowOptional(!showOptional)}
                    className="mt-3 text-xs font-semibold underline"
                  >
                    {showOptional ? "Hide optional items" : "Show optional items"}
                  </button>

                </div>

              )}

              {/* Selected Products */}
              <div className="mt-5">

                <h4 className="font-semibold text-sm mb-3">
                  Your selected products
                </h4>

                {selectedProducts.length === 0 ? (

                  <p className="text-xs text-gray-400">
                    No products selected yet.
                  </p>

                ) : (

                  selectedProducts.map(product => (

                    <div
                      key={product.id}
                      className="flex justify-between gap-2 text-xs py-2 border-b border-gray-100"
                    >

                      <span>
                        {product.name} × {quantities[product.id] || 1} × {getProductDeliveryDays(product).length} delivery
                      </span>

                      <strong>
                        ₹{getProductTotal(product).toLocaleString("en-IN")}
                      </strong>

                    </div>

                  ))

                )}

              </div>

              <div className="mt-5 text-xs text-gray-400 flex gap-2">

                <Info size={15} className="shrink-0" />

                Demo catalogue and illustrative prices, not live Easykiya quotations.

              </div>

              {/* Schedule Delivery */}
              <button
                onClick={scheduleDelivery}
                disabled={isScheduling}
                className="mt-5 w-full bg-[#214b3a] text-white py-3 rounded-xl font-semibold disabled:opacity-50"
              >
                {isScheduling
                  ? "Scheduling Delivery..."
                  : "Schedule My Delivery"}
              </button>

              {scheduleError && (

                <div className="mt-3 p-3 rounded-xl bg-red-50 text-red-700 text-sm">
                  {scheduleError}
                </div>

              )}

              {scheduleResult && (

                <div className="mt-4 p-4 rounded-xl bg-green-50 border border-green-200">

                  <div className="flex items-center gap-2 text-green-800 font-bold">

                    <CheckCircle2 size={18} />

                    Delivery Schedule Created!

                  </div>

                  <p className="text-xs text-green-700 mt-2">
                    Your delivery schedule was successfully sent to the backend.
                  </p>

                  <p className="text-xs text-gray-600 mt-2 break-all">
                    Schedule ID: {scheduleResult.scheduleId}
                  </p>

                  <p className="text-sm font-semibold text-green-800 mt-3">
                    {scheduleResult.deliveries.length} delivery dates scheduled
                  </p>

                </div>

              )}

              <button
                onClick={resetPlan}
                className="mt-3 w-full flex justify-center items-center gap-2 text-sm text-gray-500 py-2"
              >

                <RotateCcw size={15} />

                Start Again

              </button>

            </aside>

          </section>

        )}

        {/* Gemini AI Assistant */}
        <EasyKiyaAI />

        {/* Footer */}
        <footer className="text-center text-xs text-gray-400 mt-12 pb-5">
          EasyPuja AI · Easykiya Innovation Prototype
        </footer>

      </main>

    </div>
  );
}

export default EasyPuja;