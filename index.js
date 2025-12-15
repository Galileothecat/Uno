let nombre = "JACER"
var apellido = "RENDON"
//alert("hola mundo!") 
//var alert = "hello world"
//alert("hola mundo!")

/*
tipos de datos

strings: son textos
number: números sin importar si son enteros o decimales
booleano: true or false
objetos: es un tipo de dato en el que puedes almacenar propiedades y metodos de cualquier
tipo de dato
arrays: son objetos pero usan corchetes 
funciones: estructura de codigo en el que puedes hacer varias operaciones y ejecutarse
*/
/*let edad = 32 //variable numerica
let verdadero = true //variable booleana
let mascota = ["perro", "gato", "peces", "perico"] //variable tipo array
let persona = {
    nombre: "Agustín", 
    edad: 32,
    estado_civil: false,
    amigos: ["Raul", "Emmanuel", "Jorge"]
}

console.log(edad)
console.log(mascota[0])
console.log(persona.amigos[0])
saludar("hola mundo!")
//funciones tradicionales
function saludar(texto) {
    console.log(texto)
}
*/

/*let saludar = function(saludo) {
    console.log(saludo)
}
saludar("Hola mundo!")*/


//SCOPE LOCAL Y SCOPE GLOBAL
let sumar = function(numero_1, numero_2, numero_3) {
//   console.log(numero_1 + numero_2)
let resultado = numero_1 + numero_2 + numero_3
console.log(resultado)
}
/*sumar(1,3,9)
console.log (resultado)*/


//PARAMETRO POR DEFECTO: 
/*let saludar = function (nombre = "desconocido") {
    console.log ("Hola mi nombre es: " + nombre)
}
saludar ()*/

//TEMPLATE STRINGS: PARA REDUCIR LA CONCATENACION DE CODIGO
let saludar = function (texto){
    console.log(`la primer linea de codigo de la historia fue: ${texto}`)
}
//saludar("Hola mundo!")
console.log(`Mi nombre completo es: ${nombre} ${apellido}`)
//En JS es buena idea usar comillar simples para strings y que no se sobrepongan
//con las comillas dobles

/*RESUMEN FLUJO TRABAJO GIT
1. CREAR UNA RAMA: git branch (nombre)
2. MOVERME A ESA RAMA: git checkout (nombre de la rama)
3. ESCRIBIR MI CODIGO
4. AGREGAR MIS CAMBIOS A LA ZONA DE TRABAJO (stage area) git add -A
5. HACER UN COMMIT: git commit -m "comentario"
6. SUBIR RAMA A REPOSITORIO: git push origin (nombre de la rama)
*/
