function calcularLeiOhm(tensao, corrente){
    return tensao * corrente
}

let resposta = document.getElementById('resposta')
let calcular = document.getElementById('calcular')

calcular.addEventListener('click', ()=> {

    let tensao = Number(document.getElementById('tensao').value)
    let corrente = Number(document.getElementById('corrente').value)

    resistencia = calcularLeiOhm(tensao, corrente)
    
    resposta.innerHTML = ''
    resposta.innerHTML += `O valor da resistência é ${resistencia.toFixed(3)}Ω`
    resposta.style.fontSize = '1.24rem'
    resposta.style.fontWeight = 'bold'
    resposta.style.fontFamily = 'Verdana'
})