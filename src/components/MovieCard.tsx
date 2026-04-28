import { type Movie } from '../types'
import { Link } from 'react-router-dom'

interface MovieCardProps{
    movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps){
    const imgUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

    return(
        <div>
        <Link to={`/movie/${movie.id}`} className='movie-card'>
            <img src={imgUrl} alt="movie-title" />
            <div>
                <h3>{movie.title}</h3>
                <span>{movie.vote_average.toFixed(1)} ⭐</span>
            </div>
        </Link>
        </div>
    )
}