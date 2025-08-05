const carreras:string[]=["contabilidad", "ig de software", "administracion"]

interface Estudiante{
    name:String;
    apellido:String;
    direcciones:String[];
    edad?:number
    carrera:"contabilidad"| "ig de software"| "administracion"
}

type estudiante={
    name:String;
    apellido:String;
    direcciones:String[];
    edad?:number
}

const estudiante1:Estudiante={
    name:"juan",
    apellido:"pedro",
    direcciones:["jr manco capac", "asamblea"],
    edad:25,
    carrera:"administracion"
}
estudiante1.name = "isabel"
estudiante1.apellido = "avellaneda"


console.table(estudiante1)

type autor={
    name1:string;
    age:number;
    email: string;
    readonly type:"extrangero"|"nacional"
}
type capitulos ={
    name:string;
    date:Date;
}
type volumenes={
    [keyof:string]:capitulos
}
type libro ={
    titulo:string;
    contenido:string;
    date:Date;
    autor:autor;
    volumenes:volumenes;
    categoria?:string
}

let libro1:libro= {
    titulo:"el mundo de tyescrip",
    contenido:"contiene 7 capitulos",
    date:new Date(),
    autor:{
        name1:"cesas",
        age:28,
        email:"cesas@gmail.com",
        type:"extrangero"
    },
    volumenes:{
        volumen1:{
            name:"El primer capitulo",
            date:new Date
        },
        valumen2:{
            name:"El primer capitulo",
            date:new Date
        },
        valumen3:{
            name:"El primer capitulo",
            date:new Date
        }
    }
}
libro1.titulo = "El mundo de javascrip";

console.table(libro1)

type gato= {
    nombre:string;
    vidas:number
}
type perros={
    nombre:string;
    patas:number
}
type animal_generico = gato|perros

let perro1:animal_generico={
    nombre:"tobi",
    vidas:7,
    patas:4
}

type loading ={
    estado:"loading";
}
type success={
    estado:"success";
    respuesta:{
        titulo:string,
        duracion:number,
        descripcion: string
    }
}
type failed={
    estado:"failed";
    codigo:number
}
type estados = success|failed|loading

function validar_estado (estado:estados):string{
    switch (estado.estado){
        case "loading":
            return "Iniciando proceso";
        case "failed":
            return"Error numero ${estado.codigo}";
        case "success":
            return 'Descargando imagen ${estado.respuesta.titulo}-${estado.respuesta.descripcion}'
    }
}
let estado_enviado:estados={
    estado:"failed",
    codigo:152
}
console.log(validar_estado(estado_enviado))

type gato1= {
    nombre:string;
    vidas:number
}
type perros2={
    nombre:string;
    patas:number
}

type animales = gato1 & perros2;

const animal:animales={
    nombre:"pepito",
    vidas:7,
    patas:4
}


//ejercicio
type cursos={
    nombre:string;
    tipo?:"programacion"|"basico"
}

type semestres={
    cursos:cursos
}
type sem={
    [keyof:string]:semestres
}

type datos_principales={
    nombre:string,
    apellido:string,
    edad:number,
    carrera:"ing de software"| "contabilidad",
    lenguajes:string[],
    semestre: sem,
    fecha_inicio:Date,
    direcciones:string[],
    trabajos:trabajos
}

let estudiante2:datos_principales ={
    nombre: "juan",
    apellido: "suarez",
    edad:25,
    carrera: "ing de software",
    lenguajes: ["java", "phyton", "javascript"],
    semestre:{
        VI:{
            cursos:{
                nombre: "lenguaje de programacion",
                tipo: "programacion",
            }
        },
        V:{
            cursos:{
                nombre:"desarrollo humano"
            }
        }
    },
    fecha_inicio: new Date,
    direcciones:["direccion1", "direccion2"],
    trabajos:{
        trabajo1:"libreria",
        trabajo2:"repartir",
        trabajo3:"traslador",
        trabajo4:"programar",
        trabajo5:"hotel"
    }
}
type trabajos={
    [keyof:string]:string
}