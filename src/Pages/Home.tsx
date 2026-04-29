import {useState, useEffect} from 'react'
import { getPopularMovies } from '../Services/tmdbApi'
import { type Movie } from '../types'
import MovieCard from '../components/MovieCard'
import Hero from '../components/Hero'


export default function Home(){
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState<boolean>(true)

    useEffect(() =>{
        const fetchMovies = async () => {
            try{
                const data = await getPopularMovies();
                setMovies(data.results);
                console.log(data);
                
            } catch(error){
                console.error(`Failed to fatch movies: ${error}`);
            } finally {
                setLoading(false);
            }
        }
        fetchMovies();
    }, [])

    if (loading){
        return <div>Loading Movies ...</div>
    }

    const featuredMovie = movies.length > 0 ? movies[0] : null
    
    return(
        <div className="home-container">
           {featuredMovie && <Hero movie={featuredMovie as any}/>} // simply waiting till the movie data is actually finished downloading before showing the Hero section.
            <h1>Popular Movies</h1>
            <div className="movie-grid">
                {movies.slice(1).map(movie => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </div>
    )
}