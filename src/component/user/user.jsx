import React from 'react'
import { useParams } from 'react-router-dom'

const User = () => {
  const { userid } = useParams()
  return (
    <div className='bg-red-600 text-3xl text-black text-center p-4'>
      User: {userid}
    </div>
  )
}

export default User
