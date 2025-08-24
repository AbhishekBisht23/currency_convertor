import { useState } from 'react'
import './App.css'
import Inputbox from './Inputbox'
import useCurrencyInfo from './customhook/useCurrencyInfo'

function App() {
  const [amount , setAmount] = useState(0);
  const [from , setFrom]= useState("usd");
  const [to, setTo]= useState("inr");
  const [convertedamount, setConvertedAmount] = useState(0);

  const currencyinfo = useCurrencyInfo(from);
  const options = Object.keys(currencyinfo);

  const swap = ()=>
  {
    setFrom(to);
    setTo(from);
    setAmount(convertedamount);
    setConvertedAmount(amount);
  }
  
  const convert = ()=>
  {
    setConvertedAmount(amount*currencyinfo[to]);
  }

  return (
    <>
    <div className='relative w-100%  h-207 flex justify-center items-center flex-col gap-5 bg-[url("https://images.pexels.com/photos/4175070/pexels-photo-4175070.jpeg")]'>
      <div className='flex justify-center items-center rounded-2xl shadow-lg p-6 flex-col gap-5 bg-white/20 backdrop-blur-md border border-white/30'>
        <Inputbox 
        label = "From"
        amount = {amount}
        currencylist = {options}
        selectcurrency = {from}
        onchangecurrency = {(currency)=>setFrom(currency) }
        onchangeamount = {(amount)=> setAmount(amount)}
      />
      <Inputbox 
        label = "To"
        amount = {convertedamount}
        currencylist={options}
        selectcurrency={to}
        onchangecurrency={(Currency)=>setTo(Currency)}
        onchangeamount = {(currency)=>setConvertedAmount(convertedamount)}
      />
      <button type='submit' className='w-full bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold py-3 rounded-xl shadow-md transition duration-300' onClick={convert}>Convert {from.toUpperCase()} to {to.toUpperCase()}</button>
      <button className='absolute left-1/2 -translate-x-1/2 bottom-60 w-1/6 h-1/9 bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded-lg shadow-md transition duration-300 ' onClick={swap}>swap</button>
      </div>
    </div>
    </>
  )
}

export default App
