import {useState, useEffect} from 'react'
import { getPopularMovies } from '../Services/tmdbApi'
import { type Movie } from '../types'
import MovieCard from '../components/MovieCard'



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

    return(
        <div className="home-container">
            <h1>Popular Movies</h1>
            <div className="movie-grid">
                {movies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </div>
    )
}