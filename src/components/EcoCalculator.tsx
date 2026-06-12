import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Leaf, Navigation, HelpCircle, Heart, Star, Sparkles, Scale, Info } from "lucide-react";

interface EcoProduct {
  id: string;
  name: string;
  category: "cafe" | "bakery" | "beers";
  miles: number; // Miles from Salford
  co2SavedGrams: number; // Grams of CO2 saved vs industrial equivalent
  localSourcingPct: number; // % of ingredients from ethical local farms
  description: string;
  sourceDetails: string;
}

const ECO_CATALOGUE: EcoProduct[] = [
  {
    id: "eco-loaf-slice",
    name: "Northland Sourdough Toast & Butter",
    category: "bakery",
    miles: 95,
    co2SavedGrams: 320,
    localSourcingPct: 100,
    description: "Brewed on-site wild cultures paired with Gilchesters single-estate heritage flour from Northumberland and grass-fed churned butter from Garstang, Lancashire.",
    sourceDetails: "Organic grains milled using zero-waste stone wheels. No transport shipping containers."
  },
  {
    id: "eco-coffee-black",
    name: "Heartwood Salford Roasters Espresso",
    category: "cafe",
    miles: 2,
    co2SavedGrams: 180,
    localSourcingPct: 90,
    description: "Sourced directly from carbon-neutral cooperative farms in Peru, roasted small-batch right down the river in Salford, transported by electric bike cargo.",
    sourceDetails: "100% fair-payment certified. Spent grounds collected by University chemistry labs of Salford for biogas trial."
  },
  {
    id: "eco-flat-white",
    name: "Salford Flat White with Organic Oat Milk",
    category: "cafe",
    miles: 15,
    co2SavedGrams: 240,
    localSourcingPct: 95,
    description: "Eco-conscious double espresso shot paired with high-creme organic oat milk from fields in Leicestershire.",
    sourceDetails: "UK Oats require 90% less water and produce 80% less CO2 than typical Spanish almonds or Californian milk."
  },
  {
    id: "eco-lark-pint",
    name: "Lark Hill Session Pale Ale Pint",
    category: "beers",
    miles: 0,
    co2SavedGrams: 420,
    localSourcingPct: 98,
    description: "Water filtered 15 meters away, fermented on-site. spent wheat grains processed back into cattle feedback feed within Lancashire loop.",
    sourceDetails: "Zero packaging transport bottle weight footprint. Served into returnable, dishwashed glasses."
  },
  {
    id: "eco-avocado-toast",
    name: "Traditional Avocado & Tomato Toast",
    category: "cafe",
    miles: 5400,
    co2SavedGrams: -450, // NEGATIVE saving (or heavy carbon cost) to provide an educational comparison
    localSourcingPct: 15,
    description: "Imported fresh Haas avocado shipped under refrigeration across oceans, paired with hot-house greenhouse tomatoes.",
    sourceDetails: "Provides a benchmark comparison. Avocados have high water demands and significant transport fuel footprint."
  }
];

