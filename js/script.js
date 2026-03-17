const btn = document.getElementById("btn");
const final = document.getElementById("final");

btn.addEventListener("click", ()=>{
  const texto = document.getElementById("texto"); 
  const idade = document.getElementById("idade"); 

  localStorage.setItem("usuario", texto.value);
  localStorage.setItem("idade", idade.value);

  alert("Salvo com sucesso");
  texto.value = "";
  idade.vlue = "";

});