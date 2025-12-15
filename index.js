const acceskey = "pbANd6qVyQlpSgjrkW8S15JhKN9f5IxHlrPX3gbl7YQ";
const search = document.getElementById('search')
const searchbox = document.getElementById('searchbox')
const searchresult = document.getElementById('searchresult')
const showmore = document.getElementById('showmore')
per_page=""
let keyword =""
let page = 1;

async function searchImage() {
    keyword = searchbox.value;
    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${keyword}&client_id=${acceskey}&per_page=12`;

    const response = await fetch(url)
    const data = await response.json();

    if(page===1){
        searchresult.innerHTML = ""
    }

    const results = data.results
    results.map((result)=>{
        const image = document.createElement("img");
        image.src= result.urls.small;
        const imagelink = document.createElement("a")
        imagelink.href = result.links.html;
        imagelink.target="_blank"

        imagelink.appendChild(image);
        searchresult.appendChild(imagelink);
    })
    showmore.style.display = "block"

    
}

search.addEventListener("submit",(e)=>{
    e.preventDefault();
    page = 1;
    
    searchImage()
})

showmore.addEventListener("click",()=>{
    page++;
    searchImage()
})