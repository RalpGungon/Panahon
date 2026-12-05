import { state } from "../model.js";

class SearchResultsView {
  resultsParentEl = document.querySelector(".results");

  renderSearchResults() {
    this.resultsParentEl.innerHTML = state.searchResults
      .map(
        (result, i) => `
     <li>
         <button type="button" class="search-result" data-index="${i}">
             <span class="result-name">${result.name}</span>
            <span class="result-region">${result.region}</span>
         </button>
     </li>`,
      )
      .join("");
  }

  renderSearchMessage(message) {
    this.resultsParentEl.innerHTML = `<li class="search-message">${message}</li>`;
  }
}

export default new SearchResultsView();
