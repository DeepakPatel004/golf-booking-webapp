let logo = document.querySelector(".menu");
let menu_bar = document.querySelector(".menubar");



logo.addEventListener("click", () => {
    if(menu_bar.style.left=== "-15rem")
     {
        menu_bar.style.left = "0rem";

     }
    
    else{
    menu_bar.style.left = "-15rem";
      
    }
});

