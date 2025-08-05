function suma(){
    console.log("hola mundo")
}
suma()

//funcion sin parametros
function suma2():string{
    return "hola mundo"
}
console.log(suma2())

//funcion con parametros y tipo de retorno
function suma3(a:number):number{
    return a
}

function suma4(a:number, b:number):number{
    return a+b
}
console.log(suma4(5,10))

const resultado = (a:number, b:number):number=>{
    return a+b
}
console.log(resultado(5,13))

interface Estudiante{
    nombre :String;
    apellido: String;
    edad:number;
    function: ()=>number;
}

const funcion1 = (estudiante:Estudiante, a:number)=>{
    estudiante.edad+=a
}

const estudiante25:Estudiante={
    nombre:"juan",
    apellido:"Perales",
    edad:25,
    function(){
        console.log('la nueva edad es ${this.edad}')
    }
}

funcion1(estudiante25,25);

estudiante25.function()