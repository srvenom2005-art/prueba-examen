let HH=prompt("ingrese la hora de salida");
let MM=prompt ("ingrese los minutos de salida");
let SS=prompt ("ingrese los segundos de salida");
let T=prompt ("ingrese el tiempo de viaje en segundos");
let conversion=(parseInt(HH) * 3600) + (parseInt(MM) * 60) + parseInt(SS) + parseInt(T);
let hora=parseInt(conversion/3600);
 let TMT=parseInt(conversion - (hora * 3600)); 
let minutos=parseInt(TMT/60);
let segundos=parseInt(TMT - (minutos * 60));
alert("el tiempo de llegada son de "+hora+" horas,"+minutos+" minutos y "+segundos+" segundos")
alert("ruben no sabe hacer un alert");
let frutas = ["mango", "torta","almendron"];