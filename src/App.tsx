import { MoviesList } from './components/MoviesList';
import { NewMovie } from './components/NewMovie';
import moviesFromServer from './api/movies.json';
import './index.css';

export const App = () => {
  return (
    <div className="grid min-h-screen grid-cols-[1fr_400px] gap-x-5">
      <div className="p-5">
        <MoviesList movies={moviesFromServer} />
      </div>
      <div className="p-5 border-l border-base-300">
        <NewMovie />
      </div>
    </div>
  );
};
