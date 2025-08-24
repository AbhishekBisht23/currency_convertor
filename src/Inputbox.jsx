import React from "react";

function Inputbox({
    label,
    amount,
    onchangeamount,
    selectcurrency, 
    onchangecurrency,
    currencylist =[],
    classname= ""}
)
{

    return (
        <div className={`bg-white w-3xl h-40 flex justify-between py-5 px-20 rounded-4xl text-xl ${classname}`}>
            <div className="flex-col flex justify-around">
                <label className="text-gray-400" htmlFor="">{label}</label>
                <input className="border-1 rounded-xl" type="number" placeholder="amount" value={amount} onChange={(e)=> onchangeamount && onchangeamount(Number(e.target.value))}/>
            </div>
            <div className="flex flex-col justify-around ">
                <label htmlFor="" className="text-gray-400">Currency Type</label>
                <select className="border-1 rounded-xl" name="" id="" value={selectcurrency} onChange={(e)=> onchangecurrency && onchangecurrency(e.target.value)}>
                    {currencylist.map((currency)=>(
                        <option key={currency} value={currency}>{currency}</option>
                    ))}
                </select>

            </div>
        </div>
    )
}
export default Inputbox;