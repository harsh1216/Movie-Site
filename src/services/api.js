const API_KEY = "d6bd95a"
const BASE_URL = `http://www.omdbapi.com/?apikey=${API_KEY}`

export const getPopularMovies = async ({SearchWord}) => {
    
        SearchWord  = SearchWord || "Batman";
        const response = await fetch(`${BASE_URL}&s=${SearchWord}&page=1`);
    const data = await response.json();
    return data.Search;
    
}