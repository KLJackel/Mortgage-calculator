import React from 'react'
import {useState} from 'react'
import { jsPDF } from "jspdf";

function OutputData( {customerInput, totalAmountToRepay, annualData} ) {



  return (

       <>
        <div className="grid grid-cols-1 gap-4 p-4 text-white mr-auto ml-auto w-1/2">
            <p>Borrowing a total of <b>£{customerInput.totalAmountBorrowed}</b> with an interest rate of <b>{customerInput.interestRate}%</b> over <b>{customerInput.loanTerm}</b> years</p>
        </div>
        <table className="h-4 ml-auto mr-auto w-1/2 border-collapse border-white">
            <thead  className="bg-blue-500 border-collapse">
                <tr className="grid grid-cols-2 text-white">
                    <th className="border text-center p-3">Total Amount to Repay</th>
                    <th className="border text-center p-3">Monthly Payment</th>
                </tr>
            </thead> 
            <tbody className="bg-blue-500">
                <tr className="grid grid-cols-2  text-white">
                    <td className="border text-center p-3">£{totalAmountToRepay.totalDebt.toFixed(2)}</td>
                    <td className="border text-center p-3">£{totalAmountToRepay.monthlyPayment.toFixed(2)}</td>
                </tr>
            </tbody>
        </table>
        <div className="grid grid-cols-1 gap-3 p-4 text-white mt-2 mr-auto ml-auto w-1/2">
            <p>Year by Year Breakdown</p>
        </div>
        <table className="h-4 ml-auto mr-auto w-1/2 border-collapse border-white mt-4">
            <thead className="bg-blue-500 border-collapse">
                <tr className="grid grid-cols-2 text-white">
                    <th className="border text-center p-3">Year</th>
                    <th className="border text-center p-3">Amount Paid</th>
                </tr>
            </thead>
            <tbody className="bg-blue-500">
                    { annualData.map((data, index) => (
                        <tr key={index} className="grid grid-cols-2  text-white">
                            <td className="border text-center p-3">{data.Year}</td>
                            <td className="border text-center p-3">£{data.AmountPaid}</td>
                        </tr>
                    )) }
            </tbody>
        </table>
        <button 
            className="bg-blue-500 block hover:bg-blue-700 text-white font-bold py-2 px-4 border border-blue-700 rounded mt-4 ml-auto mr-auto mb-3 w-1/4"
            onClick={() => {
                const doc = new jsPDF();
                doc.text(`Borrowing a total of £${customerInput.totalAmountBorrowed} with an interest rate of ${customerInput.interestRate}% over ${customerInput.loanTerm} years`, 10, 10);
                doc.text(`Total Amount to Repay: £${totalAmountToRepay.totalDebt.toFixed(2)}`, 10, 20);
                doc.text(`Monthly Payment: £${totalAmountToRepay.monthlyPayment.toFixed(2)}`, 10, 30);
                doc.text('Year by Year Breakdown:', 10, 40);
                annualData.forEach((data, index) => {
                    doc.text(`Year ${data.Year}: £${data.AmountPaid}`, 10, 50 + (index * 10));
                });
                doc.save('mortgage_calculation.pdf');
            }}        
        >
            Download PDF of Results
        </button>
    </>
  )
}

export default OutputData