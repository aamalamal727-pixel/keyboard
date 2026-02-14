function typeKey(char){

    // const input=document.getElementById('input')

    const output=caps?char.toUpperCase():char.toLowerCase()

    // const input=document.getElementById('input')

    input.value+=output

}

//function handle for backspace

function backSpace(){

    const input=document.getElementById('input')

    input.value=input.value.slice(0,-1);

}

//function handle for addspace

function addSpace(){

    const input=document.getElementById('input')

    input.value+=" "

}

function handleEnter() {

  const input=document.getElementById('input')

  input.value+="\n"

  input.scrollTop=input.scrollHeight

}

//caps lock

var caps=false;

function capsLock(){

    caps= !caps



}