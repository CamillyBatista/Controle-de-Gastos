/*ISSO É UMA FUNÇÃO QUE OBTEM OS VALORES, FUNÇÃO ANONIMA*/
const matrizGastos = [
    ["Alimentacao", 0],
    ["Lazer",0],
    ["Agua", 0],
    ["Internet", 0],
    ["Aluguel", 0],
    ["Combustivel", 0],
    ["Outros", 0],
    ["Total", 0],

]
//Funções Utilitárias contem função anonima 
const ObterElemento = (id) => document.getElementById(id);
const valorNegativo = (valor) => valor < 0; 
const SomaValor = (valor, total) => valor + total;
const limparCampos = () => ObterElemento ('valor').value = '';
const formataMoeda = (valor) => valor.toFixed(2).replace('.',',')
// Obter valores do formulário
const ObterValorInformado = () => parseFloat(ObterElemento ('valor').value);
const ObterCategoriaInformada = () => ObterElemento('categoria').value;

//Obter Categoria da matriz 
const ObterCategoriaMatriz = (matriz, nomeCategoria) => matriz.find((item) => item[0] == nomeCategoria);

//Atualiza  
const atualizaValorCategoria = (categoria, valor) => categoria[1] = SomaValor(categoria[1], valor);

//Atualiza Interface
const atualizarInterface = () => {
    matrizGastos.forEach(([nome,valor]) => {
        const elemento = ObterElemento(nome);
        elemento.textContent = `${nome}: ${formataMoeda(valor)}£`
    })
}


function AdicionarGasto() {
    
   const valorInformado = ObterValorInformado();
   const categoriaInformada = ObterCategoriaInformada();
   
   if(valorNegativo(valorInformado)){
        alert("Valor inválido. O valor não pode ser negativo.");
        return;
   }
   
   const categoria = ObterCategoriaMatriz(matrizGastos, categoriaInformada);
   const total = ObterCategoriaMatriz(matrizGastos, "Total");
   
   atualizaValorCategoria (categoria,valorInformado);
   atualizaValorCategoria (total, valorInformado);
   atualizarInterface();
   limparCampos();

}