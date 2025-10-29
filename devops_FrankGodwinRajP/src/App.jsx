import { useState , useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import {dotenv} from 'dotenv';
import './App.css'
function App() {
  const [rate, setRate] = useState(0);
  const baseCurrency="USD";
  const value=1000;
  useEffect(()=>{
    const response = fetch(`https://v6.exchangerate-api.com/v6/38a627fc771b4f2d714b73b2/latest/USD`);
    console.log(response);
    // setRate(response.data.conversion_rates.AUD);
  });
  console.log(baseCurrency);
  return (
    <>
        <h1>Exchange Rate Converter</h1>
    </>
  )
}

export default App;
