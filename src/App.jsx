import { useState } from 'react'
import './App.css'
import Header from './Header.jsx'
import UserInput from './UserInput.jsx'
import OutputData from './OutputData.jsx'

function App() {
  const [customerInput, setCustomerInput] = useState({
          totalAmountBorrowed: 1000,
          interestRate: 4.5,
          loanTerm: 25
      })

    const [totalAmountToRepay, setTotalAmountToRepay] = useState({
      totalDebt: 0,
      monthlyPayment: 0
    });
  
      const handleInputChange = (field, newValue) => {
          setCustomerInput(prev => ({
              ...prev,
              [field]: newValue
          }))
      }

      const annualData = [];

     for (let i = 1; i <= customerInput.loanTerm; i++) {
         annualData.push({
             Year: i,
             AmountPaid: (totalAmountToRepay.monthlyPayment * 12 * i).toFixed(2)
         });
     }

    function handleCalculate() {
        setTotalAmountToRepay(prev => ({
            ...prev,
            totalDebt: customerInput.totalAmountBorrowed * (1 + (customerInput.interestRate / 100))
        })); 
        setTotalAmountToRepay(prev => ({
            ...prev,
            monthlyPayment: prev.totalDebt / (customerInput.loanTerm * 12)
        }));
       
      }

    const checkAmountBorrowed = customerInput.totalAmountBorrowed >= 0
    const checkInterestRate = customerInput.interestRate >= 0
    const checkLoanTerm = customerInput.loanTerm >= 0


  return (
    <>
     <Header header="Mortgage Calculator" description="Calculate your mortgage payments over time." />
     <UserInput customerInput={customerInput} handleInputChange={handleInputChange} handleCalculate={() => handleCalculate()} />
    {!checkAmountBorrowed || !checkInterestRate || !checkLoanTerm ? <p className="text-white text-center mt-8 text-2xl">Make sure all values are positive.</p> : <OutputData customerInput={customerInput} totalAmountToRepay={totalAmountToRepay} annualData={annualData} />}
    
    </>
  )
}


export default App
