import React from 'react';
import { Movie } from '../../types/Movie';

type Props = {
  movie: Movie;
};

export const MovieCard: React.FC<Props> = ({ movie }) => (
  <div className="card w-full bg-base-100 shadow-xl" data-cy="movie-card">
    <div className="overflow-hidden rounded-lg">
      <figure className="aspect-[4/3] w-full">
        <img
          src={movie.imgUrl}
          alt="Film logo"
          className="object-cover w-full h-full"
        />
      </figure>
    </div>

    <div className="card-body">
      <div className="flex items-center space-x-3">
        <div className="shrink-0">
          <figure className="w-12 h-12">
            <img
              src="images/imdb-logo.jpeg"
              alt="imdb"
              className="object-contain w-full h-full"
            />
          </figure>
        </div>

        <div className="grow">
          <p className="card-title text-lg">{movie.title}</p>
        </div>
      </div>

      <div data-cy="movie-content" className="mt-3 text-base">
        {movie.description}
        <br />
        <a href={movie.imdbUrl} className="link link-primary">
          IMDB
        </a>
      </div>
    </div>
  </div>
);
