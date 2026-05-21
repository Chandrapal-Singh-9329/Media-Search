import React from 'react'
import {useSelector, useDispatch} from 'react-redux';
import CollectionCard from '../components/CollectionCard'
import {clearCollection} from '../redux/features/collectionSlice'


const CollectionPage = () => {
  const collection = useSelector((state)=> state.collection.items);
  const dispatch = useDispatch();

  const clearAll=()=>{
    dispatch(clearCollection())
  }
  return (
    <div>
      <div className='flex justify-between mb-6'>
        {collection.length > 0 ? (<div>
        <h2 className='text-2xl font-medium my-4'>Your Collection</h2>
        <button onClick={()=>{
          clearAll()
        }} className='active:scale-95 transition cursor-pointer bg-red-600 px-8 py-3 text-lg font-medium rounded my-4'>Clear Collections</button>
      </div>)
      
      :  (<div className='w-full flex justify-center pt-10'>
  <h2 className='text-5xl font-medium text-center'>
    Collection is Empty
  </h2>
</div>)
       }
       </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 p-6'>
      {collection.map((item,idx)=>{
        return <div key={idx}> <CollectionCard item={item} /></div>
      })}
    </div>

    </div>
    
  )
}

export default CollectionPage
