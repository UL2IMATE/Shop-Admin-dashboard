import React from 'react'

const BarChart = ({title,data,total}) => {
  return (
    <div className='card'>
        <h2>{title}</h2>
        {
            data.map((item)=>(
                <div className='bar-row' key={item.label}>
                    <span className='bar-label'>{item.label}</span>
                    <div className='bar-track'>
                        <div className='bar' style={{width:(item.value / total)*100 + "%"}}></div>
                    </div>
                    <span className='bar-value'>{item.value}</span>
                </div>
            ))
        }
    </div>
  )
}

export default BarChart
