const video = document.getElementById('containe');
const reco = document.getElementById('contain2');
const movie = document.getElementById('mov-det');

const urlParams = new URLSearchParams(window.location.search);
 const id = urlParams.get('id');
 const type = urlParams.get('type');
   console.log(type);
    console.log(id);
 const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxODhlNDQ0NmMzYWNkNjY0MDM4MzZlZmQ5NGI1YTdhNiIsIm5iZiI6MTcxODgwNjA3Ni4wOTIsInN1YiI6IjY2NzJlNjNjZDlkM2Q3ODVjMGEzYTBhYyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.lo_HRIprlw5D8Z0nAqfRx7JJZWlPXqfmyOuTa4liXLk'
    }
  };


 const url = `https://api.themoviedb.org/3/${type}/${id}` ;
 fetch(`${url}` , options)
 .then(response => response.json())
.then(data => {
    
      console.log(data);

        const id = data.id;
        const poster = data.poster_path;
        const title = data.title || data.name;
        const des = data.overview;
        const rate = data.vote_average;
        const release = data.release_date || data.first_air_date;
        const country = data.origin_country;
        const player = document.createElement('div');
      player.className = 'player';
      player.id = 'player';
      const details = document.createElement('div');
      details.className = 'details';
      details.id = 'detailss';
      const basePath = `?id=`+id+`` // Define your base path here
      const fileName = `movi.html`; // Customize the file name as needed
      const link = `${fileName}${basePath}`;

       if(type == "tv"){
         player.innerHTML = `
                  
          <iframe  src="https://vidsrc-embed.ru/embed/${type}/${id}" scrolling="no"  frameborder="0" allowfullscreen></iframe>
      `;
       } else{
            player.innerHTML = `
                  
          <iframe  src="https://vidsrc-embed.ru/embed/${type}/${id}" scrolling="no"  frameborder="0" allowfullscreen></iframe>
      `;
       }

      video.appendChild(player);
      details.innerHTML = ` 
       <div class="det1">
       <img src="https://image.tmdb.org/t/p/original${poster}" alt="${title}" height="200px" width="120px" >
       <div class="tit">
       <h2 style="color:white;" >${title}</h2>
       <p style="color:white;">${des}</p>
       <div class="tit2">
        <p style="color:white;">Rating:- ${rate}/10⭐</p>
         <p style="color:white;">Release Date:- ${release}</p>
         <p style="color:white;">Origin Country:- ${country}</p>
        </div>
       </div>
       </div>
      `;
      movie.appendChild(details);


    })

    fetch(`https://api.themoviedb.org/3/${type}/${id}/recommendations`, options)
.then(response => response.json())
.then(data => { 
 
 data.results.forEach((item) => {
    const id = item.id;
     const media = item.media_type;
    const poster = item.poster_path;
    const title = item.title || item.name;
    const cardss = document.createElement('div');
  cardss.className = 'cards-master';
  cardss.id = 'topairing';

   const basePath = `?id=`+id+`&type=`+media+`` // Define your base path here
  const fileName = `movi.html`; // Customize the file name as needed
  const link = `${fileName}${basePath}`;
   
  if(title.length < 15){
   cardss.innerHTML = `
              <a href="${link}" style="text-decoration:none;"> <img src="https://image.tmdb.org/t/p/original${poster}"  alt="${title}" height="80%" width="100%">
              <h5 id="name">${title}</h5>
              </a>
      
  `;
  } else{
      cardss.innerHTML = `
              <a href="${link}" style="text-decoration:none;"> <img src="https://image.tmdb.org/t/p/original${poster}"  alt="${title}" height="80%" width="100%">
              <h5 id="name">${title ? title.substring(0, 15) +  '...' : 'No title available.'}</h5>
              </a>
      
  `;
  }
  
  reco.appendChild(cardss);
});
}) 

  
  // /multi?query=wednesday
 .catch(err => console.error(err));

 
    
