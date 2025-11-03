
class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar() {
        let ataque = "";


        if (this.tipo === "mago") {
            ataque = "usou magia";
        } else if (this.tipo === "guerreiro") {
            ataque = "usou espada";
        } else if (this.tipo === "monge") {
            ataque = "usou artes marciais";
        } else if (this.tipo === "ninja") {
            ataque = "usou shuriken";
        } else {
            ataque = "fez um ataque desconhecido";
        }


        console.log(`O ${this.tipo} atacou usando ${ataque}`);
    }
}


function iniciarBatalha(herois) {
    console.log("⚔️ Início da Batalha ⚔️");
    for (let i = 0; i < herois.length; i++) {
        herois[i].atacar();
    }
    console.log("🏁 Fim da Batalha!");
}


const kratos = new Heroi("Kratos", 150, "guerreiro");
const freya = new Heroi("Freya", 120, "mago");
const brok = new Heroi("Brok", 80, "monge");
const atreus = new Heroi("Atreus", 16, "ninja");


const heroisDeMidgard = [kratos, freya, brok, atreus];


iniciarBatalha(heroisDeMidgard);
