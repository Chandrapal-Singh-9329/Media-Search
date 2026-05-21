import React from 'react'
import {useState} from 'react';
import {setQuery} from "../redux/features/searchSlice"
import {useDispatch} from 'react-redux';

const SearchBar = () => {
  const [text, setText] = useState('')
  const dispatch = useDispatch();

  const submitHandler=(e)=>{
    e.preventDefault();
    dispatch(setQuery(text));
    console.log(text)
    setText('');
  }


  return (
    <div>
    <form onSubmit={(e)=>{submitHandler(e)}} className='bg-[var(--c2)]'>


        <input value={text} onChange={(e)=>{
          setText(e.target.value)
        }} required  type='text' placeholder='Search anything...' className='px-4 py-6 mx-2.5 my-5 border-2 rounded-2xl text-2xl '/>

        <button className='active:scale-95 px-6 py-4 mx-2.5 my-5 border-2 rounded-2xl text-2xl bg-green-400 cursor-pointer'>Search</button>
    </form>
      
    </div>
  )
}

export default SearchBar