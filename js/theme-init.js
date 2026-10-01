/* Dark theme saved hai to page load se pehle class laga do (white flash na aaye) */
(function(){
    try{
        if(localStorage.getItem("portfolio-theme") === "dark"){
            document.documentElement.classList.add("theme-preload-dark");
        }
    }catch(error){}
})();
