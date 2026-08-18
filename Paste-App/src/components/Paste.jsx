import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { removeFromPastes } from '../redux/pasteSlice'
import toast from 'react-hot-toast'

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes)
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const filteredData = pastes.filter((paste) => paste.title.toLowerCase().includes(searchTerm.toLowerCase()));

  function handleEdit(pasteId){
    navigate(`/?pasteId=${pasteId}`)
  }
  function handleView(pasteId){
    navigate(`/pastes/${pasteId}`)
  }
  function handleDelete(pasteId){
    dispatch(removeFromPastes(pasteId));
  }
  function handleCopy(content){
    navigator.clipboard.writeText(content)
    toast.success("Copied to clipboard!")
  }
  function handleShare(pasteId){
    const link = `${window.location.origin}/pastes/${pasteId}`
    navigator.clipboard.writeText(link)
    toast.success("Share link copied!")
  }

  return (
    <div className="flex flex-col items-center mt-4">
      <input type="search"
      className='p-2 rounded-2xl w-3/5'
      placeholder='Search here'
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)} />
      <div className='flex flex-col gap-4 mt-4 w-3/5'>
        {
        filteredData.length > 0 &&
        filteredData.map((paste) => {
          return (
          <div key={paste._id} className='p-4 rounded-2xl bg-cyan-600'>
            <h3 className='text-lg font-bold text-white'>{paste.title}</h3>
            <p className='text-white mt-2 whitespace-pre-wrap'>{paste.content}</p>

           <div className='flex flex-row gap-4 justify-evenly mt-4'>
             <button onClick={() => handleEdit(paste?._id)} className='bg-white text-cyan-600 px-4 py-2 rounded-2xl hover:bg-gray-200'>Edit</button>
            <button onClick={() => handleView(paste?._id)} className='bg-white text-cyan-600 px-4 py-2 rounded-2xl hover:bg-gray-200'>View</button>
            <button onClick={() => handleDelete(paste?._id)} className='bg-white text-cyan-600 px-4 py-2 rounded-2xl hover:bg-gray-200'>Delete</button>
            <button onClick={() => handleCopy(paste?.content)} className='bg-white text-cyan-600 px-4 py-2 rounded-2xl hover:bg-gray-200'>Copy</button>
            <button onClick={() => handleShare(paste?._id)} className='bg-white text-cyan-600 px-4 py-2 rounded-2xl hover:bg-gray-200'>Share</button>
           </div>
          </div>
          )
         
        })}
        {filteredData.length === 0 && (
          <p className="text-center text-gray-500">No pastes found</p>
        )}
      </div>
    </div>
  )
}

export default Paste
