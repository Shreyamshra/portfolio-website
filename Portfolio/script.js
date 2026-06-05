document.addEventListener("DOMContentLoaded", function() {
    alert("Welcome to Shreya's Portfolio!");
});
document.getElementById("welcome").innerHTML =
"Welcome to my Portfolio Website!";
document.querySelector(".btn").addEventListener("click", function(){
    document.getElementById("projects").scrollIntoView({
        behavior:"smooth"
    });
});
function showMessage(){
    alert("My projects are shown below!");
}