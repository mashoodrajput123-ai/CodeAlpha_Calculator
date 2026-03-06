const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

buttons.forEach(btn=>{
    btn.addEventListener("click", ()=>{
        const val = btn.textContent;

        if(val==="C"){
            display.value="";
        }
        else if(val==="⌫"){
            display.value=display.value.slice(0,-1);
        }
        else if(val==="="){
            calculate();
        }
        else{
            display.value+=val;
        }
    });
});

function calculate(){
    try{
        display.value = eval(
            display.value
            .replace(/×/g,"*")
            .replace(/÷/g,"/")
            .replace(/−/g,"-")
        );
    }
    catch{
        display.value="Error";
    }
}

/* Keyboard Support */
document.addEventListener("keydown",e=>{
    if((e.key>=0 && e.key<=9)||"+-*/.".includes(e.key))
        display.value+=e.key;

    if(e.key==="Enter") calculate();
    if(e.key==="Backspace") display.value=display.value.slice(0,-1);
    if(e.key==="Escape") display.value="";
});