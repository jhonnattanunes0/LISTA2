let valorTotalPorHora // entrada - imput
let quantidadeDeProdutosAdquiridos // entrada - imput
let preçoDeCadaUnidade // saida - output

quantidadeDeProdutosAdquiridos = prompt(" informe quandos produtos voçe adquiriu")
alert (quantidadeDeProdutosAdquiridos)

preçoDeCadaUnidade = prompt ("informe o preço da unidade de produto")

quantidadeDeProdutosAdquiridos = parseFloat (quantidadeDeProdutosAdquiridos)
preçoDeCadaUnidade = parseFloat (preçoDeCadaUnidade)

valorTotalPorHora = quantidadeDeProdutosAdquiridos / preçoDeCadaUnidade
alert(" o valor total da compra e de:" + quantidadeDeProdutosAdquiridos + preçoDeCadaUnidade)
