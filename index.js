const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
const dotenv = require('dotenv');

const app = express();
const port = 3000;
dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

app.get('/', (req, res) => {
  res.sendFile('public/index.html', { root: __dirname });
});

app.get('/groups', async (req, res) => {
  console.log('Attempting to get all Groups');

  const { data, error } = await supabase
    .from('movie_groups')
    .select()
    .order('created_at', { ascending: false })
    .limit(5);

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to retrieve your data',
    });
  } else {
    console.log(`Recieved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.post('/groups', async (req, res) => {
  console.log('Attempting to add Group');
  console.log(`Request: ${JSON.stringify(req.body)}`);

  const groupName = req.body.groupName;
  const members = req.body.members;
  const topMovie = req.body.topMovie;

  const { data, error } = await supabase
    .from('movie_groups')
    .insert([
      {
        group_name: groupName,
        members: members,
        top_movie: topMovie,
      },
    ])
    .select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to save your data',
    });
  } else {
    console.log(`Saved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.get('/movies', async (req, res) => {
  console.log('Attempting to get Movies');

  const genres = req.query.genres;
  const rating = req.query.certification;
  const runtime = req.query.runtime;

  const url = `https://api.themoviedb.org/3/discover/movie?with_genres=${genres}&certification_country=US&certification.lte=${rating}&with_runtime.lte=${runtime}&sort_by=popularity.desc`;

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${process.env.TMDB_TOKEN}`,
    },
  });
  const data = await response.json();

  if (!response.ok) {
    console.log(`Error: ${JSON.stringify(data)}`);
    res.statusCode = 500;
    res.json({
      message: 'Uh Oh! An error occurred when attempting to get movies!',
    });
  } else {
       const movies = [];
    for (let i = 0; i < data.results.length && i < 10; i++) {
      movies.push({
        title: data.results[i].title,
        genreIds: data.results[i].genre_ids,
        poster: `https://image.tmdb.org/t/p/w342${data.results[i].poster_path}`,
        overview: data.results[i].overview,
      });
    }
    res.json(movies);
  }
});
app.listen(port, () => {
  console.log(`App is available on port: ${port}`);
});