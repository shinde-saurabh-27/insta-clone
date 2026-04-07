import React from 'react'

const UserCardSkeleton = ({count}) => {
  return (
    <>
        {Array.from({length: count}).map((_, idx)=>{
                return <div key={idx} className='px-4 py-2 flex gap-4'>
                        <div className='w-11 h-11 rounded-full bg-[#151a21]'></div>
                        <div className='flex flex-col gap-2.5'>
                                <div className='w-36 h-4 bg-[#151a21] rounded-md'></div>
                                <div className='w-24 h-4 bg-[#151a21] rounded-md'></div>
                        </div>
                </div>
        })}
    </>
  )
}

export default UserCardSkeleton
