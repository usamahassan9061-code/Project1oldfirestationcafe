import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Beer, Star, HelpCircle, Flame, Sparkles, Navigation, Check, ShoppingCart, Info, Award } from "lucide-react";
import { BreweryItem } from "../types";

export const INITIAL_BREWERY_ITEMS: BreweryItem[] = [
  {
    id: "beer-engine-1",
    name: "Engine No. 1 Session Pale",
    style: "Hazy Session Pale Ale",
    abv: 4.2,
    ibu: 28,
    priceHalf: 2.60,
    pricePint: 4.80,
    description: "Our core signature hazy pale ale. Infused with double additions of Citra and Mosaic dry hops. Bursting with fresh passion fruit, ripe mango, and squeeze of lemon zest.",
    tastingNotes: ["Citrus", "Pineapple", "Dank Herb"],
    kegPercentage: 82,
    ratings: 46,
    avgStars: 4.8,
  },
  {
    id: "beer-hosepipe-ipa",
    name: "Hosepipe West-Coast IPA",
    style: "American India Pale Ale",
    abv: 6.2,
    ibu: 64,
    priceHalf: 3.10,
    pricePint: 5.80,
    description: "A tribute to classic piney West Coasters. Intensely bitter, crystal clear gold, featuring Chinook and Cascade hops. Clean malt bite with long cedar bark and grapefruit notes.",
    tastingNotes: ["Grapefruit", "Resin", "Caramel"],
    kegPercentage: 35,
    ratings: 32,
    avgStars: 4.6,
  },
  {
    id: "beer-bell-stout",
    name: "The Alarm Bell Stout",
    style: "Oatmeal Coffee Stout",
    abv: 5.4,
    ibu: 35,
    priceHalf: 2.90,
    pricePint: 5.40,
    description: "Slow-poured dark velvet stout brewed with toasted oats and cold brew specialty espresso roasted by our neighbours. Roast barley body, milk chocolate head.",
    tastingNotes: ["Espresso", "Dark Cocoa", "Toasted Oats"],
    kegPercentage: 54,
    ratings: 28,
    avgStars: 4.9,
  },
  {
    id: "beer-hydrant-sour",
    name: "Golden Hydrant Sour Weisse",
    style: "Raspberry Kettle Sour",
    abv: 3.8,
    ibu: 12,
    priceHalf: 2.80,
    pricePint: 5.20,
    description: "Tart, puckering raspberry Berliner Weisse. Infused with 60 kilograms of fresh organic raspberries in the conditioning tanks. Neon pink, fizzy, and exceptionally refreshing.",
    tastingNotes: ["Sour Raspberry", "Cranberry", "Sourdough Tang"],
    kegPercentage: 71,
    ratings: 19,
    avgStars: 4.5,
  },
  {
    id: "beer-station-helles",
    name: "1903 Salford Station Lager",
    style: "Munich-style Craft Helles",
    abv: 4.6,
    ibu: 18,
    priceHalf: 2.50,
    pricePint: 4.60,
    description: "Cold-fermented for six weeks in our cellar tanks. Brewed exclusively with German Hallertau Mittelfrüh hops. Extremely crisp, lightly floral, with a cracker-like sweet malt finish.",
    tastingNotes: ["Fresh Bread", "Floral Hops", "Crisp Grass"],
    kegPercentage: 94,
    ratings: 55,
    avgStars: 4.7,
  }
];

interface BreweryBoardProps {
  simulatedHour: number;
  featuredImg: string;
}

