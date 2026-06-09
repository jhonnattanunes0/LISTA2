let distanciaPercorrida //entrada - imput
let combustivelLitros //entrada - imput
let consumoMedio // saida - output

distanciaPercorrida = prompt(" informe a distancia a ser percorrida em KM")

alert(distanciaPercorrida)

combustivelLitros = prompt("informe a quantidade gasta de combustiveis em litros")

distanciaPercorrida = parseFloat(distanciaPercorrida)
combustivelLitros = parseFloat(combustivelLitros)


consumoMedio = distanciaPercorrida / combustivelLitros

alert (" O consumo medio do veiculo e:  " + consumoMedio + "litros")