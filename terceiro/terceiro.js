   
function somar() {
    let num1 = Number(document.getElementById("num1").value)
    let num2 = Number(document.getElementById("num2").value)
    let res = document.getElementById("res")
    let soma = num1 + num2
    res.innerHTML = `Este é o valor da soma = ${soma}`
}
function limpar () {
    res.innerHTML = ""
    res1.innerHTML = ""
    res2.innerHTML = ""
    res3.innerHTML = ""
    num1.value = ""
    num2.value = ""
}
function media() {
    let num1 = Number(document.getElementById("num1").value)
    let num2 = Number(document.getElementById("num2").value)
    let res1 = document.getElementById("res1")
    let soma = num1 + num2
    let media = soma / 2
    res1.innerHTML = `Este é o valor da média = ${media}`
}
function menos() {
    let num1 = Number(document.getElementById("num1").value)
    let num2 = Number(document.getElementById("num2").value)
    let res2 = document.getElementById("res2")
    let sub = num1 - num2
    res2.innerHTML = `Esse é o valor da subtração = ${sub}`
}
function multiplicar() {
    let num1 = Number(document.getElementById("num1").value)
    let num2 = Number(document.getElementById("num2").value)
    let res3 = document.getElementById("res3")
    let mul = num1 * num2
    res3.innerHTML = `Esse é valor da multiplicação = ${mul}`
}
