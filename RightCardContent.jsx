import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className='absolute  top-0 left-0 h-full w-fll p-8 flex flex-col justify-between'>
        <h2 className='bg-white text-m font-semibold rounded-full h-10 w-10 flex justify-center items-center'>{props.id+1}</h2>
        <div>
            <p className='text-m leading-relaxed text-white mb-1'>
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sunt inventore minus molestiae quaerat a ut.</p>
            <div className='flex justify-between'>
                <button className='bg-blue-600 text-white font-medium px-8 py-2 rounded-full mt-10 '>{props.tag}</button>
                <button className='bg-blue-600 text-white font-medium px-3 py-2 rounded-full mt-10 '><i class="ri-arrow-right-line"></i></button>
            </div>
            
        </div>
    </div>
  )
}

export default RightCardContent