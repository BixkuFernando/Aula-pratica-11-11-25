let email = document.querySelector("#exampleInputEmail1")
let senha = document.querySelector("#exampleInputPassword1")
let login = document.querySelector("#login")

let emailBanco = "bixkuhj@gmail.com"
let senhaBanco = "121212"
login.addEventListener("click",(e)=>{
    e.preventDefault();

    if(email.value === emailBanco && senha.value === senhaBanco)
    {
        alert("Acesso permitido")
    }else{
        console.log(email.value,senha.value)
        alert("acesso negado")
    }

})