class Calculadora{
    constructor(){
        this.display = document.getElementById("display");
        this.botoes = document.querySelectorAll(".botao");
        this.expressao = "";

        this.iniciar();
    }

    inicicar(){
        this.atualizarDisplay("0");
        this.configurarCliques();
        this.configurarTeclado();
    }

    atualizarDisplay(valor){
        this.display.value = valor || "0";
    }

    limpar(){
        this.expressap = "";
        this.atualizarDisplay("0");
    }

    configurarCliques(){
        this.botoes.forEach((botao) => {
            botao.addEventListener("click", (evento)=>{
                const valor = evento.target.dataset.valor;

                if(valor){
                    this.tratarEntrada(valor);
                }
            });
        });
    }
    configurarTeclado(){
        document.addEventListener("keydown",(evento) => {
            const tecla = evento.key;

            if ((tecla >= "0" && tecla <= "9") || ["+", "-","*","/","."].includes(tecla)){
                
            }
        })
    }
}