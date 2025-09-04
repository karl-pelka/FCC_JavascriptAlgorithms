const input = document.getElementById("number");
const convertBtn = document.getElementById("convert-btn");
const output = document.getElementById("output");

function convertToRoman(num) {
  let fstdig="";
  let snddig="";
  let trddig="";
  let fthdig="";
  let numStr=num.toString();
  let leng=numStr.length;
  if(numStr[leng-1-0]=="1"){fstdig="I";}
  else if(numStr[leng-1-0]=="2"){fstdig="II";}
  else if(numStr[leng-1-0]=="3"){fstdig="III";}
  else if(numStr[leng-1-0]=="4"){fstdig="IV";}
  else if(numStr[leng-1-0]=="5"){fstdig="V";}
  else if(numStr[leng-1-0]=="6"){fstdig="VI";}
  else if(numStr[leng-1-0]=="7"){fstdig="VII";}
  else if(numStr[leng-1-0]=="8"){fstdig="VIII";}
  else if(numStr[leng-1-0]=="9"){fstdig="IX";}
  else if(numStr[leng-1-0]=="0"){fstdig="";}
  if(numStr[leng-1-1]=="1"){snddig="X";}
  else if(numStr[leng-1-1]=="2"){snddig="XX";}
  else if(numStr[leng-1-1]=="3"){snddig="XXX";}
  else if(numStr[leng-1-1]=="4"){snddig="XL";}
  else if(numStr[leng-1-1]=="5"){snddig="L";}
  else if(numStr[leng-1-1]=="6"){snddig="LX";}
  else if(numStr[leng-1-1]=="7"){snddig="LXX";}
  else if(numStr[leng-1-1]=="8"){snddig="LXXX";}
  else if(numStr[leng-1-1]=="9"){snddig="XC";}
  else if(numStr[leng-1-1]=="0"){snddig="";}
  if(numStr[leng-1-2]=="1"){trddig="C";}
  else if(numStr[leng-1-2]=="2"){trddig="CC";}
  else if(numStr[leng-1-2]=="3"){trddig="CCC";}
  else if(numStr[leng-1-2]=="4"){trddig="CD";}
  else if(numStr[leng-1-2]=="5"){trddig="D";}
  else if(numStr[leng-1-2]=="6"){trddig="DC";}
  else if(numStr[leng-1-2]=="7"){trddig="DCC";}
  else if(numStr[leng-1-2]=="8"){trddig="DCCC";}
  else if(numStr[leng-1-2]=="9"){trddig="CM";}
  else if(numStr[leng-1-2]=="0"){trddig="";}
  if(numStr[leng-1-3]=="1"){fthdig="M";}
  else if(numStr[leng-1-3]=="2"){fthdig="MM";}
  else if(numStr[leng-1-3]=="3"){fthdig="MMM";}
  
  let result=fthdig+trddig+snddig+fstdig;
  console.log(result);
  return result;
}

convertBtn.addEventListener("click", () =>{
  const inpNum= +input.value;
  if(!inpNum){
    output.innerText = "Please enter a valid number";
    return
  }
  if(inpNum<1){
    output.innerText = "Please enter a number greater than or equal to 1";
    return
  }
  if(inpNum>3999){
    output.innerText = "Please enter a number less than or equal to 3999";
    return
  }
  const result = convertToRoman(input.value);
  output.innerText=result;
})