export default function BreweryBoard({ simulatedHour, featuredImg }: BreweryBoardProps) {
  const [beers, setBeers] = useState<BreweryItem[]>(() => {
    const saved = localStorage.getItem("fos_brewery_items");
    return saved ? JSON.parse(saved) : INITIAL_BREWERY_ITEMS;
  });

  const [flightPaddle, setFlightPaddle] = useState<string[]>([]); // Array of beer IDs (max 3)
  const [flightConfirmed, setFlightConfirmed] = useState(false);
  const [ratedBeers, setRatedBeers] = useState<Record<string, number>>({}); // tracks if rated already
  const [beerDetailId, setBeerDetailId] = useState<string | null>(null);

  // Persistence
  useEffect(() => {
    localStorage.setItem("fos_brewery_items", JSON.stringify(beers));
  }, [beers]);

  // Handle brewery flights selections
  const toggleFlightBeer = (beerId: string) => {
    setFlightConfirmed(false);
    setFlightPaddle((prev) => {
      if (prev.includes(beerId)) {
        return prev.filter((id) => id !== beerId);
      }
      if (prev.length >= 3) {
        return prev; // Capacity is 3 glasses
      }
      return [...prev, beerId];
    });
  };

  const clearPaddle = () => {
    setFlightPaddle([]);
    setFlightConfirmed(false);
  };

  const handleRateBeer = (beerId: string, stars: number) => {
    if (ratedBeers[beerId]) return; // Already rated

    setBeers((prevBeers) => {
      return prevBeers.map((beer) => {
        if (beer.id === beerId) {
          const totalRatingSum = beer.avgStars * beer.ratings + stars;
          const newRatingsCount = beer.ratings + 1;
          const newAvg = parseFloat((totalRatingSum / newRatingsCount).toFixed(2));
          return {
            ...beer,
            ratings: newRatingsCount,
            avgStars: newAvg,
          };
        }
        return beer;
      });
    });

    setRatedBeers((prev) => ({ ...prev, [beerId]: stars }));
  };

  const isBarOpen = simulatedHour >= 12 && simulatedHour < 23; // Bar typically pours afternoon till night

  return (
    <div id="brewery-board-root" className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      {/* Left 2 Columns: Beer Tapboard */}
      <div className="lg:col-span-2 space-y-6">
        
        {/* Banner with Craft Beer Image */}
        <div className="relative rounded-2xl overflow-hidden h-60 shadow-md group">
          <img
            src={featuredImg}
            alt="Lark Hill Brewery Craft Pint Pours"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900/95 via-stone-900/50 to-transparent flex flex-col justify-end p-6">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#FCD34D] bg-stone-900/60 backdrop-blur-md px-2.5 py-1 rounded-full w-fit mb-2">
              Lark Hill Brewery on-site microbrewery
            </span>
            <h2 className="text-3xl font-bold text-white tracking-tight">Vessels & Fermenters</h2>
            <p className="text-xs text-stone-200 mt-1 max-w-lg">
              Brewed right behind the glass walls of the engine room. Every beer on this tap-list traveled exactly 15 meters from the kettle to your glass. Sourced with local hops and malts.
            </p>
          </div>
        </div>

        {/* Bar Time status notification */}
        {!isBarOpen ? (
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xl">☀️</span>
              <div className="text-left">
                <p className="text-sm font-bold text-amber-900">Bar is closed for active taps</p>
                <p className="text-xs text-amber-800">Our Brewery starts pouring fresh pints daily from 12:00 PM onwards. You can still pre-plan your flight board below!</p>
              </div>
            </div>
            <span className="text-[10px] font-mono font-bold uppercase text-amber-800 bg-amber-500/20 px-2.5 py-1 rounded-full">
              Pumps Standby
            </span>
          </div>
        ) : (
          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xl">🍻</span>
              <div className="text-left">
                <p className="text-sm font-bold text-emerald-900">Pumps are LIVE (Taproom active)</p>
                <p className="text-xs text-emerald-800">Order directly at the bar for pints, halves, or customized tasting flight boards!</p>
              </div>
            </div>
            <span className="text-[10px] font-mono font-bold uppercase text-emerald-800 bg-emerald-500/20 px-2.5 py-1 rounded-full animate-pulse">
              Active Pouring
            </span>
          </div>
        )}

        {/* Taps Grid List */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-stone-900 tracking-tight flex items-center gap-2">
            <Beer className="w-5 h-5 text-fire-red" />
            <span>Currently On Tap</span>
          </h3>

          <div className="space-y-3">
            {beers.map((beer) => {
              const inFlight = flightPaddle.includes(beer.id);
              const isKegLow = beer.kegPercentage <= 40;

              return (
                <div
                  key={beer.id}
                  id={`beer-row-${beer.id}`}
                  className="bg-white border border-stone-200/80 rounded-2xl p-5 hover:border-stone-300 transition-all shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-5 text-left"
                >
                  {/* Left segment: Beer style & name */}
                  <div className="flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] bg-stone-100 text-stone-700 font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                        {beer.style}
                      </span>
                      {beer.abv >= 6.0 && (
                        <span className="text-[9px] bg-red-50 text-red-700 border border-red-200 font-bold tracking-wider uppercase px-1.5 py-0.5 rounded-md flex items-center gap-0.5">
                          <Flame className="w-2.5 h-2.5" /> High Fire
                        </span>
                      )}
                    </div>

                    <h4 className="text-lg font-bold text-stone-900 flex items-center gap-2">
                      {beer.name}
                      <span className="text-xs text-stone-400 font-normal">({beer.abv}% ABV • {beer.ibu} IBU)</span>
                    </h4>

                    <p className="text-xs text-stone-500 leading-relaxed max-w-xl">
                      {beer.description}
                    </p>

                    {/* Tasting badges */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {beer.tastingNotes.map((note, index) => (
                        <span
                          key={index}
                          className="bg-amber-500/5 text-amber-800 border border-amber-500/10 text-[9px] font-mono px-2 py-0.5 rounded-full"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right segment: Pricing, stock & ratings */}
                  <div className="flex flex-row md:flex-col items-center justify-between gap-4 md:text-right border-t md:border-t-0 border-stone-100 pt-3 md:pt-0 shrink-0 md:w-56">
                    {/* Live Keg Indicator */}
                    <div className="w-32 md:w-full space-y-1">
                      <div className="flex justify-between items-center text-[10px] font-semibold text-stone-500">
                        <span>Keg Status</span>
                        <span className={isKegLow ? "text-red-600 font-bold animate-pulse" : "border-b border-stone-300"}>
                          {beer.kegPercentage}% remaining
                        </span>
                      </div>
                      <div className="w-full bg-stone-100 h-1.5 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            isKegLow ? "bg-red-500" : "bg-amber-500"
                          }`}
                          style={{ width: `${beer.kegPercentage}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Bottom buttons & Ratings */}
                    <div className="md:w-full flex items-center justify-between md:justify-end gap-3 mt-1 w-full">
                      <div className="text-left md:text-right">
                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span className="text-xs font-bold text-stone-900">{beer.avgStars}</span>
                          <span className="text-[10px] text-stone-400">({beer.ratings} reviews)</span>
                        </div>
                        <span className="text-xs font-bold text-stone-800">
                          Pint: £{beer.pricePint.toFixed(2)} • Half: £{beer.priceHalf.toFixed(2)}
                        </span>
                      </div>

                      <button
                        id={`add-flight-btn-${beer.id}`}
                        onClick={() => toggleFlightBeer(beer.id)}
                        className={`text-xs px-3 py-2 rounded-xl font-bold transition-all flex items-center gap-1 border ${
                          inFlight
                            ? "bg-stone-900 text-white border-stone-900"
                            : "bg-white border-stone-200 text-stone-700 hover:bg-stone-50"
                        }`}
                      >
                        {inFlight ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-amber-400" />
                            <span>In Flight</span>
                          </>
                        ) : (
                          <span>+ Add Craft Flight</span>
                        )}
                      </button>
                    </div>

                    {/* Quick rate panel */}
                    <div className="flex items-center gap-1 border-t border-stone-100 pt-1.5 w-full justify-start md:justify-end">
                      <span className="text-[9px] uppercase font-bold text-stone-400 font-mono mr-1">Rate Tap:</span>
                      {[1, 2, 3, 4, 5].map((stars) => {
                        const isSelected = ratedBeers[beer.id] >= stars;
                        return (
                          <button
                            key={stars}
                            id={`rate-beer-${beer.id}-${stars}`}
                            disabled={!!ratedBeers[beer.id]}
                            onClick={() => handleRateBeer(beer.id, stars)}
                            className={`p-0.5 transition-transform hover:scale-125 ${
                              !!ratedBeers[beer.id] ? "cursor-default" : "hover:text-amber-500 text-stone-300"
                            }`}
                          >
                            <Star
                              className={`w-3 h-3 ${
                                isSelected ? "fill-amber-400 text-amber-400" : "text-stone-300"
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right Column: Dynamic Wood Flight Paddle Creator */}
      <div className="space-y-6">
        
        {/* The Flight Board Board */}
        <div className="bg-stone-100/90 border border-stone-200 rounded-3xl p-6 shadow-sm text-center relative flex flex-col justify-between h-[520px]">
          {/* Wooden Grain Accent Top */}
          <div className="absolute top-0 inset-x-0 h-4 bg-amber-800 rounded-t-3xl shadow-inner" style={{ backgroundImage: "linear-gradient(to right, #78350f, #92400e, #78350f)" }}></div>

          <div className="mt-2 text-left">
            <span className="text-[10px] uppercase font-bold tracking-wider font-mono text-amber-800 block mb-1">Interactive Tasting Flight</span>
            <h3 className="text-xl font-bold text-stone-900 tracking-tight">The Lark Hill Paddle</h3>
            <p className="text-xs text-stone-500 leading-normal mt-1">
              Select exactly three (3) beers from the board to assemble a custom 1/3-pint flight paddle. Sample across styles for only <strong>£6.50</strong> total.
            </p>
          </div>

          {/* Visual Flight Paddle mockup */}
          <div className="my-6 relative py-4 px-2 bg-amber-900/10 rounded-2xl border border-amber-950/5 flex flex-col justify-around gap-4 shadow-inner" style={{ backgroundImage: "radial-gradient(ellipse at center, #f5f5f4 0%, #e7e5e4 100%)" }}>
            {/* Wooden Handle Ring */}
            <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-amber-800/10 bg-amber-800" style={{ backgroundImage: "linear-gradient(#92400e, #78350f)" }}>
              <div className="w-3 h-3 rounded-full bg-stone-100/30 m-auto mt-2 shadow-inner"></div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[0, 1, 2].map((slotIdx) => {
                const beerIdSelected = flightPaddle[slotIdx];
                const matchedBeer = beers.find((b) => b.id === beerIdSelected);

                return (
                  <div key={slotIdx} className="space-y-2 flex flex-col items-center">
                    {/* Visual Glass */}
                    <div className="relative w-16 h-20 rounded-b-xl border-x border-b border-stone-400 bg-stone-100/40 flex items-end justify-center shadow-md">
                      {/* Glass base curve */}
                      <div className="absolute bottom-0 inset-x-0 h-2 bg-stone-300 rounded-b-lg"></div>

                      <AnimatePresence mode="wait">
                        {matchedBeer ? (
                          <motion.div
                            key={matchedBeer.id}
                            initial={{ y: 60 }}
                            animate={{ y: 0 }}
                            exit={{ y: 60 }}
                            className={`w-full absolute bottom-1 h-14 rounded-b-lg flex items-start justify-center ${
                              matchedBeer.id === "beer-bell-stout"
                                ? "bg-stone-900 text-stone-100"
                                : matchedBeer.id === "beer-hydrant-sour"
                                  ? "bg-red-400/95 text-red-500"
                                  : matchedBeer.id === "beer-hosepipe-ipa"
                                    ? "bg-amber-600/90 text-amber-700"
                                    : "bg-amber-400/90 text-amber-500"
                            }`}
                          >
                            {/* Glass Head Foam */}
                            <div className="w-full h-2.5 bg-white rounded-t-sm border-b border-stone-200/40 shrink-0 top-0 text-[8px] leading-tight font-extrabold flex justify-center text-stone-400 animate-pulse">
                              ☁☁
                            </div>
                          </motion.div>
                        ) : (
                          <span className="text-xl text-stone-300 mb-6 font-mono">+</span>
                        )}
                      </AnimatePresence>
                    </div>

                    <p className="text-[10px] font-bold text-stone-800 leading-tight h-8 truncate max-w-[80px]">
                      {matchedBeer ? matchedBeer.name.substring(0, 15) + "..." : `Select ${slotIdx + 1}`}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Paddle actions */}
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-white border border-stone-200 p-3 rounded-2xl">
              <div className="text-left">
                <span className="text-[9px] uppercase font-bold text-stone-400 block font-mono">Flight Pricing</span>
                <span className="text-sm font-bold text-stone-800">3x Taster Glasses</span>
              </div>
              <span className="text-lg font-bold text-[#B45309]">£6.50</span>
            </div>

            <div className="flex gap-2">
              <button
                id="clear-paddle-btn"
                onClick={clearPaddle}
                disabled={flightPaddle.length === 0}
                className="px-3 py-2 bg-stone-200 hover:bg-stone-300 text-stone-700 text-xs font-bold rounded-xl disabled:opacity-40 transition-colors"
              >
                Reset
              </button>

              <button
                id="confirm-flight-btn"
                onClick={() => setFlightConfirmed(true)}
                disabled={flightPaddle.length < 3}
                className="flex-1 bg-stone-900 hover:bg-fire-red hover:shadow-md text-white text-xs font-bold py-2 rounded-xl disabled:opacity-50 transition-all flex items-center justify-center gap-1.5"
              >
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Confirm Selection</span>
              </button>
            </div>

            <AnimatePresence>
              {flightConfirmed && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="bg-emerald-50 border border-emerald-200 text-emerald-950 p-3.5 rounded-2xl text-left text-xs"
                >
                  <p className="font-bold text-emerald-800">Paddle Ready to Order!</p>
                  <p className="text-[11px] text-emerald-900 mt-1">
                    Show this card to the bartender. They will load the wooden paddle with fresh 1/3-pint draws for you!
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Local Craft Brewer Sourcing Fact */}
        <div className="bg-stone-50 border border-stone-200/80 rounded-2xl p-4 flex gap-3 text-left">
          <Award className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h5 className="text-xs font-bold text-stone-800">Hyper-Local Ethos</h5>
            <p className="text-[11px] text-stone-500 leading-normal">
              Unlike industrial bars importing heavy kegs across oceans, Lark Hill Brewhouse recycles 100% of our spent yeast and grains directly back to local Lancashire pig farms, and heats the brewing water with a waste-reclamation coil inside our chimney flues.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
