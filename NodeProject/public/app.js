// Declaracion de todos los botones
const btn = document.getElementById("btn");
const btnToJson = document.getElementById("btnToJson");
const btnToXML = document.getElementById("btnToXML");
const btnToJsonLib = document.getElementById("btnToJsonLib");
const btnPokemonXml = document.getElementById("btnPokemonXml");
const btnPokemonHabilidad = document.getElementById("btnPokemonHabilidad");
const btnPokemon = document.getElementById("btnPokemon");

btn.addEventListener("click", async () => {
  const text = document.getElementById("input").value;

  // Fem una petició HTTP al servidor (Express)
  // fetch() envia una request al backend
  const res = await fetch("/convert", {
    // Tipus de petició
    // POST = enviem dades al servidor
    method: "POST",
    // Capçaleres HTTP
    // Indiquem que estem enviant dades en format JSON
    headers: {
      "Content-Type": "application/json"
    },

    // Cos de la petició (les dades que enviem)
    // Convertim l’objecte JS a text JSON
    body: JSON.stringify({ data: text })
  });
  const json = await res.json();
  // IMPORTANTE: Mostramos el resultado en el textarea 'output'
  document.getElementById("output").value = json.result;
});

btnToJson.addEventListener("click", async () => { // -->> nombre del boton
  const text = document.getElementById("input").value; 
  // Fem una petició HTTP al servidor (Express)
  // fetch() envia una request al backend
  const res = await fetch("/convertToJson", { // aqui va el nombre de convertToJsonLib --> 
    // Tipus de petició
    // POST = enviem dades al servidor
    method: "POST",
    // Capçaleres HTTP
    // Indiquem que estem enviant dades en format JSON
    headers: {
      "Content-Type": "application/json"
    },

    // Cos de la petició (les dades que enviem)
    // Convertim l’objecte JS a text JSON
    body: JSON.stringify({ data: text })
  });

  const json = await res.json();
  // IMPORTANTE: Mostramos el resultado en el textarea 'output'
  document.getElementById("output").value = json.result;
});

btnToXML.addEventListener("click", async () => {
  const text = document.getElementById("input").value;

  // Fem una petició HTTP al servidor (Express)
  // fetch() envia una request al backend
  const res = await fetch("/convertToXML", {
    // Tipus de petició
    // POST = enviem dades al servidor
    method: "POST",
    // Capçaleres HTTP
    // Indiquem que estem enviant dades en format JSON
    headers: {
      "Content-Type": "application/json"
    },

    // Cos de la petició (les dades que enviem)
    // Convertim l’objecte JS a text JSON
    body: JSON.stringify({ data: text })
  });

  // El servidor respon amb JSON
  // Convertim la resposta a objecte JavaScript
  const json = await res.json();
  
  // Mostrem el resultat a la textarea de sortida
  document.getElementById("output").value = json.result; // PARA MOSTRAR LA LINEA
});

btnToJsonLib.addEventListener("click", async () => {
    const text = document.getElementById("input").value;

    const res = await fetch("/convertLib", { // <--- AQUÍ CAMBIAS LA RUTA A LA NUEVA
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: text })
    });

    const json = await res.json();
    // Como la librería devuelve un objeto, usamos stringify para verlo en el textarea
    document.getElementById("output").value = JSON.stringify(json.result, null, 4);
});

btnPokemon.addEventListener("click", async () => { // CAMBIA ELBOTON POKEMON QUE ESTA EN EL INDEX
  const text = document.getElementById("input").value;

  // Fem una petició HTTP al servidor (Express)
  // fetch() envia una request al backend
  const res = await fetch("/convertPokemon", {  // CAMBIA LA RUTA 
    // Tipus de petició
    // POST = enviem dades al servidor
    method: "POST",
    // Capçaleres HTTP
    // Indiquem que estem enviant dades en format JSON
    headers: {
      "Content-Type": "application/json"
    },

    // Cos de la petició (les dades que enviem)
    // Convertim l’objecte JS a text JSON
    body: JSON.stringify({ data: text })
  });

  // El servidor respon amb JSON
  // Convertim la resposta a objecte JavaScript
  const json = await res.json();
  
  // AQUI DECLARAR LO QUE SE VEA EN PANTALLA
   // Aqui viene la parte de crear la imagen de pokeAPI 

  let imagen = document.createElement("img");
  imagen.src = json.result.sprites.front_default; // AQUI ES LO QUE SE DECLARO EN APP URL
  document.body.appendChild(imagen); // AQUI SI SE VE LA IMAGEN

  const contenedor = document.getElementById("imagenContainer");
  contenedor.innerHTML = ""; // limpia la imagen anterior
  contenedor.appendChild(imagen);

});


btnPokemonXml.addEventListener("click", async () => { // CAMBIA ELBOTON POKEMON QUE ESTA EN EL INDEX
  const text = document.getElementById("input").value;

  // Fem una petició HTTP al servidor (Express)
  // fetch() envia una request al backend
  const res = await fetch("/convertXmlPokemon", {  // CAMBIA LA RUTA 
    // Tipus de 
    method: "POST", // POST = enviem dades al servidor
    headers: {  // Capçaleres HTTP
      "Content-Type": "application/json"  // Indiquem que estem enviant dades en format JSON
    },

    // Cos de la petició (les dades que enviem)
    // Convertim l’objecte JS a text JSON
    body: JSON.stringify({ data: text })
  });

  // El servidor respon amb JSON
  // Convertim la resposta a objecte JavaScript
  const json = await res.json();
  
  // AQUI DECLARAR LO QUE SE VEA EN PANTALLA
  // Añadimos esta línea para que veas el resultado del pokemon en el output:
  document.getElementById("output").value = JSON.stringify(json.result, null, 2);
});


btnPokemonHabilidad.addEventListener("click", async () => { // CAMBIA ELBOTON POKEMON QUE ESTA EN EL INDEX
  const text = document.getElementById("input").value;

  // Fem una petició HTTP al servidor (Express)
  // fetch() envia una request al backend
  const res = await fetch("/convertPokemonHabilidad", {  // CAMBIA LA RUTA 
    // Tipus de petició
    // POST = enviem dades al servidor
    method: "POST",
    // Capçaleres HTTP
    // Indiquem que estem enviant dades en format JSON
    headers: {
      "Content-Type": "application/json"
    },

    // Cos de la petició (les dades que enviem)
    // Convertim l’objecte JS a text JSON
    body: JSON.stringify({ data: text })
  });

  // El servidor respon amb JSON
  // Convertim la resposta a objecte JavaScript
  const json = await res.json();
  
  // AQUI DECLARAR LO QUE SE VEA EN PANTALLA
  // Añadimos esta línea para que veas el resultado del pokemon en el output:
  // para mostrar las habilidades 

  const habilidades = json.habilidades.join("\n"); // Mostramos las habilidades en el textarea
   
  document.getElementById("output").value = habilidades;

});