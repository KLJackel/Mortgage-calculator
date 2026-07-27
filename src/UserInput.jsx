import React from 'react'
import {useState} from 'react'

function UserInput( {customerInput, handleInputChange, handleCalculate} ) {


  return (
    
    <>
        <section className="grid grid-cols-1 gap-4 p-4 text-white rounded-md">
            <div className="flex content-center justify-center">
                <label htmlFor="totalAmountBorrowed" className="p-2">Total amount borrowed: </label>
                <input 
                    className="bg-blue-500 text-white rounded-md p-2 focus:bg-blue-800"
                    type="number" 
                    required 
                    value={customerInput.totalAmountBorrowed} 
                    onChange={(e) => handleInputChange('totalAmountBorrowed', e.target.value)} />
            </div>
            <div className="flex content-center justify-center">
                <label htmlFor="interestRate" className="p-2">Interest Rate %: </label>
                <input 
                    className="bg-blue-500 text-white rounded-md p-2 focus:bg-blue-800"
                    type="number" 
                    required 
                    value={customerInput.interestRate} 
                    onChange={(e) => handleInputChange('interestRate', e.target.value)} />
            </div>
            <div className="flex content-center justify-center">
                <label htmlFor="loanTerm" className="p-2">Loan Term (years): </label>
                <input 
                    className="bg-blue-500 text-white rounded-md p-2 focus:bg-blue-800"
                    type="number" 
                    required 
                    value={customerInput.loanTerm} 
                    onChange={(e) => handleInputChange('loanTerm', e.target.value)} />
            </div>
            <button 
                className="m-auto w-1/5 cursor-pointer hover:bg-blue-800 bg-blue-500 text-white rounded-md p-2"
                onClick={handleCalculate}
            >Calculate</button>
        </section>
    </>
  )
}

export default UserInput