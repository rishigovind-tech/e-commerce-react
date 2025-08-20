import React from 'react'

const Loading = () => {
  return (
    <div className="flex items-center justify-center">
      <div className="w-5 h-5 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin mr-2"></div>
      <span>Loading...</span>
    </div>
  )
}

export default Loading