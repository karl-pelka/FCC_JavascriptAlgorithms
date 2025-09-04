const input = document.getElementById("user-input");
const checkBtn = document.getElementById("check-btn");
const clearBtn = document.getElementById("clear-btn");
const output = document.getElementById("results-div");

function telephoneCheck(str) {
  let opcount=0;
  let clcount=0;
  let hycount=0;
  let qmcount=0;
  for (let i=0;i<str.length;i++){
    if (str[i]=="("){opcount++;}
    if (str[i]==")"){clcount++;}
    if (str[i]=="-"){hycount++;}
    if (str[i]=="?"){qmcount++;}
  }
  if(opcount!=clcount){return false;}
  if(hycount>2){return false;}
  if(qmcount>0){return false;}
  if(str[0]=="(" && str[str.length-1]==")"){return false;}
  let inter=str.split(/\D/).join("");
  //console.log(inter);
  let intlen=inter.length;
  //console.log(intlen>12 || intlen<9);
  if(intlen>11 || intlen<10){console.log("ASDF");
    return false;}
  if(intlen==11 && inter[0]!=1){return false;}
  if (str[0]=="-"){return false;}

  else{return true;}
}

clearBtn.addEventListener("click", () =>{
 output.innerText="";
 return
})

checkBtn.addEventListener("click", () =>{
  const inpNum= input.value;
  if(!inpNum){
    alert("Please provide a phone number");
  }
  
  const result = telephoneCheck(input.value);

  if(!result){
    output.innerText = "Invalid US number: "+input.value;
    return
  }
  if(result){
    output.innerText = "Valid US number: "+input.value;
    return
  }
})
