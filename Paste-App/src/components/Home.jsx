import React from "react";
import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { addToPastes, updateToPastes } from "../redux/pasteSlice";
import { useDispatch, useSelector } from "react-redux";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParam, setSearchParam] = useSearchParams();
  const pasteId = searchParam.get("pasteId");
  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.paste.pastes);

  const existingPaste = useMemo(() => {
    if (!pasteId) return null;
    return allPastes.find((p) => p._id === pasteId) || null;
  }, [pasteId, allPastes]);

  const displayTitle = existingPaste ? existingPaste.title : title;
  const displayValue = existingPaste ? existingPaste.content : value;

  function createPaste() {
    const paste = {
      title: displayTitle,
      content: displayValue,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };
    if (pasteId) {
      dispatch(updateToPastes(paste));
    } else {
      dispatch(addToPastes(paste));
    }
    setTitle("");
    setValue("");
    setSearchParam({});
  }


  return (
    <div className="flex flex-col place-items-center ">
      <div className=" w-3/5 flex flex-row gap-4">
        <input
          type="text"
          className="p-2 rounded-2xl w-4/5"
          placeholder="Enter title here..."
          value={displayTitle}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button 
        className="bg-blue-500 text-white p-2 rounded-2xl w-1/5"
        onClick={createPaste}>
          {pasteId ? "Update Paste" : "Create Paste"}
        </button>
      </div>
      <div className="flex flex-col w-3/5">
        <textarea
          className="p-2 rounded-2xl mt-4 w-"
          placeholder="Enter paste content here..."
          value={displayValue}
          onChange={(e) => setValue(e.target.value)}
          rows={20}
        ></textarea>
      </div>
    </div>
  );
};

export default Home;
