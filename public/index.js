function getData(){
    window.location.href = "https://discord.com/oauth2/authorize?client_id=1492115766957441084&response_type=code&redirect_uri=https%3A%2F%2Fborder-breaker-site.web.app&scope=identify";
}
window.onload = function (){
    let params = new URLSearchParams(document.location.search);
    let code = params.get("code");
    if(code){console.log(code);}
    
}