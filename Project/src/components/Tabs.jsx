import React from 'react'
import {useDispatch, useSelector} from 'react-redux';
import {setActiveTab} from '../redux/features/searchSlice'


const Tabs = () => {
    const tabs = ['photos', 'videos', 'gif']
    const dispatch= useDispatch();
    const activeTab = useSelector((state)=> state.search.activeTab)
  return (
    <div className='flex gap-5 p-10 '>
        {
            tabs.map((elem, idx)=>{
                return(
                    <button key={idx} className={` ${(activeTab===elem ? 'bg-blue-700' : 'bg-gray-700')} px-4 py-2 mx-2 my-2 rounded cursor-pointer border-2 uppercase`} onClick={()=>{
                        dispatch(setActiveTab(elem))
                    }}>
                        {elem}
                    </button>

                )
            })
        }

      
    </div>
  )
}

export default Tabs
