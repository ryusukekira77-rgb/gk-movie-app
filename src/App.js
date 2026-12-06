import React from 'react'
import { BrowserRouter, Route, Routes } from "react-router-dom";
import NewMovie from './NewMovie';
import NewMovieDetail from './NewMovieDetail'
import MovieWatch from './MovieWatch'

function App() {
  return (
    <div>
       <BrowserRouter>

      <Routes>
        <Route path="/" element={<NewMovie />} />
        <Route path="Movie/:id" element={<NewMovieDetail />} />
        <Route path="/WatchMovie/:id" element={<MovieWatch />} />
      </Routes>


    </BrowserRouter>
      
    </div>
  )
}

export default App
