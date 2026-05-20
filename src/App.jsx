import { useState ,useEffect, useCallback } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

  function App() {
  const[currency ,setCurrency] =useState('INR')
  const[convertedcurr ,setConvertedCurr] =useState('USD')
  const [amount,setAmount] = useState()
  const [ConvertedAmount,setConvertedAmount] = useState('')
  const[data,setData] = useState({})
    useEffect(()=>{
      fetch(`https://v6.exchangerate-api.com/v6/74feffd75f2da1818ee3eb0e/latest/${currency}`
      ).then((res)=>{
        return res.json()
      }).then((res)=>{
         setData(res.conversion_rates)
      })
      console.log(currency);
    },[currency])
       
   const swap = useCallback(()=>{
     setAmount(ConvertedAmount)
        console.log(ConvertedAmount);
   },[ConvertedAmount,amount,convertedcurr,currency])

    const convert = useCallback(()=>{
        setConvertedAmount(amount * data[convertedcurr])
             
    },[amount, data, convertedcurr,ConvertedAmount,swap])
   
  
  return (
    <div className="w-full h-screen bg-cover bg-center flex items-center justify-center "
     style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1642104704074-907c0698cbd9?q=80&w=1974&auto=format&fit=crop')",
        }}>
      <div className="w-full max-w-md bg-transparent  rounded-2xl p-6 shadow-2xl">
        <h1 className="text-3xl font-bold text-center text-orange-500 mb-8">
          Currency Converter
        </h1>

        <div className="bg-[#7594be] rounded-xl p-4 mb-4">
          <div className="flex justify-between items-center mb-2">
            <label className="text-gray-300 text-sm">From</label>

            <select className="bg-[#475569] text-white px-3 py-2 rounded-lg outline-none"
             value={currency}
             onChange={(e)=>setCurrency(e.target.value)}
            >
              {
                Object.keys(data).map((flags)=>(
                    <option key={flags}>{flags}</option>
                )
                )
              }
            </select>
          </div>

          <input
            type="number"
            placeholder="Enter amount"
            className="w-full bg-transparent text-white text-2xl outline-none"
            value={amount}
            onChange={(e)=>setAmount(Number(e.target.value))}
          />
        </div>

        <div className="flex justify-center mb-4">
          <button className="bg-blue-500 hover:bg-blue-600 transition-all duration-200
           text-white px-5 py-2 rounded-xl font-semibold"
           onClick={swap}
           >
            Swap
          </button>
        </div>

        <div className="bg-[#748fb4] rounded-xl p-4 mb-6">
          <div className="flex justify-between items-center mb-2">
            <label className="text-gray-300 text-sm">To</label>

            <select className="bg-[#475569] text-white px-3 py-2 rounded-lg outline-none"
             value={convertedcurr}
             onChange={(e)=>setConvertedCurr(e.target.value)}
            >
              {
                Object.keys(data).map((flags)=>(
                    <option key={flags}>{flags}</option>
                )
                )
              }
            </select>
          </div>

          <input
            type="number"
            placeholder="Converted amount"
            className="w-full bg-transparent text-white text-2xl outline-none"
            value={ConvertedAmount}
            
            readOnly
          />
        </div>

        <button className="w-full bg-orange-500 hover:bg-orange-600 transition-all 
        duration-200 text-white py-3 rounded-xl text-lg font-semibold"
        onClick={convert}
        >
          Convert
        </button>
      </div>
    </div>
  );
}

export default App
