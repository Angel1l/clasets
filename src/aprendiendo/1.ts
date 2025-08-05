//variables y costantes

//var no se deve de utilizar
//js
 let nombre ="juan"
 const apellido ="suarez";

 console.log(nombre, apellido)

 //ts
let nombre1 : String ="juan"
 const apellido2 : String ="suarez";

 console.log(nombre1, apellido2)

 let cantidad:number = 256;
 let cantidad2:Number = 256;
 let precio:String = "hola";

 let producto: String | 'defecto' = "sofa";
 let name: String|number = 25

 let carrera: "administracion"|"contabilidad"

 carrera ="contabilidad";

 let isFalse:Boolean = true;

 isFalse = false;

 console.log({producto, precio, name})
  console.log(producto, precio, name)

  type Juanito = "alto"|"medio"|"bajo"
  let dato : Juanito = "medio"

  let dato2: null;
  let dato3: undefined;
  let dato4: "";

  if ( dato3 === dato3){
    console.log("son iguales")
  }else{
    console.log("no son iguales")
  }

  function validar (numero2:unknown){
    if(typeof numero2==="number"){
        return console.log(numero2*2)
    }
    return console.log( "prfavor ingrese un numero valido")
  }

  validar ("hola")

  type fecha = Date; 
  type cadenas = String;

  type pedrito = cadenas extends String ? 
  true :false

  let juancito: pedrito= true

  type estudia ={
    nombre:string,
    apellido:string,
    edad:number
  }

  let estudiante: Object={
    nombre:"juan",
    apellido:"Suarez",
    edad:"25"
  }
  let datos2:Object = ["25",25,true]

  let myfunction: Function =(nombre:string)=>{
    console.log("hola mundo"+ nombre)
  }

  let datos9: any =[{},23,"hola", true]

  let cadenas =  "hola mundo";
  let cadenas2 = "hola mundo" as String;

  type user ={
    nombre: String,
    apellido: String,
  }
  let usuario={
    nombre:"Juan",
    apellido:"Suarez"
  }
  function prueba(){
    return console.log(usuario as user)
  }
  prueba();

  let array:Object =[1,2,3]
  let array2: [] =[]

  let objeto: {}={
    nombre:String
  }

  type autor={
    nombre:String,
    apellido:String,
    edad:Number
  }

  type libro={
    titulo:String,
    contenido:String,
    fecha:Date,
    autor:autor
  }
  let libro1={
    titulos:"php",
    contenido:"dbjvcsdvbhs",
    fecha:new Date(),
    autor:{
        nombre:"garcia",
        apellido:"marquez",
        edad:25
    }
  }