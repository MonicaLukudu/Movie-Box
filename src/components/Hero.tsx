import { FaPlay } from "react-icons/fa";
import { IoIosInformationCircle } from "react-icons/io";

interface Movie {
  title: string;
  name: string;
  overview: string;
  backdrop_path: string;
}

interface HeroProps {
    movie: Movie | null;
}

export default function Hero({movie}: HeroProps) {
    if(!movie) return null;

    const backdropUrl = `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    return(
        <section className="Hero" style={{'--hero-img': `url(${backdropUrl})`} as React.CSSProperties}>
            <div className="overlay">
                <div className="content">
                    <h1 className="title">{movie.title || movie.name}</h1>
                    <p className="description">{movie.overview}</p>

                    <div className="buttons">
                        <button className="play-btn"> 
                            <FaPlay /> Play
                        </button>
                        <button className="info-btn"> 
                            <IoIosInformationCircle /> More Info
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}