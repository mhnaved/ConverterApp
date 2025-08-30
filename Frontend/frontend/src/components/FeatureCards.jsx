import React from 'react'

function FeatureCards({Icon, title, description, color}) {
  return (
    <div className='bg-amber-100 shadow-md rounded-2xl p-6 flex flex-col items-center hover:shadow-lg transition'>
<Icon className={`w-12 h-12 ${color}`}/>
<h3 className='text-lg font-semibold mt-4'>{title}</h3>
<p className="text-gray-600 mt-2 text-sm">{description}</p>
    </div>
  )
}

export default FeatureCards