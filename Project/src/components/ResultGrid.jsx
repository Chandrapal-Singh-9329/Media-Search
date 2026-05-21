import React from 'react'
import {useDispatch, useSelector} from 'react-redux';
import {fetchImage, fetchVideo, fetchGIF} from '../api/mediaApi'
import {useEffect} from 'react'
import {setResults,setLoading,setError} from '../redux/features/searchSlice';
import ResultCard from './ResultCard.jsx'



const ResultGrid = () => {
    const dispatch = useDispatch();
    const {query, activeTab,results, loading, error} = useSelector((store)=>store.search);

    const getData = async () => {
        try {
                let data = []
                dispatch(setLoading())
                if(activeTab==='photos')
                {
                    const res = await fetchImage(query);
                    data = res.data.results.map((item)=>({
                        id:item.id,
                        type:"photo",
                        title: item.alt_description,
                        thumbnail:item.urls.small,
                        src: item.urls.full,
                        url:item.links.html
                    }))
                } 
                
                if(activeTab==='videos')
                {
                    const res = await fetchVideo(query);
                    data = res.data.videos.map((item)=>({
                        id:item.id,
                        type:"video",
                        title:`${query} • ${item.duration}s` || "video",
                        thumbnail:item.image,
                        src:item.video_files[0].link,
                        url:item.url
                    }));
                } 

                if(activeTab==='gif')
                {
                    const res = await fetchGIF(query);
                    data = res.data.data.map((item)=>({
                        id: item.id,
                        type: "gif",
                        title: item.title,
                        thumbnail: item.images.preview_gif.url,
                        src: item.images.fixed_height.url,
                        url:item.url
                    }));
                } 

                dispatch(setResults(data));
            } 
            
        catch (error) {
            dispatch(setError(error.message))
        }
    }     


    useEffect(()=>{
        if(!query) return
        getData()
    },[query, activeTab])

    if(error) return <h1>Error</h1>
    if(loading) return <h1>Loading...</h1>
    
  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 p-6'>
        {results.map((item,idx)=>{
            return  <div  key={idx}>
                <div> <ResultCard item={item}/> </div>
            
            </div>
        })}
    </div>
  )}


export default ResultGrid
