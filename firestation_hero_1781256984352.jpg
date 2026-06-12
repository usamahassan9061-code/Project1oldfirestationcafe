import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  MapPin,
  Clock,
  Coffee,
  Heart,
  Award,
  Sparkles,
  ShieldAlert,
  ChevronRight,
  Flame,
  Info,
  ShoppingBag,
  Trash2,
  Check,
  RotateCcw,
  Calendar,
  ChevronDown,
  Plus,
  X,
  Search,
  Leaf,
  Sliders,
  Utensils,
  Maximize2
} from "lucide-react";

import HoursBanner, { WEEKLY_SCHEDULE } from "./components/HoursBanner";
import BakeryCounter, { INITIAL_BAKERY_ITEMS } from "./components/BakeryCounter";
import BreweryBoard from "./components/BreweryBoard";
import EcoCalculator from "./components/EcoCalculator";
import DogBoard from "./components/DogBoard";
import { BakeryItem, PreorderItem, Reservation } from "./types";

// High Resolution Generated Visual Asset Paths
const HERO_COLLAGE_IMG = "/src/assets/images/cafe_hero_collage_1781258130496.jpg";
const PASTRY_DETAIL_IMG = "/src/assets/images/croissant_cinnamon_buns_1781258145676.jpg";
const SOURDOUGH_IMG = "/src/assets/images/sourdough_bakery_1781256998130.jpg";
const BREWERY_IMG = "/src/assets/images/larkhill_brewery_1781257011643.jpg";
const HISTORIC_INTERIOR_IMG = "/src/assets/images/firestation_hero_1781256984352.jpg";

