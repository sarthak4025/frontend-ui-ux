import React, { useState } from 'react'
import MarketList from './components/MarketList'
import { Home, CandlestickChart, Clock, User, AlignJustify, Filter, X, Heart } from 'lucide-react'

export default function App() {
  return (
    <div className="min-h-screen bg-black">
      <TopBar />
      <Tabs />
      <MarketList />
      <BottomNav />
    </div>
  )
}

function TopBar() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const handleFilterClick = () => {
    setIsFilterOpen(!isFilterOpen);
  };

  return (
    <div className="w-full bg-black"> {/* Removed border-b border-white/10 */}
      <div className="flex items-center justify-between px-4 py-4">
        <AlignJustify className="w-7 h-7 cursor-pointer text-white" />
        <Filter 
          className={`w-6 h-6 cursor-pointer text-white fill-white transition-colors ${
            isFilterOpen ? 'text-[#a1db08] fill-[#a1db08]' : ''
          }`}
          onClick={handleFilterClick}
        />
      </div>
      
      {/* Filter Modal */}
      {isFilterOpen && (
        <div className="fixed inset-0 bg-black/80 z-50">
          <div className="bg-[#1A1A1A] max-w-sm mx-auto mt-20 rounded-lg">
            <div className="p-4 border-b border-white/10 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-white">Filter Options</h3>
              <X 
                className="w-6 h-6 text-white/60 cursor-pointer hover:text-white"
                onClick={() => setIsFilterOpen(false)}
              />
            </div>
            <div className="p-4 space-y-3">
              <div className="flex items-center gap-2">
                <input type="checkbox" id="gainers" className="accent-[#a1db08]" />
                <label htmlFor="gainers" className="text-white/60">Top Gainers</label>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="losers" className="accent-[#a1db08]" />
                <label htmlFor="losers" className="text-white/60">Top Losers</label>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="volume" className="accent-[#a1db08]" />
                <label htmlFor="volume" className="text-white/60">High Volume</label>
              </div>
            </div>
            <div className="p-4 border-t border-white/10">
              <button 
                className="w-full bg-[#a1db08] text-black py-2 rounded-md font-semibold hover:bg-[#8bbc07]"
                onClick={() => setIsFilterOpen(false)}
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function Tabs() {
  const [activeTab, setActiveTab] = useState('Forex');
  
  const favouriteData = [
    { 
      symbol: 'BTC/USDT',
      name: 'Bitcoin',
      price: '43,123.45',
      change: '+2.5%',
      volume: '2.1B'
    },
    { 
      symbol: 'ETH/USDT',
      name: 'Ethereum',
      price: '2,854.32',
      change: '+1.8%',
      volume: '1.5B'
    },
    { 
      symbol: 'XRP/USDT',
      name: 'Ripple',
      price: '0.5864',
      change: '-0.3%',
      volume: '500M'
    },
    { 
      symbol: 'SOL/USDT',
      name: 'Solana',
      price: '98.90',
      change: '+0.7%',
      volume: '800M'
    }
  ];

  return (
    <div className="w-full bg-black">
      <div className="px-4">
        <div className="flex gap-8 overflow-x-auto py-6">
          {['Favourites','Forex','Crypto','Indices','Derivatives'].map((tab) => (
            <div 
              key={tab} 
              className={`pb-2 whitespace-nowrap cursor-pointer text-lg hover:text-white transition-colors 
              ${tab === activeTab ? 'text-white font-semibold border-b-2 border-white' : 'text-white/60'}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </div>
          ))}
        </div>
      </div>

      {activeTab === 'Favourites' && (
        <div className="px-0"> {/* Remove horizontal padding */}
          <div className="bg-[#1A1A1A]"> {/* Remove border radius */}
            {favouriteData.map((item, index) => (
              <div 
                key={item.symbol} 
                className={`flex items-center justify-between p-4
                  ${index !== favouriteData.length - 1 ? 'border-b border-white/10' : ''}`}
              >
                <div className="flex items-center gap-3">
                  <Heart className="w-5 h-5 fill-red-500 text-red-500" />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-white font-medium">{item.symbol}</span>
                      <span className="text-white/60 text-sm">{item.name}</span>
                    </div>
                    <div className="text-white/40 text-sm">Vol: {item.volume}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-white font-medium">{item.price}</div>
                  <div className={`text-sm ${
                    item.change.startsWith('+') ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {item.change}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function BottomNav() {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black border-t border-white/10">
      <div className="flex justify-between items-center px-4 py-3">
        <NavItem label='Home' active/>
        <NavItem label='Trade' />
        <NavItem label='History' />
        <NavItem label='Profile' />
      </div>
    </div>
  )
}

function NavItem({label, active}){
  const getIcon = () => {
    switch(label) {
      case 'Home':
        return <Home size={24} className={`${active ? 'text-[#a1db08]' : 'text-white/40'}`} />;
      case 'Trade':
        return <CandlestickChart size={24} className={`${active ? 'text-[#a1db08]' : 'text-white/40'}`} />;
      case 'History':
        return <Clock size={24} className={`${active ? 'text-[#a1db08]' : 'text-white/40'}`} />;
      case 'Profile':
        return <User size={24} className={`${active ? 'text-[#a1db08]' : 'text-white/40'}`} />;
      default:
        return null;
    }
  }

  return (
    <div className="flex flex-col items-center text-sm gap-1.5 cursor-pointer">
      {getIcon()}
      <div className={`${active ? 'text-[#a1db08]' : 'text-white/40'}`}>{label}</div>
    </div>
  )
}