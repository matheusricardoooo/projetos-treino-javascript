
const calcular = document.getElementById('calcular')

function iniciarCalculo() {
    const nome = document.getElementById('nome');
    const altura = document.getElementById('altura');
    const peso = document.getElementById('peso');
    const resultado = document.getElementById('resultado');

    // validação dos campos
    if (nome.value == '') {
        alert('Preencha o campo nome!');
    }
    else if (altura.value == '') {
        alert('Preencha o campo altura!');
    }
    else if (peso.value == '') {
        alert('Preencha o campo peso!');
    }
    else {
        const valorIMC = peso.value / (altura.value * altura.value);
        let classificacao = '';

        if (valorIMC < 18.5) {
            classificacao = 'você está abaixo do peso.';
        }
        else if (valorIMC < 25) {
            classificacao = 'você está com o peso ideal.';
        }
        else if (valorIMC < 30) {
            classificacao = 'você está levemente acima do peso.';
        }
        else if (valorIMC < 35) {
            classificacao = 'você está com obesidade grau I.';
        }
        else if (valorIMC < 40) {
            classificacao = 'você está com obesidade grau II.';
        }
        // to fixed é quantas casas decimais terá o resultado
        resultado.textContent = `${nome.value} seu IMC é ${valorIMC.toFixed(1)} ${classificacao}`;

    }

}

/* acessar valor da variável
nome.value = "Matheus Ricardo";
*/