var flag=1;

function toggle(){
    const btn=document.getElementById("ibtn");
    const body=document.getElementById("body");
    body.style.backgroundColor="black";
    
    if(flag==1){
        body.style.backgroundColor="black";
        body.style.color="white";
        btn.classList.add("toggle");
        flag=0;
    }
    else{
        body.style.backgroundColor="white";
        body.style.color="black";
        btn.classList.remove("toggle");
    
        flag=1;
    }

}
