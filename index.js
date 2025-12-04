// -------- Classe Genérica do Herói ----------
class superHeroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar() {
        let ataque = "";

        // Estrutura de decisão
        if (this.tipo === "mago") {
            ataque = "magia";
        } else if (this.tipo === "guerreiro") {
            ataque = "espada";
        } else if (this.tipo === "monge") {
            ataque = "artes marciais";
        } else if (this.tipo === "ninja") {
            ataque = "shuriken";
        } else {
            ataque = "um ataque básico";
        }

        console.log(`O ${this.tipo} atacou usando ${ataque}`);
    }
}

// -------- Laço de repetição com vários heróis --------
let tipos = ["mago", "guerreiro", "monge", "ninja"];

for (let i = 0; i < tipos.length; i++) {
    
    // Variáveis
    let nome = "Herói" + (i + 1);
    let idade = 20 + i;
    let tipo = tipos[i];

    // Criando objeto (herói)
    let heroi = new superHeroi(nome, idade, tipo);

    // Chamando a função da classe
    heroi.atacar();
}
