let price = 19.5;
let cid = [["PENNY", 0.45], ["NICKEL", 0.05], ["DIME", 0], ["QUARTER", 0], ["ONE", 0], ["FIVE", 0], ["TEN", 0], ["TWENTY", 0], ["ONE HUNDRED", 0]];

const input = document.getElementById("cash");
const checkBtn = document.getElementById("purchase-btn");

const output = document.getElementById("change-due");

function checkCashRegister(cash) {
  let change=cash-price;
  console.log((Math.round(change*100)/100)===0);
  let valLen=cid.length;
  let valString=["PENNY","NICKEL", "DIME", "QUARTER","ONE", "FIVE","TEN","TWENTY","ONE HUNDRED"];
  let amounts=[];
  for(let i=0;i<valLen;i++){
    amounts.push(cid[i][1]);
  }
  let vals=[0.01,0.05,0.1,0.25,1,5,10,20,100];
  let cashadd=0;
  for(let i=0;i<valLen;i++){
    cashadd+=amounts[i];
  }
  let cashinreg=Math.round(cashadd*100)/100;

  //console.log(cashinreg);
  //console.log(change);
  //console.log(cashinreg==change)
  let result;
  if(change<0){
    result={
      status: "MONEY_INSUFFICIENT",
      change: []
    }
    return result;
  }
  if((Math.round(change*100)/100)===0){
    result={
      status: "NO_CHANGE",
      change: []
    }
    return result
  }
  if(cashinreg<change){
    result={
      status: "INSUFFICIENT_FUNDS",
      change: []
    }
    return result;
  }
  if(Math.round(cashinreg*100)/100==Math.round(change*100)/100){
    result={
      status: "CLOSED",
      change: cid.reverse()
    }
    return result;
  }
 
 if(cashinreg>change){
   let remcha=cash-price;
   let cashreg=amounts.slice(0,amounts.length);
   let chaval=[];
   for(let i=0;i<valLen;i++){
     let amountfori=0;
     while (remcha>0 && cashreg[valLen-1-i]>0 && vals[valLen-1-i]<=Math.round((remcha)*100)/100){
        cashreg[valLen-1-i]=Math.round((cashreg[valLen-1-i]-vals[valLen-1-i])*100)/100;
        amountfori+=Math.round((vals[valLen-1-i])*100)/100;
        remcha-=Math.round((vals[valLen-1-i])*100)/100
        console.log(remcha);
     }
     chaval.unshift(amountfori);
   }

    let cashch=0;
    for(let i=0;i<valLen;i++){cashch+=chaval[i];}
    console.log(chaval)
    let cashcheck=Math.round(cashch*100)/100;
    console.log(cashcheck);
    if(cashcheck!=Math.round(change*100)/100){
      console.log("Case encountered!");
      console.log(cashcheck);
      console.log(change);
    result={
      status: "INSUFFICIENT_FUNDS",
      change: []
    }
    return result;
    }
    else{
      let changefin=[]
      for (let i=0;i<valLen;i++){
        if(chaval[i]!=0){changefin.unshift([valString[i],Math.round(chaval[i]*100)/100])}
      }
      result={
      status: "OPEN",
      change: changefin
    }
    console.log(result);
    return result;
    }
  }
}



checkBtn.addEventListener("click", () =>{
  const inpNum= input.value;
  if(!inpNum){
    alert("Please provide a price");
  }
  
  const result = checkCashRegister(input.value);

  if(result.status==="MONEY_INSUFFICIENT"){
    alert("Customer does not have enough money to purchase the item");
    return
  }
  if(result.status==="NO_CHANGE"){
    output.innerText = "No change due - customer paid with exact cash";
    return
  }
  if(result.status==="INSUFFICIENT_FUNDS"){
    output.innerText = "Status: INSUFFICIENT_FUNDS";
    return
  }
  else{
    let len=result.change.length;
    console.log(len)
    let text= "";
    for (let i = 0; i < len-1; i++) {
      if(!(result.change[i][1]===0)){
        console.log(result.change[i][1])
  text += result.change[i][0]+": $"+result.change[i][1]+"\n";}
}
    if((result.change[len-1][1]===0)){
    output.innerText = "Status: "+result.status+"\n"+text;}
    else{output.innerText = "Status: "+result.status+"\n"+text+result.change[len-1][0]+": $"+result.change[len-1][1];}
    return
  }
})
