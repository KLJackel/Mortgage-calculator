import React from 'react'
import { GiReceiveMoney } from 'react-icons/gi'

function Header( {header, description} ) {
  return (
    <>
        <div className="flex flex-col justify-center bg-blue-500 text-white p-4">
            <h1 className="font-bold text-center text-2xl ">{header}</h1>
            <GiReceiveMoney className="order-3 text-4xl mr-auto ml-auto mt-2"/>
            <p className="text-center text-white mt-2">{description}</p>
        </div>
    </>
  )
}

export default Header