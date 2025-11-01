import React from 'react'
import MarketRow from './MarketRow.jsx'

const MarketList = () => {
  const marketData = [
    {
      pair: 'EUR/GBP',
      time: '15:00:00',
      price: '1478.256369',
      lastPrice: '1478.256369',
      low: '235698',
      high: '25.3659',
      change: '+30 (23.2%)'
    },
    {
      pair: 'EUR/GBP',
      time: '15:00:00',
      price: '1478.256369',
      lastPrice: '1478.256369',
      low: '235698',
      high: '25.3659',
      change: '+30 (23.2%)'
    },
    {
      pair: 'EUR/GBP',
      time: '15:00:00',
      price: '1478.256369',
      lastPrice: '1478.256369',
      low: '235698',
      high: '25.3659',
      change: '+30 (23.2%)'
    },
    {
      pair: 'EUR/GBP',
      time: '15:00:00',
      price: '1478.256369',
      lastPrice: '1478.256369',
      low: '235698',
      high: '25.3659',
      change: '+30 (23.2%)'
    },
    {
      pair: 'EUR/GBP',
      time: '15:00:00',
      price: '1478.256369',
      lastPrice: '1478.256369',
      low: '235698',
      high: '25.3659',
      change: '+30 (23.2%)'
    },
    {
      pair: 'EUR/GBP',
      time: '15:00:00',
      price: '1478.256369',
      lastPrice: '1478.256369',
      low: '235698',
      high: '25.3659',
      change: '+30 (23.2%)'
    },
    {
      pair: 'EUR/GBP',
      time: '15:00:00',
      price: '1478.256369',
      lastPrice: '1478.256369',
      low: '235698',
      high: '25.3659',
      change: '+30 (23.2%)'
    },
    {
      pair: 'EUR/GBP',
      time: '15:00:00',
      price: '1478.256369',
      lastPrice: '1478.256369',
      low: '235698',
      high: '25.3659',
      change: '+30 (23.2%)'
    },
    {
      pair: 'EUR/GBP',
      time: '15:00:00',
      price: '1478.256369',
      lastPrice: '1478.256369',
      low: '235698',
      high: '25.3659',
      change: '+30 (23.2%)'
    },
    {
      pair: 'EUR/GBP',
      time: '15:00:00',
      price: '1478.256369',
      lastPrice: '1478.256369',
      low: '235698',
      high: '25.3659',
      change: '+30 (23.2%)'
    },
    {
      pair: 'EUR/GBP',
      time: '15:00:00',
      price: '1478.256369',
      lastPrice: '1478.256369',
      low: '235698',
      high: '25.3659',
      change: '+30 (23.2%)'
    }
  ];

  return (
    <div className="bg-black text-white">
      {marketData.map((data, index) => (
        <MarketRow key={index} data={data} index={index} />
      ))}
    </div>
  );
};

export default MarketList;