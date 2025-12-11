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
let edad = 32 //variable numerica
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
