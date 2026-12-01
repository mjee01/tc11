let cats = [
    "tabby", "lulu", "kitty", "minnow"
]
console.log(cats[cats.length-1]);
let catIndex = 0;
function nextCat(){
    catIndex++;
    if (catIndex==4){
        catIndex=0;
    }
    output.textContent = cats[catIndex];
    
}

function prevCat(){
    catIndex--;
   
    if (catIndex == -1){
        catIndex= 3;
       
       
    }
    
   
    output.textContent = cats[catIndex];
    
    
    
    
}