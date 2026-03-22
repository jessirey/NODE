let text = "<?xml version=\"1.0\" encoding=\"UTF-8\"?><persona><id>1</id><nom>Anna</nom><edad>20</edad><curs>DAW</curs></persona>";

function transformJSON() {
    // 1. Limpieza inicial
    text = text.replace("<?xml version=\"1.0\" encoding=\"UTF-8\"?>", "");

    let inicio = text.indexOf(">") + 1; 
    let termina = text.lastIndexOf("</");   
    let raiz = text.substring(inicio, termina); 

    let keyAbierta = [];
    let value = [];

    // 2. RECORRIDO: Guardamos TODOS los < y > de 'raiz'
    for (let i = 0; i < raiz.length; i++) {
        if (raiz.charAt(i) === '<') { 
            keyAbierta.push(i); 
        } else if (raiz.charAt(i) === '>') { // IMPORTANTE: usar raiz, no text
            value.push(i); 
        }    
    }

    let json = "{";

    // 3. CREAR EL STRING JSON
    // Usamos i += 2 porque cada dato tiene 2 etiquetas: apertura <id> y cierre </id>
    for (let i = 0; i < keyAbierta.length; i += 2) {
        
        // key: entre el < de apertura y el > de apertura
        let key = raiz.substring(keyAbierta[i] + 1, value[i]);        
        
        // val: entre el > de apertura y el < de cierre (que es la siguiente posición en keyAbierta)
        let val = raiz.substring(value[i] + 1, keyAbierta[i+1]);

        if (i > 0) json += ",";

        // Lógica de comillas automática (Opcional, si quieres distinguir números de texto)
        if (isNaN(val) || val.trim() === "") {
            json += `"${key}":"${val}"`;
        } else {
            json += `"${key}":${val}`;
        }
    }

    json += "}";
    console.log(json);
}

transformJSON();