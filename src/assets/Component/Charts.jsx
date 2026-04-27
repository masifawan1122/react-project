import React from 'react'
import ApexChart from './ApexChart'
import Column from './Column'

const Charts = () => {
  return (
    <>
    <div className="grid grid-cols-3 gap-4">
        <div className="bg-white p-3">
            <p>Total Sales</p>
            <p>$21,845</p>
          
              <ApexChart/>
        </div>
        <div className="">
            <Column/>
        </div>
    </div>
    </>
  )
}

export default Charts