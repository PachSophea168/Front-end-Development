async function fetchData(){

    try{
        const pokemonNames = document.getElementById("pokemonName").value.toLowerCase();
        const respone = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonNames}`);

        if(!respone.ok){
            throw new Error("Could not fetch resource");
        }
        const data = await respone.json();
        const pokemonSprit = data.sprites.front_default;
        const imgElement = document.getElementById("pokemonSprit");

        imgElement.src = pokemonSprit;
        imgElement.style.display = "block";
    }catch(error){
        console.error(error);
    }
}
