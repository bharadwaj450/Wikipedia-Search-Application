let searchInputEl = document.getElementById("searchInput");
let searchResultsEl = document.getElementById("searchResults");

function createandappendsearchresult(result) {
    let {
        title,
        link,
        description
    } = result;
    let resultitemEl = document.createElement("div");
    resultitemEl.classList.add("result-item");
    searchResultsEl.appendChild(resultitemEl);

    let resulttitileEl = document.createElement("a");
    resulttitileEl.classList.add("result-title");
    resulttitileEl.textContent = title;
    resulttitileEl.href = link;
    resulttitileEl.target = "_blank";
    resultitemEl.appendChild(resulttitileEl);

    let breakEl = document.createElement("br");
    resultitemEl.appendChild(breakEl);

    let urlEl = document.createElement("a");
    urlEl.classList.add("result-url");
    urlEl.href = link;
    urlEl.target = "_blank";
    urlEl.textContent = link;
    resultitemEl.appendChild(urlEl);

    let linebreakEl = document.createElement("br");
    resultitemEl.appendChild(linebreakEl);

    let descriptionEl = document.createElement("p");
    descriptionEl.classList.add("line-description");
    descriptionEl.textContent = description;
    resultitemEl.appendChild(descriptionEl);
}

function displayresults(search_results) {
    for (let eachresult of search_results) {
        createandappendsearchresult(eachresult);
    }

}

function searchwiki(event) {
    if (event.key === "Enter") {
        searchResultsEl.textContent = "";
        let searchinput = searchInputEl.value;
        let url = "https://apis.ccbp.in/wiki-search?search=" + searchinput;
        let options = {
            method: "GET"
        };
        fetch(url, options)
            .then(function(response) {
                return response.json();
            })
            .then(function(jsonData) {
                console.log(jsonData);
                let {
                    search_results
                } = jsonData;
                displayresults(search_results);
            });
    }
}
searchInputEl.addEventListener("keydown", searchwiki);