
//<?xml version="1.0" encoding="UTF-8"?>
//<alumne> tiene que eliminar
// <id>1</id>
 // <nom>Anna</nom>
 // <edat>20</edat>
 // <curs>DAW</curs>
//</alumne> tiene que eliminar 

//text = <key1>value1</key1> <key2>value2</key2> pasarlo a {"key1": "value1" }
let text = "<?xml version=\"1.0\" encoding=\"UTF-8\"?><persona><id>1</id><nom>Anna</nom><edad>20</edad><curs>DAW</curs></persona>";
           //"key1":value1,"key2":value2

function transformJSON() {

// eliminar aquello que no sean necesario

text = text.replace("<?xml version=\"1.0\" encoding=\"UTF-8\"?>", "");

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

console.log(json);
}

transformJSON();


function jsonToXML(jsonRecibido, nombreRaiz) {
    
// El JSON viene con { } y comillas " que no queremos en el XML 
    let textoLimpio = jsonRecibido.replace("{", ""); // Quita la primera llave
    textoLimpio = textoLimpio.replace("}", "");      // Quita la última llave
    
// El replace normal solo quita la primera comilla 
// Usamos replaceAll para limpiar TODAS las comillas 
    textoLimpio = textoLimpio.replaceAll('"', ""); 
    
// Separar los elementos por la coma
// Queremos una lista donde cada posición sea un par "clave:valor"
    let listaDePares = textoLimpio.split(",");  
   
    
//Abrimos la etiqueta principal (la raíz)
    let resultadoXML = "<" + nombreRaiz + ">";

    // El bucle (recorrer la lista)
    for (let i = 0; i < listaDePares.length; i++) {
        
        // Cada elemento de la lista es "clave:valor" (ejemplo: "id: 1")
        
        let pareja = listaDePares[i].split(":"); // Vamos a romperlo por los dos puntos :
        
        // Ahora tenemos un mini-array de 2 posiciones:
        // pareja[0] es la etiqueta (la clave, ej: "id")
        // pareja[1] es el contenido (el valor, ej: " 1")
        
        let etiqueta = pareja[0].trim(); // .trim() quita espacios vacíos por si acaso
        let contenido = pareja[1].trim();

        // Unir la etiqueta XML
        // Queremos esto: <etiqueta>contenido</etiqueta>
        resultadoXML = resultadoXML + "<" + etiqueta + ">";
        resultadoXML = resultadoXML + contenido;
        resultadoXML = resultadoXML + "</" + etiqueta + ">";
    }

    // Cerrar la etiqueta principal
    resultadoXML = resultadoXML + "</" + nombreRaiz + ">";

    
    return resultadoXML; // Enviamos el resultado final fuera de la función
}