export default function App() {
  // Navigation Tabs and Dynamic Sidebar drawers
  const [activeTab, setActiveTab] = useState<"bakery" | "brewery" | "ecology" | "dogs">("bakery");
  const [simulatedDayIndex, setSimulatedDayIndex] = useState(5); // Friday default
  const [simulatedHour, setSimulatedHour] = useState(8); // 8:00 AM

  // Quick overlays state
  const [isOpenSourdoughDrawer, setIsOpenSourdoughDrawer] = useState(false);
  const [isOpenEcoDrawer, setIsOpenEcoDrawer] = useState(false);
  const [isOpenDogDrawer, setIsOpenDogDrawer] = useState(false);
  const [isOpenTimeDrawer, setIsOpenTimeDrawer] = useState(false);
  
  // Menu Category Filter State for the Interactive Card section ("YOUR IDEAL BEVERAGE FLIGHT")
  const [currentDrinkCategory, setCurrentDrinkCategory] = useState<"classic" | "raf" | "signature" | "cold">("classic");

  // Local Storage synchronizer for checkout/order states
  const [bakeryItems, setBakeryItems] = useState<BakeryItem[]>(() => {
    const saved = localStorage.getItem("fos_bakery_stock");
    return saved ? JSON.parse(saved) : INITIAL_BAKERY_ITEMS;
  });
  
  const [basket, setBasket] = useState<PreorderItem[]>([]);
  const [orderNotification, setOrderNotification] = useState<string | null>(null);

  // Time syncing
  const handleTimeChange = useCallback((dayIdx: number, hr: number) => {
    setSimulatedDayIndex(dayIdx);
    setSimulatedHour(hr);
  }, []);

  const activeDaySchedule = WEEKLY_SCHEDULE[simulatedDayIndex];

  // Quick Action: Add item to basket
  const addToBasket = (itemName: string, price: number) => {
    const existing = basket.find(i => i.name === itemName);
    if (existing) {
      setBasket(basket.map(i => i.name === itemName ? { ...i, quantity: i.quantity + 1 } : i));
    } else {
      setBasket([...basket, { name: itemName, price, quantity: 1 }]);
    }
    setOrderNotification(`Added ${itemName} to your preorder selection!`);
    setTimeout(() => setOrderNotification(null), 3000);
  };

  // Dynamic drink options representing the exact visual layout card decks in the screenshot
  const drinkData = {
    classic: [
      { name: "Cappuccino", desc: "Velvety espresso with dense microfoam head and cocoa dusting.", price: 3.50, vol: "250ml", img: HERO_COLLAGE_IMG },
      { name: "Double Espresso", desc: "Double shot of our signature roasted house-blend. Bold & aromatic.", price: 2.60, vol: "50ml", img: HERO_COLLAGE_IMG },
      { name: "Americano", desc: "Clean espresso shots cut with purified hot water. Balanced and rich.", price: 2.90, vol: "180ml", img: HERO_COLLAGE_IMG },
      { name: "Flat White", desc: "Double shot of espresso topped with thin creamy milk layer.", price: 3.40, vol: "200ml", img: HERO_COLLAGE_IMG }
    ],
    raf: [
      { name: "Pistachio Raf", desc: "Lush espresso steamed with fresh pistachio butter and vanilla sugar.", price: 4.20, vol: "350ml", img: HERO_COLLAGE_IMG },
      { name: "Lavender Raf", desc: "Infused with local lavender oil distillate and sweet raw honey.", price: 4.10, vol: "350ml", img: HERO_COLLAGE_IMG },
      { name: "Citrus Raf", desc: "Steamed morning milk hint of fresh sweet orange oil.", price: 4.00, vol: "300ml", img: HERO_COLLAGE_IMG },
      { name: "Hot Cocoa", desc: "Melted dark cacao beans topped with handmade sweet marshmallow.", price: 3.90, vol: "250ml", img: HERO_COLLAGE_IMG }
    ],
    signature: [
      { name: "Lark Session IPA", desc: "Brewed on-site with dry-hopped citra. Fresh, citrusy & light.", price: 4.80, vol: "Pint", img: BREWERY_IMG },
      { name: "Station Helles", desc: "Crisp, clean traditional German style lager. 15m grain transit.", price: 4.50, vol: "Pint", img: BREWERY_IMG },
      { name: "Alarm Bell Oatmeal Stout", desc: "Dark velvety stout in homage to 1903 Edwardian firefighters.", price: 5.00, vol: "Pint", img: BREWERY_IMG },
      { name: "Wild Apple Cider", desc: "Fermented using ambient orchard yeasts. Sharp, sparkling and bold.", price: 4.60, vol: "Pint", img: BREWERY_IMG }
    ],
    cold: [
      { name: "Cold Brew Tonic", desc: "Chilled slow-drip coffee paired with premium light tonic.", price: 3.80, vol: "330ml", img: HERO_COLLAGE_IMG },
      { name: "Raspberry Sour", desc: "Mouth-watering kettle sour brewed with organic raspberries.", price: 4.90, vol: "Glass", img: BREWERY_IMG },
      { name: "Iced Caramel Latte", desc: "Sweet locally sourced caramel syrup with espresso and ice.", price: 3.70, vol: "400ml", img: HERO_COLLAGE_IMG },
      { name: "Cold Orange Matcha", desc: "Premium grade stoneground Japanese matcha over fresh juice.", price: 4.50, vol: "300ml", img: HERO_COLLAGE_IMG }
    ]
  };

  return (
    <div id="applet-viewport" className="min-h-screen bg-[#130E0B] text-[#E6DCD2] font-sans selection:bg-[#8C6246]/50 selection:text-white p-2 sm:p-4 md:p-6 transition-all duration-300">
      
      {/* Outer Border Frame (Screenshot aesthetic - elegant thin double frame border around the viewport content) */}
      <div className="max-w-[1200px] mx-auto border-2 border-[#3A2A1E] rounded-[32px] p-2 md:p-4 bg-[#1E140F]/90 overflow-hidden relative shadow-2xl">
        
        {/* Closed warning indicator */}
        {!activeDaySchedule.isOpen && (
          <div id="closed-ticker" className="bg-[#8B1E1E] text-white text-center py-2 px-4 text-xs font-medium tracking-tight rounded-xl mb-4 flex items-center justify-center gap-2 animate-pulse">
            <ShieldAlert className="w-4 h-4 text-yellow-300 shrink-0" />
            <span>The Old Fire Station is currently closed ({activeDaySchedule.dayName}). Feel free to pre-order for collection on open days!</span>
          </div>
        )}

        {/* ==================== 1. NAVIGATION HEADER ==================== */}
        <header className="mb-6">
          <div className="border border-[#3A2A1E] rounded-3xl p-3 md:p-4 bg-[#130E0B]/80 backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Left Nav menu items */}
            <nav className="flex items-center gap-6 text-[11px] md:text-sm font-semibold tracking-wider font-display uppercase text-[#C3B5A9] hover:text-white transition-all">
              <button onClick={() => { setActiveTab("bakery"); setIsOpenSourdoughDrawer(true); }} className="hover:text-[#EAE1D8] transition-colors relative group py-1">
                <span>Menu selection</span>
                <span className="block text-[8px] uppercase tracking-normal opacity-60 text-[#a89689]">Preorder catalog</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#8C6246] group-hover:w-full transition-all duration-300" />
              </button>
              <button onClick={() => { setActiveTab("bakery"); }} className="hover:text-[#EAE1D8] transition-colors relative group py-1">
                <span>Story &amp; Ethos</span>
                <span className="block text-[8px] uppercase tracking-normal opacity-60 text-[#a89689]">Our Heritage</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#8C6246] group-hover:w-full transition-all duration-300" />
              </button>
              <button onClick={() => setIsOpenTimeDrawer(true)} className="hover:text-[#EAE1D8] transition-colors relative group py-1 text-amber-400">
                <span>⏰ Simulation &amp; Hours</span>
                <span className="block text-[8px] uppercase tracking-normal opacity-60 text-[#a89689]">Time Travel</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-400 group-hover:w-full transition-all duration-300" />
              </button>
            </nav>

            {/* Central Badge Logo */}
            <div className="flex flex-col items-center group cursor-pointer" onClick={() => setActiveTab("bakery")}>
              <div className="border-2 border-[#8C6246] px-5 py-2.5 rounded-full bg-[#241710] flex flex-col items-center shadow-lg hover:border-white transition-all transform hover:scale-105 duration-300">
                <span className="text-lg md:text-2xl font-black font-display tracking-[0.15em] text-[#EAE1D8] uppercase">
                  BEAN <span className="text-[#8C6246] font-normal">&amp;</span> CUP
                </span>
                <span className="text-[8px] tracking-[0.3em] font-mono text-stone-400 font-bold uppercase mt-0.5">
                  THE OLD FIRE STATION
                </span>
              </div>
            </div>

            {/* Right Nav menu items */}
            <div className="flex items-center gap-6">
              <nav className="flex items-center gap-6 text-[11px] md:text-sm font-semibold tracking-wider font-display uppercase text-[#C3B5A9] hover:text-white transition-all">
                <button onClick={() => setIsOpenDogDrawer(true)} className="hover:text-[#EAE1D8] transition-colors relative group py-1">
                  <span>Contact &amp; Map</span>
                  <span className="block text-[8px] uppercase tracking-normal opacity-60 text-[#a89689]">Pups &amp; Location</span>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#8C6246] group-hover:w-full transition-all duration-300" />
                </button>
                <button onClick={() => setIsOpenEcoDrawer(true)} className="hover:text-[#EAE1D8] transition-colors relative group py-1">
                  <span>Eco Ledger</span>
                  <span className="block text-[8px] uppercase tracking-normal opacity-60 text-[#a89689]">Sustainable Green</span>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#8C6246] group-hover:w-full transition-all duration-300" />
                </button>
              </nav>

              {/* Location indication dot */}
              <button 
                onClick={() => setIsOpenDogDrawer(true)} 
                className="w-10 h-10 rounded-full border border-[#3A2A1E] bg-[#1E140F] flex items-center justify-center text-[#E6DCD2] hover:bg-[#8C6246] hover:text-white transition-all shadow-md active:scale-95"
                title="Salford University Peel Park location map"
              >
                <MapPin className="w-5 h-5" />
              </button>
            </div>

          </div>
        </header>

        {/* ==================== 2. ELEGANT HERO SECTION ==================== */}
        <section className="relative rounded-3xl overflow-hidden min-h-[480px] border border-[#3A2A1E] mb-8 flex items-center justify-center p-6 bg-stone-950">
          
          {/* Hero Collage Image Layer */}
          <div className="absolute inset-0 z-0">
            <img
              src={HERO_COLLAGE_IMG}
              alt="Artisan coffee top view table flat-lay collage sourdough croissant bread cups of tea breakfast"
              className="w-full h-full object-cover opacity-45 filter saturate-[80%] hover:scale-105 transition-all duration-[8000ms]"
              referrerPolicy="no-referrer"
            />
            {/* Mocha darkness gradient overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#130E0B] via-[#130E0b]/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50" />
          </div>

          {/* Floating Hero Card with classic serif Russian and English calligraphy */}
          <div className="relative z-10 max-w-xl text-center px-4">
            
            {/* Mini active hour indicator bubble */}
            <div className="inline-flex items-center gap-2 bg-[#1E140F]/90 border border-[#8C6246]/60 px-3 py-1.5 rounded-full text-[10px] font-mono font-bold tracking-widest text-[#E6DCD2] uppercase mb-6 shadow-xl backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Simulated Time: {activeDaySchedule.dayName} at {simulatedHour}:00 {simulatedHour >= 12 ? 'PM' : 'AM'}</span>
            </div>

            <div className="bg-[#EAE1D8] text-[#3a2012] p-8 md:p-12 rounded-[28px] shadow-2xl border-4 border-[#1E140F] relative">
              {/* Outer decorative corners */}
              <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[#8C6246]/40" />
              <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[#8C6246]/40" />
              <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[#8C6246]/40" />
              <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[#8C6246]/40" />

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-[0.05em] leading-[1.1] font-display uppercase">
                TASTE THE PERFECT ROAST
              </h2>
              
              <div className="w-16 h-[1px] bg-[#8C6246] mx-auto my-5 opacity-40" />
              
              <p className="text-sm md:text-md uppercase tracking-[0.2em] font-medium leading-relaxed font-sans text-[#4A3222] text-center">
                Artisan Roasting. Perfect Balance. Cozy space.
              </p>
              
              <p className="text-xs text-stone-600 mt-4 leading-relaxed font-sans normal-case max-w-sm mx-auto">
                Salford's historic red brick firehouse transformed into an on-site Microbrewery, Wild Sourdough Oven, and Speciality Espresso Bar.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center items-center">
                <button 
                  onClick={() => setIsOpenSourdoughDrawer(true)} 
                  className="w-full sm:w-auto px-6 py-3 bg-[#3A2412] hover:bg-[#8C6246] text-white rounded-full font-bold text-xs tracking-wider uppercase transition-all shadow-md flex items-center justify-center gap-2 group"
                >
                  <ShoppingBag className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span>PREORDER SOURDOUGH BASKET</span>
                </button>
                <button 
                  onClick={() => setIsOpenTimeDrawer(true)} 
                  className="w-full sm:w-auto px-6 py-3 border border-[#3A2412]/30 hover:border-[#3A2412] text-[#3A2412] rounded-full font-bold text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-1.5"
                >
                  <Sliders className="w-4 h-4 text-[#8C6246]" />
                  <span>TIME SLIDER</span>
                </button>
              </div>

            </div>

          </div>
        </section>

        {/* ==================== 3. CHOOSE/FEATURE SPECIAL BADGES ==================== */}
        <section className="bg-[#130E0B] border border-[#2D1F17] rounded-3xl p-6 mb-8 text-center">
          
          <h3 className="text-xs tracking-[0.4em] font-semibold text-[#8C6246] font-sans uppercase mb-6">
            WHAT MAKES US SPECIAL
          </h3>

          {/* Row of 4 gorgeous circular icon buttons identical to screenshot */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            
            {/* Badge 1: Sourdough yeast */}
            <button 
              onClick={() => { setActiveTab("bakery"); setIsOpenSourdoughDrawer(true); }}
              className="flex flex-col items-center group focus:outline-none"
            >
              <div className="w-20 h-20 rounded-full border-2 border-dashed border-[#8C6246] hover:border-white p-1 transition-all duration-300 transform group-hover:scale-105 bg-[#1C130E]">
                <div className="w-full h-full rounded-full bg-[#2A1D15] hover:bg-[#8C6246] flex items-center justify-center text-[#EAE1D8] transition-colors shadow-inner">
                  <Coffee className="w-8 h-8 text-[#E6DCD2] group-hover:text-white" />
                </div>
              </div>
              <span className="text-xs font-bold tracking-wider uppercase text-[#E6DCD2] group-hover:text-[#8C6246] transition-colors mt-3">
                Wild Starters
              </span>
              <span className="text-[9px] text-[#A89282] font-mono mt-0.5">
                Wild yeast preorder
              </span>
            </button>

            {/* Badge 2: Local farm leaf */}
            <button 
              onClick={() => { setActiveTab("ecology"); setIsOpenEcoDrawer(true); }}
              className="flex flex-col items-center group focus:outline-none"
            >
              <div className="w-20 h-20 rounded-full border-2 border-dashed border-[#8C6246] hover:border-white p-1 transition-all duration-300 transform group-hover:scale-105 bg-[#1C130E]">
                <div className="w-full h-full rounded-full bg-[#2A1D15] hover:bg-[#8C6246] flex items-center justify-center text-[#EAE1D8] transition-colors shadow-inner">
                  <Leaf className="w-8 h-8 text-[#E6DCD2] group-hover:text-white" />
                </div>
              </div>
              <span className="text-xs font-bold tracking-wider uppercase text-[#E6DCD2] group-hover:text-[#8C6246] transition-colors mt-3">
                Fresh Flour
              </span>
              <span className="text-[9px] text-[#A89282] font-mono mt-0.5">
                Local sourcing CO2 ledger
              </span>
            </button>

            {/* Badge 3: Cozy fireplace */}
            <button 
              onClick={() => { setActiveTab("dogs"); setIsOpenDogDrawer(true); }}
              className="flex flex-col items-center group focus:outline-none"
            >
              <div className="w-20 h-20 rounded-full border-2 border-dashed border-[#8C6246] hover:border-white p-1 transition-all duration-300 transform group-hover:scale-105 bg-[#1C130E]">
                <div className="w-full h-full rounded-full bg-[#2A1D15] hover:bg-[#8C6246] flex items-center justify-center text-[#EAE1D8] transition-colors shadow-inner">
                  <Utensils className="w-8 h-8 text-[#E6DCD2] group-hover:text-white" />
                </div>
              </div>
              <span className="text-xs font-bold tracking-wider uppercase text-[#E6DCD2] group-hover:text-[#8C6246] transition-colors mt-3">
                Cozy Lounge
              </span>
              <span className="text-[9px] text-[#A89282] font-mono mt-0.5">
                Dog-friendly hearth
              </span>
            </button>

            {/* Badge 4: Timer fast baking */}
            <button 
              onClick={() => setIsOpenTimeDrawer(true)}
              className="flex flex-col items-center group focus:outline-none"
            >
              <div className="w-20 h-20 rounded-full border-2 border-dashed border-[#8C6246] hover:border-white p-1 transition-all duration-300 transform group-hover:scale-105 bg-[#1C130E]">
                <div className="w-full h-full rounded-full bg-[#2A1D15] hover:bg-[#8C6246] flex items-center justify-center text-[#EAE1D8] transition-colors shadow-inner">
                  <Clock className="w-8 h-8 text-[#E6DCD2] group-hover:text-white" />
                </div>
              </div>
              <span className="text-xs font-bold tracking-wider uppercase text-[#E6DCD2] group-hover:text-[#8C6246] transition-colors mt-3">
                Dawn bakes
              </span>
              <span className="text-[9px] text-[#A89282] font-mono mt-0.5">
                Simulated stock clock
              </span>
            </button>

          </div>
        </section>

        {/* ==================== 4. CHECKERBOARD GALLERY GRID ("OUR SEASONAL FRESH ARRIVALS") ==================== */}
        <section className="mb-12">
          <div className="text-center mb-8">
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] font-mono text-amber-500">Curates Seasonal Releases</span>
            <h3 className="text-3xl md:text-4xl font-light italic font-display text-[#EAE1D8] uppercase mt-1">
              OUR SEASONAL FRESH ARRIVALS
            </h3>
            <div className="w-32 h-[1px] bg-[#3A2A1E] mx-auto mt-2" />
          </div>

          {/* Checkerboard layout perfectly aligning images with beige text box descriptions */}
          <div className="grid grid-cols-1 md:grid-cols-3 border border-[#3A2A1E] rounded-3xl overflow-hidden">
            
            {/* Row 1: Left Card = image zoom with heart latte coffee */}
            <div className="relative min-h-[220px] bg-stone-900 group overflow-hidden">
              <img 
                src={HERO_COLLAGE_IMG} 
                alt="Heart latte art cappuccino" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-[#3A2412]/30 group-hover:bg-transparent transition-all" />
              <span className="absolute top-4 left-4 bg-[#8C6246] text-white text-[9px] uppercase font-bold font-mono py-1 px-2.5 rounded-full">
                Latte Craft
              </span>
            </div>

            {/* Row 1: Middle Card = beige cream descriptive card */}
            <div className="bg-[#EAE1D8] text-[#3a2012] p-8 flex flex-col justify-center text-left relative">
              <span className="text-[9px] uppercase tracking-wider font-mono text-stone-500 font-bold">New Bun Release</span>
              <h4 className="text-xl md:text-2xl font-bold font-display uppercase tracking-wide text-[#3A2412] mt-1">
                SPECIAL PISTACHIO CROWN
              </h4>
              <p className="text-xs text-stone-700 leading-relaxed font-sans mt-3">
                A gorgeous 36-hour slow fermented laminated pastry dough twisted with organic ground green pistachios and glazed with sweet wild blossom orange syrup. Golden and baked crisp at 6 AM.
              </p>
              <button 
                onClick={() => addToBasket("Pistachio Custard Bun", 3.80)}
                className="mt-5 w-fit px-4 py-2 bg-[#3A2412] hover:bg-[#8C6246] text-white rounded-full font-bold text-[10px] tracking-wider uppercase transition-all"
              >
                + ADD TO PREORDER • £3.80
              </button>
            </div>

            {/* Row 1: Right Card = image detail */}
            <div className="relative min-h-[220px] bg-stone-900 overflow-hidden group">
              <img 
                src={PASTRY_DETAIL_IMG} 
                alt="Flaky croissant rolls side display" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-[#3A2412]/25 group-hover:bg-transparent transition-all" />
              <span className="absolute top-4 left-4 bg-emerald-700 text-white text-[9px] uppercase font-bold font-mono py-1 px-2.5 rounded-full">
                Fresh out of Clay Oven
              </span>
            </div>

            {/* Row 2: Left Card = dark brown card description */}
            <div className="bg-[#2D1F17] text-[#E6DCD2] p-8 flex flex-col justify-center text-left relative">
              <span className="text-[9px] uppercase tracking-wider font-mono text-amber-500">Lark Hill Specialty</span>
              <h4 className="text-xl md:text-2xl font-bold font-display uppercase tracking-wide mt-1">
                VELVETY ESPRESSO OATMEAL STOUT
              </h4>
              <p className="text-xs text-[#C3B5A9] leading-relaxed font-sans mt-3">
                A rich espresso oatmeal stout brewed precisely 15 meters from the table. Conditioned on whole Belgian dark chocolate nibs and sweet roasted barley. Smooth, creamy, and velvety.
              </p>
              <button 
                onClick={() => addToBasket("Alarm Bell Oatmeal Stout Pint", 5.00)}
                className="mt-5 w-fit px-4 py-2 bg-[#8C6246] hover:bg-white hover:text-[#1E140F] text-white rounded-full font-bold text-[10px] tracking-wider uppercase transition-all"
              >
                + ADD TAP TO ORDER • £5.00
              </button>
            </div>

            {/* Row 2: Middle Card = image display */}
            <div className="relative min-h-[220px] bg-stone-900 overflow-hidden group">
              <img 
                src={HISTORIC_INTERIOR_IMG} 
                alt="The brewery equipment inside Edwardian brick wall" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-[#3A2412]/40 group-hover:bg-transparent transition-all" />
              <span className="absolute top-4 left-4 bg-[#8B1E1E] text-white text-[9px] uppercase font-bold font-mono py-1 px-2.5 rounded-full">
                1903 Engine Bay Brews
              </span>
            </div>

            {/* Row 2: Right Card = dark brown description */}
            <div className="bg-[#1C130E] text-[#E6DCD2] p-8 flex flex-col justify-center text-left relative border-t md:border-t-0 md:border-l border-[#3A2A1E]">
              <span className="text-[9px] uppercase tracking-wider font-mono text-amber-500">The Sourdough Craft</span>
              <h4 className="text-xl md:text-2xl font-bold font-display uppercase tracking-wide mt-1">
                CLASSIC WILD WHEAT LOAF
              </h4>
              <p className="text-xs text-[#C3B5A9] leading-relaxed font-sans mt-3">
                Our signature daily crown loaf. 36 hours slow hydration wild yeast starter. Extremely thick, crunchy roasted dark crust and a moist, deeply sourdough custard interior.
              </p>
              <button 
                onClick={() => addToBasket("Classic Country Sourdough Loaf", 4.50)}
                className="mt-5 w-fit px-4 py-2 bg-[#8C6246] hover:bg-white hover:text-[#1E140F] text-white rounded-full font-bold text-[10px] tracking-wider uppercase transition-all"
              >
                + PREORDER LOAF • £4.50
              </button>
            </div>

          </div>

          <div className="text-center mt-6">
            <button 
              onClick={() => { setActiveTab("bakery"); setIsOpenSourdoughDrawer(true); }}
              className="px-8 py-3 bg-[#8C6246] hover:bg-[#A97E61] text-[#1E140F] hover:text-white font-bold text-xs tracking-wider uppercase rounded-full transition-all shadow-md"
            >
              View Entire Preorder Menu
            </button>
          </div>
        </section>

        {/* ==================== 5. ANNOTATED ARTISAN PASTRIES GALLERY ("WE BAKE FROM SCRATCH DAILY") ==================== */}
        <section className="bg-[#1E140F] border border-[#3A2A1E] rounded-3xl p-6 md:p-8 mb-12 relative overflow-hidden">
          
          {/* Subtle circular grid coordinates in background to reflect draft plan aesthetic in the screenshot */}
          <div className="absolute inset-0 bg-[radial-gradient(#8c6246_1px,transparent_1px)] [background-size:16px_16px] opacity-10" />

          <div className="text-center mb-8 relative z-10">
            <span className="text-[10px] uppercase font-bold tracking-[0.25em] font-mono text-amber-500">Handcrafted Daily On Peeldecks</span>
            <h3 className="text-3xl md:text-4xl font-light italic font-display text-[#EAE1D8] uppercase mt-1">
              WE BAKE FROM SCRATCH DAILY
            </h3>
            <p className="text-xs text-[#A89282] max-w-xl mx-auto mt-2">
              Our master bakers arrive at 3:00 AM on Peel Park Campus to hand-blend organic flour with 120-year old sourdough starter cultures.
            </p>
          </div>

          {/* Large display titles with curve leader lines linking to the active detail image */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Display list column (Left) */}
            <div className="lg:col-span-7 space-y-8">
              
              {/* Item 1 */}
              <div 
                className="group cursor-pointer border border-[#8C6246]/20 hover:border-[#8C6246] p-4 md:p-5 rounded-2xl bg-[#130E0B]/60 transition-all transform hover:translate-x-2"
                onClick={() => addToBasket("Classic Flaky French Croissant", 3.20)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="text-2xl md:text-3xl font-display font-light text-[#EAE1D8] group-hover:text-amber-400 uppercase tracking-wider transition-colors">
                      FRENCH CROISSANT
                    </span>
                    <span className="text-xs text-[#8C6246] font-mono">£3.20</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#8C6246] group-hover:text-white transition-colors" />
                </div>
                {/* Pointer lines resembling the original screenshot annotation design */}
                <div className="mt-2 text-xs text-[#A89282] uppercase tracking-normal flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span>Buttery croissant filled with rich Belgian chocolate and roasted almond frangipane</span>
                </div>
              </div>

              {/* Item 2 */}
              <div 
                className="group cursor-pointer border border-[#8C6246]/20 hover:border-[#8C6246] p-4 md:p-5 rounded-2xl bg-[#130E0B]/60 transition-all transform hover:translate-x-2"
                onClick={() => addToBasket("Salford Sourdough Cinnamon Scroll", 3.50)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="text-2xl md:text-3xl font-display font-light text-[#EAE1D8] group-hover:text-amber-400 uppercase tracking-wider transition-colors">
                      CINNAMON SCROLL
                    </span>
                    <span className="text-xs text-[#8C6246] font-mono">£3.50</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#8C6246] group-hover:text-white transition-colors" />
                </div>
                <div className="mt-2 text-xs text-[#A89282] uppercase tracking-normal flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span>Cinnamon scroll made from slow-rise yeast dough with rich buttercream and Ceylon cinnamon</span>
                </div>
              </div>

              {/* Item 3 */}
              <div 
                className="group cursor-pointer border border-[#8C6246]/20 hover:border-[#8C6246] p-4 md:p-5 rounded-2xl bg-[#130E0B]/60 transition-all transform hover:translate-x-2"
                onClick={() => addToBasket("Traditional Orange Cardamom Crown", 3.40)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="text-2xl md:text-3xl font-display font-light text-[#EAE1D8] group-hover:text-amber-400 uppercase tracking-wider transition-colors">
                      CARDAMOM CROWN
                    </span>
                    <span className="text-xs text-[#8C6246] font-mono">£3.40</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#8C6246] group-hover:text-white transition-colors" />
                </div>
                <div className="mt-2 text-xs text-[#A89282] uppercase tracking-normal flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span>Traditional Swedish bun seasoned with ground cardamom and glazed with pearl sugar</span>
                </div>
              </div>

            </div>

            {/* Showcase detail photo column with annotated drafting orbit (Right) */}
            <div className="lg:col-span-5 relative flex items-center justify-center p-4">
              <div className="relative border-4 border-[#3A2A1E] rounded-[36px] overflow-hidden bg-stone-950 shadow-2xl p-2 w-full max-w-sm">
                
                {/* Real-time decorative circle vectors */}
                <svg className="absolute inset-0 z-10 w-full h-full pointer-events-none opacity-40" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="44" fill="none" stroke="#E6DCD2" strokeWidth="0.25" strokeDasharray="3 3" />
                  <circle cx="50" cy="50" r="30" fill="none" stroke="#8C6246" strokeWidth="0.2" />
                  <path d="M 10 50 L 90 50 M 50 10 L 50 90" stroke="#8C6246" strokeWidth="0.1" />
                </svg>
                
                <div className="rounded-[28px] overflow-hidden aspect-[4/3] bg-amber-950 relative">
                  <img
                    src={PASTRY_DETAIL_IMG}
                    alt="Shiny glazed organic croissant bun photography detail"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 z-20">
                    <span className="text-[9px] uppercase font-bold tracking-widest font-mono text-[#F4EFEA] bg-[#2D1F17]/90 px-2 py-1 rounded border border-[#8C6246]/50">
                      Live batch camera
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </section>

        {/* ==================== 6. THE INTUITIVE DRINK TAPBOARD ("DESIGN YOUR IDEAL BEVERAGE FLIGHT") ==================== */}
        <section className="bg-[#1C130E] border border-[#2D1F17] rounded-[32px] p-6 md:p-8 mb-8">
          
          <div className="text-center mb-8">
            <span className="text-[10px] uppercase font-bold tracking-[0.3em] font-mono text-[#8C6246]">The Ultimate Tap &amp; Espresso List</span>
            <h3 className="text-3xl md:text-4xl font-light font-display text-[#EAE1D8] uppercase mt-1">
              DESIGN YOUR IDEAL BEVERAGE FLIGHT
            </h3>
            <p className="text-xs text-stone-400 mt-2 max-w-xl mx-auto">
              Select classic espresso configurations or explore Lark Hill microbrew pale ales and stouts poured fresh from the tanks.
            </p>
          </div>

          {/* Segmented Category Selector Tabs directly analogous to the screenshot buttons */}
          <div className="flex flex-wrap justify-center items-center gap-2 border-b border-[#2D1F17] pb-6 mb-8">
            {[
              { id: "classic", label: "Classic Brews", sub: "Classic Coffee", count: "4 items" },
              { id: "raf", label: "Sweet Signatures", sub: "Signature Sweet", count: "4 items" },
              { id: "signature", label: "Lark Hill Taps", sub: "Brewery Drafts", count: "On-site" },
              { id: "cold", label: "Cold Brews & Sours", sub: "Cold Brew & Sours", count: "Premium" },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCurrentDrinkCategory(cat.id as any)}
                className={`px-5 py-3 rounded-2xl text-left border transition-all flex-1 min-w-[130px] sm:flex-initial ${
                  currentDrinkCategory === cat.id
                    ? "bg-[#EAE1D8] border-white text-[#1E140F] shadow-lg scale-105"
                    : "bg-[#130E0B] border-[#2D1F17] text-[#C3B5A9] hover:bg-[#201712]"
                }`}
              >
                <div className="font-bold text-xs sm:text-sm tracking-tight">{cat.label}</div>
                <div className="flex items-center justify-between gap-2 mt-1">
                  <span className={`text-[9px] ${currentDrinkCategory === cat.id ? "text-stone-700" : "text-stone-500"}`}>{cat.sub}</span>
                  <span className={`text-[8px] font-mono px-1 py-0.2 rounded ${currentDrinkCategory === cat.id ? "bg-stone-300 text-stone-900" : "bg-stone-900 text-amber-500"}`}>{cat.count}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Active category card deck display (4 gorgeous vertical cards) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {drinkData[currentDrinkCategory].map((drink, i) => (
              <div 
                key={i} 
                className="bg-[#130E0B]/90 border border-[#2D1F17] rounded-3xl p-4 flex flex-col justify-between hover:border-[#8C6246]/80 transition-all duration-300 relative group"
              >
                {/* Inside Image Thumbnail */}
                <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-stone-900 mb-4 relative">
                  <img 
                    src={drink.img} 
                    alt={drink.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-2 right-2 bg-black/85 text-amber-400 text-[10px] font-mono px-2 py-0.5 rounded-full font-bold">
                    {drink.vol}
                  </div>
                </div>

                <div className="text-left space-y-1">
                  <h4 className="text-sm font-bold tracking-tight text-[#EAE1D8] uppercase font-display select-none">
                    {drink.name}
                  </h4>
                  <p className="text-[11px] text-[#A89282] line-clamp-3 leading-relaxed">
                    {drink.desc}
                  </p>
                </div>

                {/* Selection Footer Card and preorder action */}
                <div className="flex items-center justify-between border-t border-[#2D1F17] pt-3 mt-4">
                  <span className="text-xs font-mono font-bold text-white">
                    £{drink.price.toFixed(2)}
                  </span>
                  
                  <button
                    onClick={() => addToBasket(drink.name, drink.price)}
                    className="w-8 h-8 rounded-full bg-[#8C6246] hover:bg-[#EAE1D8] hover:text-[#1E140F] text-white flex items-center justify-center transition-all cursor-pointer active:scale-90"
                    title="Add this item to preorder selection list"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </section>

        {/* ========================================================================= */}
        {/* ==================== HIGH COMPLEXITY INTERACTIVE CORNER ==================== */}
        {/* ========================================================================= */}
        <section className="bg-stone-950 border-4 border-dashed border-[#8C6246]/40 rounded-[32px] p-6 text-left my-8 relative overflow-hidden">
          
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#8C6246]/10 rounded-full blur-3xl" />
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#8C6246] font-mono">Simulate &amp; Pre-order Dashboard</span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight font-display mt-0.5">
                INTERACTIVE VENUE CONTROL CHEST
              </h2>
              <p className="text-xs text-stone-400 mt-1">
                Customize parameters that dynamically modify the venue's live stocks, calculate carbon-savings and register firehouse puppies!
              </p>
            </div>
            
            {/* Master control tabs */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: "bakery", label: "🥐 Preorders & Stock" },
                { id: "brewery", label: "🍻 Flight Simulator" },
                { id: "ecology", label: "🌱 Spent-Grain Eco" },
                { id: "dogs", label: "🐕 Puppy Register" },
              ].map((btn) => (
                <button
                  key={btn.id}
                  onClick={() => setActiveTab(btn.id as any)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    activeTab === btn.id
                      ? "bg-[#EAE1D8] text-stone-950"
                      : "bg-[#2A1D15] text-stone-300 hover:bg-[#3E2C22]"
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#1E140F] border border-[#3A2A1E] rounded-2xl p-4 md:p-6 transition-all">
            {activeTab === "bakery" && (
              <div className="space-y-6">
                <div className="bg-[#130E0B] p-4 rounded-xl border border-[#3A2A1E] flex items-center justify-between flex-wrap gap-4">
                  <div className="text-left">
                    <span className="text-[10px] uppercase font-mono text-amber-500 font-bold block">Current Simulation Time</span>
                    <span className="text-sm font-bold text-white block">
                      {activeDaySchedule.dayName} {simulatedHour}:00 {simulatedHour >= 12 ? 'PM' : 'AM'} 
                      {activeDaySchedule.isOpen ? ' (Open)' : ' (Closed to Rest Yeast)'}
                    </span>
                    <p className="text-[10px] text-stone-400">Stock counts deplete automatically as time passes evening twilight!</p>
                  </div>
                  <button 
                    onClick={() => setIsOpenTimeDrawer(true)}
                    className="px-4 py-2 bg-[#8C6246] hover:bg-white hover:text-stone-900 rounded-lg text-xs font-bold tracking-wider uppercase transition-all flex items-center gap-1.5"
                  >
                    <Sliders className="w-4 h-4" />
                    <span>ADJUST SIMULATION TIME</span>
                  </button>
                </div>

                <BakeryCounter simulatedHour={simulatedHour} featuredImg={SOURDOUGH_IMG} />
              </div>
            )}

            {activeTab === "brewery" && (
              <BreweryBoard simulatedHour={simulatedHour} featuredImg={BREWERY_IMG} />
            )}

            {activeTab === "ecology" && (
              <EcoCalculator />
            )}

            {activeTab === "dogs" && (
              <DogBoard />
            )}
          </div>

        </section>

        {/* ========================================================================= */}
        {/* ===================== SIDE MODALS / SLIDING DRAWERS ===================== */}
        {/* ========================================================================= */}
        
        {/* 1. SOURDOUGH BASKET PRE-ORDER PANEL */}
        <AnimatePresence>
          {isOpenSourdoughDrawer && (
            <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
              
              {/* Backing Cover */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsOpenSourdoughDrawer(false)}
                className="absolute inset-0 bg-black/80" 
              />
              
              {/* Sliding Cart Chest */}
              <motion.div 
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 180 }}
                className="relative w-full max-w-md bg-[#1E140F] border-l border-[#3A2A1E] h-full flex flex-col justify-between shadow-2xl p-6 overflow-y-auto text-left"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-[#3A2A1E] mb-6">
                    <div className="flex items-center gap-2">
                      <ShoppingBag className="w-5 h-5 text-amber-500" />
                      <h4 className="text-lg font-bold font-display uppercase tracking-widest text-[#E6DCD2]">
                        Preorder Basket
                      </h4>
                    </div>
                    <button 
                      onClick={() => setIsOpenSourdoughDrawer(false)}
                      className="p-1 rounded-full bg-stone-900 text-stone-400 hover:text-white transition-all cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {basket.length === 0 ? (
                    <div className="text-center py-16 space-y-4">
                      <div className="w-16 h-16 rounded-full bg-stone-900 flex items-center justify-center mx-auto text-stone-500">
                        🍪
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#E6DCD2]">Your preorder list is currently empty</p>
                        <p className="text-xs text-stone-500 mt-1">Select freshly baked sourdough, pastries, or Lark Hill Taps above to begin.</p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <span className="text-[10px] uppercase font-mono tracking-widest text-amber-500">Items Selected</span>
                      <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                        {basket.map((item, index) => (
                          <div key={index} className="flex items-center justify-between bg-[#130E0B] p-3 rounded-xl border border-[#3A2A1E] text-xs">
                            <div>
                              <p className="font-bold text-white">{item.name}</p>
                              <p className="text-[#A89282] mt-0.5">Quantity: {item.quantity} × £{item.price.toFixed(2)}</p>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="font-mono font-bold text-emerald-400">£{(item.price * item.quantity).toFixed(2)}</span>
                              <button 
                                onClick={() => setBasket(basket.filter((_, i) => i !== index))}
                                className="text-red-400 hover:text-red-300 transition-colors cursor-pointer"
                                title="Remove item"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Total details card */}
                      <div className="border-t border-dashed border-[#3A2A1E] pt-4 mt-6">
                        <div className="flex justify-between items-center text-sm font-bold text-white">
                          <span>Preorder Subtotal</span>
                          <span className="text-xl text-amber-400 font-mono">
                            £{basket.reduce((acc, current) => acc + (current.price * current.quantity), 0).toFixed(2)}
                          </span>
                        </div>
                        <p className="text-[10px] text-stone-400 mt-1">Collection available tomorrow between 08:30 AM and 04:00 PM on Peeldecks.</p>
                      </div>

                      {/* Fill detail form */}
                      <div className="mt-6 pt-6 border-t border-[#3A2A1E] space-y-4">
                        <span className="text-[10px] uppercase font-mono tracking-widest text-amber-500">Reserve Details</span>
                        <div className="space-y-3">
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider font-bold text-stone-400 mb-1">Your Name</label>
                            <input 
                              type="text" 
                              placeholder="e.g. Professor Peel" 
                              className="w-full bg-[#130E0B] border border-[#3A2A1E] rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#8C6246] text-white" 
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider font-bold text-stone-400 mb-1">Mobile Contact</label>
                            <input 
                              type="text" 
                              placeholder="e.g. +44 7123 456789" 
                              className="w-full bg-[#130E0B] border border-[#3A2A1E] rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#8C6246] text-white" 
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                </div>

                <div className="pt-6 border-t border-[#3A2A1E] mt-6 gap-3 flex flex-col">
                  {basket.length > 0 && (
                    <button 
                      onClick={() => {
                        setBasket([]);
                        setIsOpenSourdoughDrawer(false);
                        alert("Preorder submitted successfully! We've reserved your items and look forward to your visit. See you in Salford!");
                      }}
                      className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 transition-colors text-white font-bold text-xs tracking-wider uppercase rounded-xl flex items-center justify-center gap-2 shadow-lg"
                    >
                      <Check className="w-4 h-4" />
                      <span>SUBMIT SECURE RESERVATION</span>
                    </button>
                  )}
                  <button 
                    onClick={() => setIsOpenSourdoughDrawer(false)}
                    className="w-full py-2.5 bg-stone-900 hover:bg-stone-850 text-stone-300 hover:text-white rounded-xl text-xs font-bold uppercase transition-all tracking-wider text-center border border-[#3a2012]/30"
                  >
                    Return to Page
                  </button>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* 2. DYNAMIC TIME TRAVEL MODULE PANEL */}
        <AnimatePresence>
          {isOpenTimeDrawer && (
            <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
              
              {/* Backing Cover */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsOpenTimeDrawer(false)}
                className="absolute inset-0 bg-black/90" 
              />
              
              {/* Central Time Traveler Dialog */}
              <motion.div 
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="relative bg-[#1E140F] border-2 border-[#8C6246]/60 w-full max-w-lg rounded-3xl p-6 shadow-2xl text-left z-10"
              >
                <div className="flex items-center justify-between pb-3 border-b border-[#3A2A1E] mb-6">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-amber-500" />
                    <h4 className="text-md font-bold font-display uppercase tracking-widest text-[#E6DCD2]">
                      Time Travel stock Simulator
                    </h4>
                  </div>
                  <button 
                    onClick={() => setIsOpenTimeDrawer(false)}
                    className="p-1 rounded-full bg-stone-900 text-stone-400 hover:text-white transition-all cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <p className="text-xs text-[#A89282] leading-relaxed mb-6">
                  Manipulate simulated days of the week and hours to test how our stock dynamically depletes depending on the baking output timetables. Fresh batches are stacked standard at 8am, and degrade with visitor flow by evening!
                </p>

                {/* Simulated Opening hour input form */}
                <HoursBanner onTimeChange={handleTimeChange} />

                <div className="mt-6 pt-6 border-t border-[#3A2A1E] flex justify-end">
                  <button 
                    onClick={() => setIsOpenTimeDrawer(false)}
                    className="px-6 py-2.5 bg-[#8C6246] hover:bg-[#A97E61] text-[#1E140F] hover:text-white rounded-xl text-xs font-bold uppercase transition-all tracking-wider"
                  >
                    Confirm &amp; Apply Time
                  </button>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* 3. ECO SPENT GRAIN MODAL */}
        <AnimatePresence>
          {isOpenEcoDrawer && (
            <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsOpenEcoDrawer(false)}
                className="absolute inset-0 bg-black/90" 
              />
              <motion.div 
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="relative bg-[#1E140F] border-2 border-[#8C6246]/60 w-full max-w-2xl rounded-3xl p-6 shadow-2xl text-left z-10 overflow-y-auto max-h-[90vh]"
              >
                <div className="flex items-center justify-between pb-3 border-b border-[#3A2A1E] mb-6">
                  <div className="flex items-center gap-2">
                    <Leaf className="w-5 h-5 text-emerald-500" />
                    <h4 className="text-md font-bold font-display uppercase tracking-widest text-[#E6DCD2]">
                      Eco-Chain Sourcing &amp; spent grain Ledger
                    </h4>
                  </div>
                  <button 
                    onClick={() => setIsOpenEcoDrawer(false)}
                    className="p-1 rounded-full bg-stone-900 text-stone-400 hover:text-white transition-all cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <EcoCalculator />

                <div className="mt-6 pt-4 border-t border-[#3A2A1E] flex justify-end">
                  <button 
                    onClick={() => setIsOpenEcoDrawer(false)}
                    className="px-6 py-2.5 bg-[#8C6246] hover:bg-[#A97E61] text-[#1E140F] hover:text-white rounded-xl text-xs font-bold uppercase transition-all tracking-wider"
                  >
                    Close Green Ledger
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* 4. FIREHOUSE PUPPIES & ACCREDITATION DOG MODAL */}
        <AnimatePresence>
          {isOpenDogDrawer && (
            <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsOpenDogDrawer(false)}
                className="absolute inset-0 bg-black/90" 
              />
              <motion.div 
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="relative bg-[#1E140F] border-2 border-[#8C6246]/60 w-full max-w-2xl rounded-3xl p-6 shadow-2xl text-left z-10 overflow-y-auto max-h-[90vh]"
              >
                <div className="flex items-center justify-between pb-3 border-b border-[#3A2A1E] mb-6">
                  <div className="flex items-center gap-2">
                    <Heart className="w-5 h-5 text-red-500" />
                    <h4 className="text-md font-bold font-display uppercase tracking-widest text-[#E6DCD2]">
                      Firehouse Puppies Register &amp; dog Hub
                    </h4>
                  </div>
                  <button 
                    onClick={() => setIsOpenDogDrawer(false)}
                    className="p-1 rounded-full bg-stone-900 text-stone-400 hover:text-white transition-all cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <DogBoard />

                <div className="mt-6 pt-4 border-t border-[#3A2A1E] flex justify-end">
                  <button 
                    onClick={() => setIsOpenDogDrawer(false)}
                    className="px-6 py-2.5 bg-[#8C6246] hover:bg-[#A97E61] text-[#1E140F] hover:text-white rounded-xl text-xs font-bold uppercase transition-all tracking-wider"
                  >
                    Close Pup Hearth
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* ==================== HISTORIC FOOTER METRICS ==================== */}
        <footer className="mt-12 pt-8 border-t border-[#3A2A1E] text-left">
          
          {/* Sourcing credentials slider */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-[#C3B5A9] text-xs mb-8">
            <div className="bg-[#1C130E] border border-[#2D1F17] p-5 rounded-2xl">
              <span className="text-amber-500 font-mono font-bold text-[10px] uppercase block mb-1">Constructed in 1903</span>
              <h5 className="font-bold text-white font-display text-sm mb-1">Peel Park Edwardian Legacy</h5>
              <p className="text-[#A89282] leading-relaxed">
                Operating inside albion place since the industrial age. Preserving history with every fresh morning bake and cold kettle-sour. 100% of profits fund local campus green roofs.
              </p>
            </div>
            <div className="bg-[#1C130E] border border-[#2D1F17] p-5 rounded-2xl">
              <span className="text-amber-500 font-mono font-bold text-[10px] uppercase block mb-1">Zero Food Miles Sourcing</span>
              <h5 className="font-bold text-white font-display text-sm mb-1">Co2 Negative Grain Circle</h5>
              <p className="text-[#A89282] leading-relaxed">
                Our spent brewing grains are dehydrated on-site and hand-kneaded back into specialty charcoal loaves. Over 280 tons of cardboard kept from municipal waste streams.
              </p>
            </div>
            <div className="bg-[#1C130E] border border-[#2D1F17] p-5 rounded-2xl">
              <span className="text-amber-500 font-mono font-bold text-[10px] uppercase block mb-1">Paw friendly Hub</span>
              <h5 className="font-bold text-white font-display text-sm mb-1">Peel-Park Dog Hospitality</h5>
              <p className="text-[#A89282] leading-relaxed">
                Dog community is our main focus. Enjoy free yeast-crust crunchy bites, orthopedic firehouse rugs and chilled fresh spring water bowls inside albion lounge.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between text-[10px] text-stone-500 font-mono pt-6 border-t border-[#3A2A1E] gap-4">
            <p>© 2026 The Old Fire Station Hub &amp; Bean &amp; Cup. Established Peel Park, Salford, M5 4NL.</p>
            <div className="flex items-center gap-4">
              <button onClick={() => setIsOpenDogDrawer(true)} className="hover:text-[#EAE1D8] transition-colors">Puppies register</button>
              <span>•</span>
              <button onClick={() => setIsOpenEcoDrawer(true)} className="hover:text-[#EAE1D8] transition-colors">Sustainable ledger</button>
              <span>•</span>
              <button onClick={() => setIsOpenTimeDrawer(true)} className="hover:text-[#EAE1D8] transition-colors">Simulated clock traveler</button>
            </div>
          </div>

        </footer>

      </div>

      {/* ========================================================================= */}
      {/* ==================== EXQUISITE REAL-TIME FLOATING DOCK ==================== */}
      {/* ========================================================================= */}
      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-40 w-fit max-w-[90vw]">
        
        <div className="bg-[#EAE1D8] text-[#1E140F] border-2 border-white rounded-full py-2 px-3 sm:px-6 shadow-2xl flex items-center justify-between gap-4 backdrop-blur-md">
          
          {/* Quick Active Selection indicator */}
          <button 
            onClick={() => setIsOpenSourdoughDrawer(true)}
            className="flex items-center gap-1.5 hover:text-[#8C6246] transition-colors group"
          >
            <div className="relative">
              <ShoppingBag className="w-5 h-5 text-[#3A2412] group-hover:scale-110 transition-transform" />
              {basket.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#8B1E1E] text-white text-[10px] font-mono w-4 h-4 rounded-full flex items-center justify-center font-bold animate-bounce">
                  {basket.reduce((tot, current) => tot + current.quantity, 0)}
                </span>
              )}
            </div>
            <span className="hidden sm:inline-block text-[11px] font-mono font-bold tracking-wider uppercase select-none">
              {basket.length > 0 
                ? `Cart: £${basket.reduce((acc, current) => acc + (current.price * current.quantity), 0).toFixed(2)}` 
                : "Active Basket Empty"}
            </span>
          </button>

          <span className="w-[1px] h-4 bg-[#3A2412]/20 hidden sm:inline" />

          {/* Sourcing summary ticker */}
          <div className="hidden md:flex items-center gap-2">
            <span className="text-[10px] bg-[#3A2412] text-white px-2.5 py-1 rounded-full font-mono font-bold uppercase tracking-wider">
              Est. 1903 Conversion Peel Park
            </span>
          </div>

          <span className="w-[1px] h-4 bg-[#3A2412]/20" />

          {/* Quick Trigger: View Preorder basket pop-up */}
          <button 
            onClick={() => setIsOpenSourdoughDrawer(true)}
            className="px-4 py-2 bg-[#8C6246] hover:bg-[#3A2412] text-white rounded-full font-bold text-[10px] tracking-wider uppercase transition-all shadow-md"
          >
            PREORDER / RESERVATION
          </button>

        </div>

      </div>

      {/* Floating alert notifications */}
      <AnimatePresence>
        {orderNotification && (
          <motion.div 
            initial={{ opacity: 0, y: 50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 20, x: "-50%" }}
            className="fixed bottom-24 left-1/2 transform -translate-x-1/2 z-50 bg-[#C94C4C] text-white text-xs font-bold font-mono py-3 px-6 rounded-2xl shadow-2xl flex items-center gap-2.5 border border-red-400"
          >
            <Check className="w-4 h-4 text-emerald-300" />
            <span>{orderNotification}</span>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
