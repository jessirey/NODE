const express = require("express");
const convert = require("xml-js");


const app = express();
const PORT = 3000;

// permet rebre JSON
app.use(express.json());

// servir fitxers estàtics (HTML, JS, CSS)
app.use(express.static("public"));


// endpoint d'exemple
app.post("/convert", (req, res) => {
  const { data } = req.body;

  const result = data.toUpperCase(); // prova simple

  res.json({ result });
});

app.post("/convertToXML", (req, res) => {
  const { data } = req.body;


  function jsonToXML(jsonRecibido) {
    
// El JSON viene con { } y comillas " que no queremos en el XML 
    let textoLimpio = jsonRecibido.replace("{", ""); // Quita la primera llave
    textoLimpio = textoLimpio.replace("}", "");      // Quita la última llave
       
// Separar los elementos por la coma
// Queremos una lista donde cada posición sea un par "clave:valor"
    let listaDePares = textoLimpio.split(",");  
   
    let resultadoXML = '<?xml version="1.0" encoding="UTF-8"?>';


    // El bucle (recorrer la lista)
    for (let i = 0; i < listaDePares.length; i++) {
        
        // Cada elemento de la lista es "clave:valor" (ejemplo: "id: 1")
        
        let pareja = listaDePares[i].split(":"); // Vamos a romperlo por los dos puntos :
        
        // Ahora tenemos un mini-array de 2 posiciones:
        // pareja[0] es la etiqueta (la clave, ej: "id")
        // pareja[1] es el contenido (el valor, ej: " 1")
        
        let etiqueta = pareja[0].trim().replaceAll('"', ""); // .trim() quita espacios vacíos por si acaso
        let contenido = pareja[1].trim().replaceAll('"', ""); // .replaceAll para eliminar las comillas

        // Unir la etiqueta XML
        // Queremos esto: <etiqueta>contenido</etiqueta>
        resultadoXML = resultadoXML + "<" + etiqueta + ">";
        resultadoXML = resultadoXML + contenido;
        resultadoXML = resultadoXML + "</" + etiqueta + ">";
    }

  
    return resultadoXML; // Enviamos el resultado final fuera de la función
}

  const result =  jsonToXML(data) // aqui llamo la constante

  res.json({ result });
});

app.post("/convertToJson", (req, res) => {


  const { data } = req.body;
  // copiar lo de XML--> JSON
  function transformJSON(data) {

// eliminar aquello que no sean necesario

let text = data.replace("<?xml version=\"1.0\" encoding=\"UTF-8\"?>", "");

// Eliminamos la etiqueta contenedora (la primera y la última)
// Buscamos el primer '>' y el último '<'
//Function //  es mejor recorrer el array y saberla posicion de cada una 
let inicio = text.indexOf(">") + 1; // Salta <raiz>
let termina = text.lastIndexOf("</");   // Para antes de </raiz>
let raiz = text.substring(inicio, termina);

// recorrer cada array[] y cuando encuentre el último : lo quita
let keyAbierta = [];
let value = [];

//.push es para añadir 
for (let i = 0; i < raiz.length; i++) {

    if (raiz.charAt(i) === '<') {   // si es < pero diferente a  /
        keyAbierta.push(i); // añade al array
    } else if (raiz.charAt(i) === '>') {
        value.push(i); // añade al value
    }
  }    
// recorrido y que guarde en el array los elementos 
// crear el string para json

let json = "{";

for (let i = 0; i < keyAbierta.length; i+=2) {
    
    let key = raiz.substring(keyAbierta[i] +1 , value[i]); // empieza en cero y termina en la posicion >        
    let val = raiz.substring(value[i] + 1, keyAbierta[i+1] );

    // Añadimos coma si no es el primer elemento
        if (i > 0) json += ",";
        
        if (isNaN(val) || val.trim() === "") {
            json += `"${key}":"${val}"`;
        } else {
            json += `"${key}":${val}`;
        }
}
json+="}";

return json;
}


// Aqui se ejecuta la funcion y se guarda el resultado en string
  const result =  transformJSON(data); // aqui va json

  res.json({ result });
});


// ESTA ES LA NUEVA FUNCIÓN USANDO LA LIBRERÍA (XML a JSON)
app.post("/convertLib", (req, res) => {
    const { data } = req.body;
    
    // La librería hace todo el trabajo que antes hacías con split/replace
    const result = convert.xml2json(data, {compact: true, spaces: 4});  // data aquí es un JSON string que viene del frontend
    
    res.json({ result: JSON.parse(result) }); // Lo enviamos como objeto
});


app.post("/convertXmlPokemon", async (req, res) => {
  const { data } = req.body;

  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${data}`); // aqui viene la data que seria el nombre del pokemon que es buscado en la API
  const pokemon = await response.json();

  const options = { compact: true, ignoreComment: true, spaces: 4 }; // convertir json a XML
  const xmlResult = convert.js2xml({ pokemon: pokemon }, options);

  res.json({ result: xmlResult });
});


app.post("/convertPokemonHabilidad", async (req, res) => {
  const { data } = req.body;

  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${data}`); // aqui viene la data que seria el nombre del pokemon que es buscado en la API
  const pokemon = await response.json();
  // Extraemos solo las habilidades
  const habilidades = pokemon.abilities.map(a => a.ability.name);

  // Enviamos al frontend
  res.json({ habilidades });
});


// app para Pokemon: es importante relacionar el server con la app y ademas con el index que es el fronted.
app.post("/convertPokemon", async (req, res) => {
  const { data } = req.body;  // esto es el nombre del pokemon

  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${data}`); // aqui viene la data que seria el nombre del pokemon que es buscado en la API
  const pokemon = await response.json();

  res.json({ result: pokemon }); // esto va a verse en el index
});

app.listen(PORT, () => {
  console.log(`Servidor a http://localhost:${PORT}`);
});
