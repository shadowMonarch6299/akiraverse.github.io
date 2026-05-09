
const carouselInner = document.getElementById('carousel-inner');
const cardItem = document.getElementById('row');
const topItem = document.getElementById('airing');
 const resultsDiv = document.getElementById('movie-data');
        const searchInput = document.getElementById('keywords');

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxODhlNDQ0NmMzYWNkNjY0MDM4MzZlZmQ5NGI1YTdhNiIsIm5iZiI6MTcyODU0Njk3NS4zNzM3NDEsInN1YiI6IjY2NzJlNjNjZDlkM2Q3ODVjMGEzYTBhYyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.E0x35a_mOQVR9Y6Nmphya2KE_e4YD6lJ-zIwp8RDTfc'
  }
};
/*fetch('https://api.themoviedb.org/4/movie/popular?language=en-US&page=1', options)
  .then(response => response.json())
  .then(data => {
    const list = data.results;
    list.map((item) => {
      const name = item.title;
      const poster = item.poster_path;
      const des = item.overview;
      const rate = item.vote_average;
      const movie = `<div class="movie-card"><img src="https://image.tmdb.org/t/p/w500${poster}">
      <h3 id="T" onClick="f1()">${name}</h3><p>Rating: ${rate}/10 ⭐</p>
      </div>
      
      `
      document.querySelector('.movie-list').innerHTML += movie;
    })
  })*/

  fetch('https://api.themoviedb.org/3/movie/popular?language=en-US&page=1', options)
.then(response => response.json())
.then(data => {
  console.log(data);
  data.results.forEach((item, index) => {
    const isActive = index === 0 ? 'active' : '';
  const id = item.id;
   const media = "movie";
  const imageUrl = item.backdrop_path;
  const poster = item.poster_path;
  const title = item.title;
  const des = item.overview;
  const carouselItem = document.createElement('div');
  carouselItem.className = `carousel-item ${isActive}`;

   const basePath = `?id=`+id+`&type=`+media+`` // Define your base path here
  const fileName = `movi.html`; // Customize the file name as needed
  const link = `${fileName}${basePath}`;

  carouselItem.innerHTML = `
       <img src="https://image.tmdb.org/t/p/original${imageUrl}" id="car-img"  class=" d-block" alt="${title}">
       <div class="carousel-caption">
        <div class="post">
                  <img src="https://image.tmdb.org/t/p/original${poster}">
                  </div> 
                  <div class="details">
                        <h1>${title}</h1>
                        <p>${des ? des.substring(0, 100) + '...' : 'No description available.'}</p>
                        <a href="${link}" class="btn btn-primary">Watch Now</a>
                        </div>
                    </div>
                    <div class="overlay"></div>
                    <div class="overlay-2"></div>
                    <div class="overlay-3"></div>
        `;

        carouselInner.appendChild(carouselItem);
 
  })
    })


  

  fetch('https://api.themoviedb.org/3/trending/all/day', options)
  .then(response => response.json())
  .then(data => {
    data.results.slice(0, 10).forEach((item) => {
      //console.log(item);
      const id = item.id;
       const media = item.media_type;
      const poster = item.poster_path;
      const title = item.title;
      const cards = document.createElement('li');
      cards.className = 'swiper-slide';
    
       const basePath = `?id=`+id+`&type=`+media+`` // Define your base path here
      const fileName = `movi.html`; // Customize the file name as needed
      const link = `${fileName}${basePath}`;
    
      cards.innerHTML = `
           <a href="${link}"><img src="https://image.tmdb.org/t/p/original${poster}" class="card-img-top" alt="${title}" height="100%"  data-bs-toggle="popover" title="${title}" data-bs-content="" id="popover" ></a>
          </a>
      `;
    
      cardItem.appendChild(cards);
});
})


fetch('https://api.themoviedb.org/3/movie/top_rated', options)
.then(response => response.json())
.then(data => { 
 
 data.results.forEach((item) => {
    const id = item.id;
     const media = "movie";
    const poster = item.poster_path;
    const title = item.title;
    const cards = document.createElement('div');
  cards.className = 'card-master';
  cards.id = 'topairing';

  const basePath = `?id=`+id+`&type=`+media+`` // Define your base path here
  const fileName = `movi.html`; // Customize the file name as needed
  const link = `${fileName}${basePath}`;

  if(title.length < 15){
   cards.innerHTML = `
              <a href="${link}" style="text-decoration:none;"> <img src="https://image.tmdb.org/t/p/original${poster}"  alt="${title}" height="80%" width="100%">
              <h5 id="name">${title}</h5>
              </a>
      
  `;
  } else{
      cards.innerHTML = `
              <a href="${link}" style="text-decoration:none;"> <img src="https://image.tmdb.org/t/p/original${poster}"  alt="${title}" height="80%" width="100%">
              <h5 id="name">${title ? title.substring(0, 15) +  '...' : 'No title available.'}</h5>
              </a>
      
  `;
  }
  
  topItem.appendChild(cards);
});
}) 
   .catch(err => console.error(err));
 
   


 
  

  /*background: #fff;
  padding: 20px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  text-align: center;
  cursor: pointer;

  <h3 id="T" onClick="f1()">${name}</h3><p>Rating: ${rate}/10 ⭐</p>
  
   margin-bottom: 10px;
   
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));

     padding: 50px 0;
   

     
      const API_URL = 'https://api.themoviedb.org/3/search';
    function getMovieData() {
        const searchInput = document.getElementById('keyword');
        const movieName = searchInput.innerText;
        fetch(`${API_URL}multi?query=${movieName}`, options)
          .then(response => response.json())
           .then(res => console.log(res)) 
    }
   */
  


   
     
