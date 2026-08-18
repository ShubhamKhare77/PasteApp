import React from 'react'
import { useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'

const ViewPaste = () => {
  const { id } = useParams()
  const paste = useSelector((state) => state.paste.pastes.find((p) => p._id === id))

  if (!paste) {
    return <div className="text-center mt-10 text-xl">Paste not found</div>
  }

  return (
    <div className="flex flex-col items-center mt-8 px-4">
      <div className="w-3/5">
        <h1 className="text-3xl font-bold mb-2">{paste.title}</h1>
        <p className="text-sm text-gray-500 mb-4">
          Created: {new Date(paste.createdAt).toLocaleString()}
        </p>
        <textarea
          className="w-full p-4 rounded-2xl border border-gray-300 bg-gray-50"
          value={paste.content}
          readOnly
          rows={20}
        />
      </div>
    </div>
  )
}

export default ViewPaste
