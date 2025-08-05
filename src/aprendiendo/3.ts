let usuario: [string, number, boolean];
usuario = ["juan", 25, true];

let usuario2: [string, number, boolean?];
usuario2 = ["juan", 25];

let usuario3: [string, boolean, ...number[]];
usuario3 =["juan",true, 24,25,26,23,26,46,67];

type user= [string, boolean, ...number[]];
let usuario4:user = ["pedrito",false,25];

type user2 =[string, ...boolean[], number];
let usuario5:user2 =["hola",true,false,true,23];

let nombre:readonly string[]=["juam","pedro"]
console.log(nombre);

type array = Readonly<string[]>;
type array2 = Readonly<[string,number]>;

let array3:array2=["hola",25]

type valores ="alto"|"medio"|"bajo";

enum valores1{
    Alto,
    Medio,
    Bajo
}
enum valores2{
    Alto=2,
    Medio=3,
    Bajo
}
export enum valores3{
    Alto="Administrador",
    Medio="almacenero",
    Bajo="Empleado"
}

type Empleado={
    name:string
    apeliido:string
    cargo:valores3
}

const emplado1: Empleado={
    name:"juan",
    apeliido:"fenandez",
    cargo:valores3.Alto
}
console.log(emplado1)