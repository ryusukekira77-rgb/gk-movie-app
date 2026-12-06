import React, { useEffect, useState } from 'react'
import './NewMovieDetail.css'
import { useNavigate, useParams } from 'react-router-dom'

function NewMoviedetail() {
    const [user, setUser] = useState()
    const [err, setErr] = useState()
    const navigate = useNavigate()
    const { id } = useParams()
    function set() {
        navigate(-1)
    }

    useEffect(() => {
        const fetchData = async () => {
            const key = "1e813dba6f77674d7e3604038542475c";
            try {

                const response = await fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${key}`);

                const data = await response.json()
                setUser(data)
            }
            catch (err) {
                setErr(err.message)
            }
        }
        fetchData()

    }, [id])

    if (!user) {
        return <h2 style={{ color: "white", textAlign: "center", marginTop: "50px" }}>Loading...</h2>
    }

    return (
        <div>
            <div className='detail-container'>
                <div className='detail-card'>
                    {
                        <img src={`https://image.tmdb.org/t/p/w500${user.poster_path}`} alt={user.title || "Movie Poster"}/>

                    }
                </div>
                <div className='detail-info'>
                    <h1>{user.title}</h1>
                    <p><strong>Release Date:</strong>{user.release_date}</p>
                    {err && <p style={{ color: "#ff6b6b", textAlign: "center" }}>{err}</p>}
                    <p>
                        <strong>Rating:</strong>{user.vote_average.toFixed(1)}
                    </p>
                      
                      <p><strong>Runtime:</strong>{user.runtime} minutes</p>
                      <p><strong>Language:</strong>{user.original_language}</p>

                    <div className="button-group">
                        <button className="watch-button" onClick={()=>navigate(`/WatchMovie/${id}`,{state:{title:user.title,imdb:user.imdb_id,},})}>▶ Play Now</button>
                        <button className="back-button" onClick={set}>Go back</button>
                    </div>
                </div>



            </div>



        </div>
    )
}

export default NewMoviedetail
