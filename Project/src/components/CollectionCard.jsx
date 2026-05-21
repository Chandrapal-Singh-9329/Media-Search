import React from 'react'
import {removeCollection, removeToast} from '../redux/features/collectionSlice'
import {useDispatch} from 'react-redux';

const CollectionCard = ({item}) => {
    const dispatch = useDispatch();

    const removeFromCollection=(item)=>{
        dispatch(removeCollection(item.id))
        dispatch(removeToast())
    }
  return (
    <div>
      <div className="relative h-80 rounded-xl overflow-hidden bg-zinc-200 group">
      <div className="h-full w-full">
        {item.type === "photo" && (
          <img
            src={item.src}
            className="h-full w-full object-cover"
            alt={item.title}
          />
        )}

        {item.type === "video" && (
          <video
            src={item.src}
            className="h-full w-full object-cover"
            controls
          />
        )}

        {item.type === "gif" && (
          <img
            src={item.src}
            className="h-full w-full object-cover"
            alt={item.title}
          />
        )}
      </div>

      <div
        className={`absolute left-0 w-full p-3 bg-gradient-to-t from-black/80 to-transparent
            ${item.type === "video" ? "bottom-14" : "bottom-0"}`}
      >
        <div className="flex justify-between items-end gap-3">
          <h2 className="text-white text-sm font-medium leading-snug max-w-[75%] capitalize">
            {item.title}
          </h2>

          <button
            onClick={() =>removeFromCollection(item)}
            className="bg-indigo-600 active:scale-95 text-white rounded px-3 py-1 cursor-pointer shrink-0"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
    </div>
  )
}

export default CollectionCard
