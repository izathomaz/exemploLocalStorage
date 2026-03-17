const btnLogin = document.getElementById("btnLogin");

btnLogin.addEventListener("click", ()=>{
const nome = document.getElementById('nome');
const idade2 =document.getElementById('idade');

const login= localStorage.getItem("usuario");
const id = localStorage.getItem("idade");

if(login === nome.value && id === idade2.value){
    alert("login efetuado com sucesso");
    window.location.href = "../pages/dashboard.html"
} else{
    alert("ocorreu um erro no sistema");
}
});
