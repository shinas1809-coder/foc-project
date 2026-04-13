let a = document.getElementById("nickname");

a.addEventListener("mouseover", function(){
    a.innerHTML="KANE";
});

a.addEventListener("mouseout", function(){
    a.innerHTML="DOG";
});

setTimeout(function(){
   alert("WELCOME TOOO");
},2000);