import React from 'react'
import belgiumFlag from '../images/belgium.png'
import usaFlag from '../images/usa.png'

const MarketRow = ({ data, index }) => {
  const { pair, time, price, lastPrice, low, high, change } = data;

  // rows colour  
  const getColors = (rowIndex) => {
    const patterns = {
      0: { price: 'text-red-500', lastPrice: 'text-green-500' },    
      1: { price: 'text-white', lastPrice: 'text-green-500' },      
      2: { price: 'text-white', lastPrice: 'text-red-500' },        
      3: { price: 'text-red-500', lastPrice: 'text-green-500' },    
      4: { price: 'text-red-500', lastPrice: 'text-green-500' },    
      5: { price: 'text-white', lastPrice: 'text-green-500' },      
      6: { price: 'text-green', lastPrice: 'text-red-500' },      
      7: { price: 'text-green', lastPrice: 'text-red-500' },      
      8: { price: 'text-red', lastPrice: 'text-green-500' },     
      9: { price: 'text-red', lastPrice: 'text-green-500' },     
      10: { price: 'text-red', lastPrice: 'text-green-500' },      
    };
    return patterns[rowIndex] || patterns.default;
  };

  const formatPrice = (priceStr, isPrice) => {
    const mainPart = priceStr.slice(0, 4);  
    const coloredPart = priceStr.slice(4);   
    const colors = getColors(index);
    const colorClass = isPrice ? colors.price : colors.lastPrice;

    return (
      <>
        <span className="text-white">{mainPart}</span>
        <span className={colorClass}>{coloredPart}</span>
      </>
    );
  };

  const formatChange = (changeStr) => {
    const [number, percentage] = changeStr.split(' ');
    return (
      <div className="flex items-center">
        <span className="text-green-500 mr-1">{number}</span>
        <span>{percentage}</span>
      </div>
    );
  };

  return (
    <div className="flex items-center justify-between py-3 px-4 border-b border-gray-800">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="relative flex items-center">
            <img 
              src={usaFlag}
              alt={pair} 
              className="w-7 h-7 rounded-full"
            />
            <img 
              src={belgiumFlag}
              alt=""
              className="w-7 h-7 rounded-full absolute -right-2"
            />
          </div>
          <div className="flex flex-col ml-3">
            <span className="text-gray-400 text-xs">{time}</span>
            <span className="text-white text-sm font-medium">{pair}</span>
            <span className="text-gray-400 text-xs">{formatChange(change)}</span>
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-8">
        <div className="flex flex-col">
          <div className="font-medium">{formatPrice(price, true)}</div>
          <span className="text-gray-400 text-xs">L:{low}</span>
        </div>
        <div className="flex flex-col">
          <div className="font-medium">{formatPrice(lastPrice, false)}</div>
          <span className="text-gray-400 text-xs">H:{high}</span>
        </div>
      </div>
    </div>
  );
};

export default MarketRow;