// Select DOM Elemnets
const movieinput = document.getElementById('movie-input')
const Searchbtn = document.getElementById('Search-btn')
const Poster = document.getElementById('Poster')
const Title = document.getElementById('Title')
const imdbRating = document.getElementById('imdbRating')
const Year = document.getElementById('Year')
const Genre = document.getElementById('Genre')
const Country = document.getElementById('Country')
const Plot = document.getElementById('Plot')
const Awards = document.getElementById('Awards')
const Actors = document.getElementById('Actors')
const imdbID = document.getElementById('imdbID')
const Writer = document.getElementById('Writer')
const Director = document.getElementById('Director')
const imdbVotes = document.getElementById('imdbVotes')
const Language = document.getElementById('Language')
const Ratings = document.getElementById('Ratings')
const Runtime = document.getElementById('Runtime')
const BoxOffice = document.getElementById('BoxOffice')
const Released = document.getElementById('Released')
const overlay = document.getElementById('loading-overlay');
const button = document.getElementById('fetch-btn');

Searchbtn.addEventListener('click' ,async() =>{
    try{
   const movieName = movieinput.value.trim()
   movieinput.value = "";
   if(movieName === ""){
    alert("Please Enter a Movie name you want to a Search")
    console.log("Searching for :",movieName)       
   }
    const moviename = movieinput.value.trim()
    const URL = `https://www.omdbapi.com/?apikey=f4ccf17e&t=${movieName}`
    console.log(movieName)
    console.log(URL)
    const response = await fetch(`https://www.omdbapi.com/?apikey=f4ccf17e&t=${movieName}`);
    const data = await response.json();
    console.log(data)
    if(data.Response === "False"){
        alert("Movie not Found")
        return;

      }
    
    
   
    Title.textContent = `Title-${data.Title}`
    Poster.src = `${data.Poster}`
    imdbRating.textContent =`imbdRating ⭐⭐ - ${data.imdbRating}`
    Year.textContent = `Year - ${data.Year}`
    Genre.textContent = `Genre- ${data.Genre}`
    Country.textContent = `Country- ${data.Country}`
    Plot.textContent = `Plot- ${data.Plot}`
    Awards.textContent = `Awards- ${data.Awards}`
    Actors.textContent = `Actors- ${data.Actors}`
    imdbID.textContent = `imdbID- ${data.imdbID}`
    Writer.textContent = `Writer- ${data.Writer}`
    Director.textContent = `Director- ${data.Director}`
    imdbVotes.textContent = `imdbVotes- ${data.imdbVotes}`
    Language.textContent = `Language -${data.Language}`
    Ratings.textContent = data.Ratings.map(Ratings =>` Ratings- ${Ratings.Source} : ${Ratings.Value} :`).join(" | ");
    Runtime.textContent = `Runtime - ${data.Runtime}`
    BoxOffice.textContent = `BoxOffice - ${data.BoxOffice}`
    Released.textContent = `Released - ${data.Released}`
    
}  
catch(error){
    console.log(error)
}
 

})
 movieinput.addEventListener("keydown" , function(event){
        if(event.key === "Enter"){
            Searchbtn.click();
            movieinput.click(); 
        }
        
        
     })

