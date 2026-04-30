const API_URL = "https://restcountries.com/v3.1/name/{name}";

//função de GET para api pokemon
const pegarPokemon = async () => {
    const resposta = await fetch(API_URL);
    const conteudo = await resposta.json();
    
    console.table(conteudo);
};

pegarPokemon();