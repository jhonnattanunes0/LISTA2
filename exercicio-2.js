let salarioSemanal //entrada - imput
let horasTrabalhadas // entrada - imput
let valorPagoPorHora // saida - output

salarioSemanal = prompt ("informe o seu salario semanal")

alert(salarioSemanal)  

horasTrabalhadas = prompt ("informe sua quantidade de horas trabalhadas")

salarioSemanal = parseFloat (salarioSemanal)
horasTrabalhadas = parseFloat (horasTrabalhadas)

salarioSemanal = horasTrabalhadas / valorPagoPorHora

alert ("o salario semanal é: "+horasTrabalhadas + "valorPagoPorHora")