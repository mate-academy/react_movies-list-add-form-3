import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { TextField } from '../TextField';

export const NewMovie = () => {
  /* Bump this key after each successful submit so every TextField
     inside the form resets its internal “touched” flags. */
  const [renderKey, setRenderKey] = useState(0);

  return (
    <form key={renderKey} className="space-y-6">
      <h2 className="text-2xl font-semibold">Add a movie</h2>

      <TextField
        label="Title"
        error={''}
        // {...register('title')}
      />

      <TextField label="Description" error={''} />

      <TextField label="Image URL" placeholder="https://…" error={''} />

      <TextField label="Imdb URL" placeholder="https://imdb.com/…" error={''} />

      <TextField label="Imdb ID" placeholder="tt1234567" error={''} />

      <button
        type="submit"
        data-cy="submit-button"
        className="btn btn-primary w-full"
      >
        Add
      </button>
    </form>
  );
};
