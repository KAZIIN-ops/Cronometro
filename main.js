function criadata(segundos){
  const data = new Date(segundos *1000);
  return data.toLocaleTimeString('pt-BR',{
    hour12: false,
    timeZone: 'GMT'
    
  });

}


const relogio = document.querySelector('.relogio')
const Play = document.querySelector('.Play')
const Pause = document.querySelector('.Pause')
const Reset = document.querySelector('.Reset')
let segundos= 0;
let timer;










function iniciarelogio(){
    timer = setInterval(function(){
    segundos++;
    relogio.innerHTML=criadata(segundos);

  },1000)

}

Play.addEventListener('click',function(event){
clearInterval(timer);
iniciarelogio();





});
Pause.addEventListener('click',function(vent){
  clearInterval(timer);




});
Reset.addEventListener('click',function(vent){
  clearInterval(timer);
  segundos= 0;
  relogio.innerHTML='00:00:00'




});