export default function EcoCalculator() {
  const [basket, setBasket] = useState<Record<string, number>>({
    "eco-loaf-slice": 1,
    "eco-flat-white": 1,
  });

  const [expandedId, setExpandedId] = useState<string | null>(null);

  const updateQty = (id: string, delta: number) => {
    setBasket((prev) => {
      const current = prev[id] || 0;
      const next = current + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  };

  const clearBasket = () => setBasket({});

  // Calculations
  let totalItemsCount = 0;
  let weightedMilesSum = 0;
  let totalCo2SavedGrams = 0;
  let weightedSourcingPctSum = 0;

  Object.entries(basket).forEach(([id, qtyValue]) => {
    const qty = qtyValue as number;
    const item = ECO_CATALOGUE.find((p) => p.id === id);
    if (!item) return;

    totalItemsCount += qty;
    weightedMilesSum += item.miles * qty;
    totalCo2SavedGrams += item.co2SavedGrams * qty;
    weightedSourcingPctSum += item.localSourcingPct * qty;
  });

  const avgMiles = totalItemsCount > 0 ? parseFloat((weightedMilesSum / totalItemsCount).toFixed(1)) : 0;
  const avgSourcingPct = totalItemsCount > 0 ? Math.round(weightedSourcingPctSum / totalItemsCount) : 0;
  const carbonSavedKg = parseFloat((totalCo2SavedGrams / 1000).toFixed(2));

  // Determine Eco Badge
  let badgeTitle = "Sourcing Explorer";
  let badgeColor = "text-stone-500 bg-stone-100 border-stone-200";
  let badgeDesc = "Add local sourdough & Lark Hill brews to check your rating!";

  if (totalItemsCount > 0) {
    if (carbonSavedKg >= 1.0 && avgSourcingPct >= 90) {
      badgeTitle = "Soil Champion Master";
      badgeColor = "text-emerald-800 bg-emerald-50 border-emerald-200";
      badgeDesc = "Incredible stewardship! Your choices rely nearly exclusively on local Salford ingredients and slow, wild yeast fermentation.";
    } else if (carbonSavedKg > 0.4) {
      badgeTitle = "Salford Sourcing Patron";
      badgeColor = "text-amber-800 bg-amber-50 border-amber-200";
      badgeDesc = "Great carbon reduction. Highly conscious local sourcing loop.";
    } else if (carbonSavedKg < 0) {
      badgeTitle = "Import-Heavy Basket";
      badgeColor = "text-red-800 bg-red-50 border-red-200";
      badgeDesc = "Those avocados travel deep! Mix in some local sourdough to offsets your footprint.";
    } else {
      badgeTitle = "Eco-Conscious Novice";
      badgeColor = "text-emerald-700 bg-emerald-50/50 border-emerald-100";
      badgeDesc = "Every kilometer saved helps Salford reduce waste!";
    }
  }

  return (
    <div id="eco-calculator-root" className="bg-white border border-stone-200 rounded-3xl p-6 md:p-8 shadow-sm">
      <div className="flex items-center gap-3 border-b border-stone-100 pb-5 mb-6">
        <div className="p-3 bg-emerald-50 text-emerald-700 rounded-2xl">
          <Leaf className="w-6 h-6" />
        </div>
        <div className="text-left">
          <h3 className="text-2xl font-bold text-stone-900 tracking-tight">Eco-Chain Calculator</h3>
          <p className="text-xs text-stone-500 mt-1">Check how your sandwich and beer stack up for Salford's carbon-zero challenge.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        
        {/* Left 3 Columns: Interactive Menu Selectors */}
        <div className="lg:col-span-3 space-y-4">
          <h4 className="text-sm font-bold uppercase tracking-wider text-stone-400 text-left mb-2">Build Your Food Ticket</h4>
          
          <div className="space-y-3">
            {ECO_CATALOGUE.map((prod) => {
              const qty = basket[prod.id] || 0;
              const isExpanded = expandedId === prod.id;
              const isHeavyTransit = prod.miles > 1000;

              return (
                <div
                  key={prod.id}
                  id={`eco-item-${prod.id}`}
                  className={`border rounded-2xl transition-all p-4 text-left ${
                    qty > 0 
                      ? "border-emerald-300 bg-emerald-500/5 shadow-sm" 
                      : "border-stone-200 bg-stone-50/50 hover:bg-stone-50"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-stone-900">{prod.name}</span>
                        {prod.miles === 0 && (
                          <span className="text-[8px] bg-red-100 text-red-800 font-bold tracking-wider uppercase px-1.5 py-0.5 rounded">
                            On-Site 
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-stone-500 max-w-sm line-clamp-2">
                        {prod.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {qty > 0 ? (
                        <div className="flex items-center bg-white border border-emerald-300 rounded-xl overflow-hidden shadow-sm">
                          <button
                            id={`eco-btn-dec-${prod.id}`}
                            onClick={() => updateQty(prod.id, -1)}
                            className="px-2.5 py-1 text-stone-600 hover:bg-stone-100 font-bold text-sm"
                          >
                            -
                          </button>
                          <span className="px-1.5 text-stone-800 text-xs font-mono font-bold">{qty}</span>
                          <button
                            id={`eco-btn-inc-${prod.id}`}
                            onClick={() => updateQty(prod.id, 1)}
                            className="px-2.5 py-1 text-stone-600 hover:bg-stone-100 font-bold text-sm"
                          >
                            +
                          </button>
                        </div>
                      ) : (
                        <button
                          id={`eco-btn-add-${prod.id}`}
                          onClick={() => updateQty(prod.id, 1)}
                          className="px-3 py-1.5 bg-white border border-stone-200 text-stone-700 text-xs font-bold rounded-xl hover:bg-stone-50 transition-all font-mono"
                        >
                          + Add Item
                        </button>
                      )}

                      <button
                        onClick={() => setExpandedId(isExpanded ? null : prod.id)}
                        className="text-stone-400 hover:text-stone-600 p-1"
                        title="Ingredients Details"
                      >
                        <Info className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Expand detail card info */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-3 pt-3 border-t border-stone-200/60 text-xs text-stone-600 space-y-1.5 bg-white/40 p-2.5 rounded-lg"
                      >
                        <p><strong>Ingredients Sourcing Range:</strong> {prod.sourceDetails}</p>
                        <div className="grid grid-cols-3 gap-2 pt-2 text-[10px] font-mono font-semibold">
                          <div className="bg-stone-100 p-1 rounded text-center">
                            <span className="text-stone-400 block uppercase">Transit</span>
                            <span className={isHeavyTransit ? "text-red-700 font-bold" : "text-stone-700"}>
                              {prod.miles} miles
                            </span>
                          </div>
                          <div className="bg-stone-100 p-1 rounded text-center">
                            <span className="text-stone-400 block uppercase">CO₂ Saved</span>
                            <span className={prod.co2SavedGrams >= 0 ? "text-emerald-700" : "text-red-700 font-bold"}>
                              {prod.co2SavedGrams}g
                            </span>
                          </div>
                          <div className="bg-stone-100 p-1 rounded text-center">
                            <span className="text-stone-400 block uppercase">Soil Local</span>
                            <span className="text-stone-700">{prod.localSourcingPct}%</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 2 Columns: Ecology Report Card */}
        <div className="lg:col-span-2 space-y-6 bg-stone-50/50 border border-stone-200 p-5 rounded-2xl">
          <div className="text-left">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400">Salford Ecology Report</h4>
            <p className="text-2xl font-bold text-stone-900 tracking-tight mt-1">Footprint Scorecard</p>
          </div>

          {totalItemsCount === 0 ? (
            <div className="py-20 text-center text-xs text-stone-400 space-y-2">
              <Scale className="w-8 h-8 text-stone-300 mx-auto" />
              <p className="font-semibold">Your footprint card is blank</p>
              <p>Add fresh bread, beers, and flat whites to see Carbon savings ticker compound!</p>
            </div>
          ) : (
            <div className="space-y-5 text-left">
              
              {/* Carbon Reduction Ticker */}
              <div className="bg-white border border-stone-200 p-4 rounded-xl flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-stone-400 uppercase tracking-wider font-semibold block">Emissions Avoided</span>
                  <span className={`text-2xl font-bold ${carbonSavedKg >= 0 ? "text-emerald-700" : "text-red-600"}`}>
                    {carbonSavedKg >= 0 ? `+${carbonSavedKg} kg CO₂` : `${carbonSavedKg} kg CO₂`}
                  </span>
                </div>
                <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center font-bold text-lg">
                  🍃
                </div>
              </div>

              {/* Dynamic Sourcing Metrics */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white border border-stone-100 p-3 rounded-lg">
                  <span className="text-[9px] uppercase font-bold text-stone-400 block">Avg Food transit</span>
                  <span className="text-sm font-bold text-stone-800">{avgMiles} miles</span>
                </div>
                <div className="bg-white border border-stone-100 p-3 rounded-lg">
                  <span className="text-[9px] uppercase font-bold text-stone-400 block">Local farming Ratio</span>
                  <span className="text-sm font-bold text-stone-800">{avgSourcingPct}% Local</span>
                </div>
              </div>

              {/* Visual gauge */}
              <div className="bg-white border border-stone-100 p-4 rounded-xl space-y-2">
                <div className="flex justify-between items-center text-xs font-semibold text-stone-600">
                  <span>Planet Stewardship Rating</span>
                  <span>{avgSourcingPct}%</span>
                </div>
                <div className="w-full bg-stone-100 h-2.5 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      avgSourcingPct >= 90 
                        ? "bg-emerald-500" 
                        : avgSourcingPct >= 70 
                          ? "bg-amber-400" 
                          : "bg-red-500"
                    }`}
                    style={{ width: `${avgSourcingPct}%` }}
                  ></div>
                </div>
              </div>

              {/* Eco Badge Panel */}
              <div className={`border p-4 rounded-xl ${badgeColor}`}>
                <span className="text-[10px] uppercase font-bold tracking-widest font-mono block">Ecology Badge Earned</span>
                <p className="text-base font-bold mt-1">{badgeTitle}</p>
                <p className="text-[11px] leading-relaxed mt-1">{badgeDesc}</p>
              </div>

              {/* Clear button */}
              <button
                id="clear-eco-basket"
                onClick={clearBasket}
                className="w-full bg-white hover:bg-stone-100 text-stone-600 text-[10px] font-bold uppercase py-1.5 rounded-lg border border-stone-200 transition-colors"
              >
                Reset Calculation
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
