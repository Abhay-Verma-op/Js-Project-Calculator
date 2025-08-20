let input=document.getElementById("inputBox");
let buttons=document.querySelectorAll("button")
let string="";
let arr=Array.from(buttons)

arr.forEach(button=>{
    button.addEventListener('click',(e)=>{
        if(e.target.innerText == "="){
            string=eval(string) //math in built function in javascript
            input.value=string
        }
        else if(e.target.innerText=="AC"){
            string=""
            input.value=string
        }
        else if(e.target.innerText=="DEL"){
            string=string.substring(0,string.length-1);
            input.value=string;
        }
        else{
        string +=e.target.innerText;
        input.value=string;
        }
    })
})

//Inside JavaScript:
// Before = → "7" (string)
// After = → 10 (number)

// Inside input box:
// Always shown without quotes, because the input element just displays characters, not data type