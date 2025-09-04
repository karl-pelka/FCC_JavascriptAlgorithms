const input = document.getElementById("text-input");
const checkBtn = document.getElementById("check-btn");
const output = document.getElementById("result");

function palindrome(str) {
  let inp=str.slice(0,str.length).toLowerCase();
  let inter=inp.split(/\W/);
  let neint=inter.join("");
  let inter2=neint.split("_").join("")
  console.log(inter2);
  let strLeng=inter2.length;
  let flag=0;
  if(strLeng%2==0){
    for (let i=0;i<strLeng/2;i++){
      if(inter2[i]!=inter2[strLeng-1-i]){flag++}
    }
  }
  else{
    for (let i=0;i<(strLeng-1)/2;i++){
      if(inter2[i]!=inter2[strLeng-1-i]){flag++}
    }
  }
  if(flag==0){ return true;}
  else{return false;}
}

checkBtn.addEventListener("click", () =>{
  if(!input.value){
    alert("Please input a value");
  }
  const result = palindrome(input.value);
  if(result){
    output.innerText=input.value+" is a palindrome";
    return;
  }
  if(!result){
    output.innerText=input.value+" is not a palindrome";
    return;
  }
})
