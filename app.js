const $inputSearch = document.querySelector("#search");
const $imgPokemon = document.querySelector("#Pokemon");
const $list = document.querySelector("#ice-cream-flavors");
const $namePokemon = document.querySelector("#name");
const $typePokemon = document.querySelector("#type");
const $URL = "https://pokeapi.co/api/v2";

document.addEventListener("DOMContentLoaded", async () => {
	let data = await fetch($URL + "/pokemon");
	// let data = await fetch(`${$URL}"/pokemon"`);
	data = await data.json();
	console.log(data);
	create(data);
});

$inputSearch.addEventListener("click", async () => {
	let data = await fetch(`${$URL}/pokemon/${$inputSearch.value}`);
	data = await data.json();
	console.log(data);
	$namePokemon.textContent = data.name;
	$imgPokemon.setAttribute("src", data.sprites.other.showdown.front_default);
});

function create(data) {
	for (let i = 0; i < data.results.length; i++) {
		const nom = document.createElement("option");
		nom.setAttribute("value", data.results[i].name);
		console.log(data.results[i].name);
		$list.appendChild(nom);
	}
}
