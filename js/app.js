//Selectores
const inputTitle = document.querySelector("#search");
const container = document.querySelector(".container-cards");
const btnDetalles = document.querySelector(".btnDetalles");
let timer;

inputTitle.addEventListener("input", (event) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
        //Llamado a la API
        callToApi(event.target.value)
    }, 500)
})

btnDetalles.addEventListener("click", (event) => {
  if(event.target.classList.contains("btnDetalles")){
    console.log(event.target);
  }
})


async function callToApi(title){
    const URL = `https://www.omdbapi.com/?apikey=690d22ef&s=${title}`
   const response = await fetch(URL)
   const data = await response.json()
   console.log(data.Search);
   printMovies(data.Search)
}

function printMovies(movies){
    cleanHTML();

    if(!movies){
        const titleError = document.createElement("h2")
        titleError.textContent = "La película no fué encontrada 😒";
        titleError.classList.add("alert");
        container.appendChild(titleError);
    }

    movies.forEach(movie => {
        container.innerHTML += `
        <div class="card">
            <h2 class="title-movie">${movie.Title}</h2>
            <img src="${movie.Poster}"
                alt="">
            <p>Año: <span>${movie.Year}</span></p>
            <p>Tipo: <span>${movie.Type}</span></p>
            <button class="btnDetalles">Ver más</button>
        </div>
        `
    });
}

function cleanHTML (){
    while(container.firstChild){
        container.removeChild(container.firstChild);
    }
}