import axios from 'axios';
const UNSPLASH_KEY= import.meta.env.VITE_UNSPLASH_KEY;
const GIPHY_KEY = import.meta.env.VITE_GIPHY_KEY;
const PEXELS_KEY= import.meta.env.VITE_PEXELS_KEY;

export const fetchImage = async (query ,page=1 , per_page=30) => {
    const res = await  axios.get('https://api.unsplash.com/search/photos',{
        params:{query, page , per_page,  content_filter: "high"},
        headers:{Authorization:`Client-ID ${UNSPLASH_KEY}`}
    });  
    return res; 
}


export const fetchVideo = async (query ,per_page=20) => {
    const res = await  axios.get('https://api.pexels.com/v1/videos/search',{
        params:{query,per_page},
        headers:{Authorization:PEXELS_KEY}
    });   
    return res;
}


export const fetchGIF = async (query ,offset=1 , limit=30) => {
    const res = await  axios.get('https://api.giphy.com/v1/gifs/search',{
       params: {
        api_key: GIPHY_KEY,
        q: query,
        limit,
        offset,
        rating: "pg",    
        bundle: "messaging_non_clips"
      }
    });   
    return res
    
}