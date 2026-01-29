const readline = require("readline-sync");

/* ================= CLASSES ================= */

class Veiculo {
  constructor(placa, modelo, marca, cor, idCondutor) {
    this.placa = placa;
    this.modelo = modelo;
    this.marca = marca;
    this.cor = cor;
    this.idCondutor = idCondutor;
  }
}

class Condutor {
  constructor(id, nome, cpf, nascimento, email, senha) {
    this.id = id;
    this.nome = nome;
    this.cpf = cpf;
    this.nascimento = nascimento;
    this.email = email;
    this.senha = senha;
  }
}

class Agente {
  constructor(id, nome, cpf, email, senha, matricula) {
    this.id = id;
    this.nome = nome;
    this.cpf = cpf;
    this.email = email;
    this.senha = senha;
    this.matricula = matricula;
  }
}

class Multa {
  constructor(id, idCondutor, tipo, valor) {
    this.id = id;
    this.idCondutor = idCondutor;
    this.tipo = tipo;
    this.valor = valor;
    this.data = new Date().toLocaleDateString();
    this.status = "pendente";
  }
}

class Sistema {
  constructor() {
    this.condutores = [];
    this.agentes = [];
    this.veiculos = [];
    this.multas = [];
    this.usuarioLogado = null;
    this.tipoUsuario = null;
  }

  /* ========== CADASTRO & LOGIN ========== */

  cadastrarCondutor() {
    const nome = readline.question("Nome: ");
    const cpf = readline.question("CPF: ");
    const nascimento = readline.question("Data de nascimento: ");
    const email = readline.question("Email: ");
    const senha = readline.question("Senha: ", { hideEchoBack: true });

    const id = this.condutores.length + 1;
    this.condutores.push(new Condutor(id, nome, cpf, nascimento, email, senha));
    console.log("Condutor cadastrado com sucesso!");
  }

  login() {
    const email = readline.question("Email: ");
    const senha = readline.question("Senha: ", { hideEchoBack: true });

    let user = this.condutores.find(c => c.email === email && c.senha === senha);
    if (user) {
      this.usuarioLogado = user;
      this.tipoUsuario = "condutor";
      return;
    }

    user = this.agentes.find(a => a.email === email && a.senha === senha);
    if (user) {
      this.usuarioLogado = user;
      this.tipoUsuario = "agente";
      return;
    }

    console.log("Login inválido!");
  }

  /* ========== AGENTE ========== */

  aplicarMulta() {
    const idCondutor = Number(readline.question("ID do condutor: "));
    const tipo = readline.question("Tipo da infração: ");
    const valor = Number(readline.question("Valor da multa: "));

    const id = this.multas.length + 1;
    this.multas.push(new Multa(id, idCondutor, tipo, valor));
    console.log("Multa aplicada com sucesso!");
  }

  alterarStatusMulta() {
    const id = Number(readline.question("ID da multa: "));
    const status = readline.question("Novo status: ");

    const multa = this.multas.find(m => m.id === id);
    if (multa) {
      multa.status = status;
      console.log("Status atualizado!");
    } else {
      console.log("Multa não encontrada.");
    }
  }

  /* ========== CONDUTOR ========== */

  cadastrarVeiculo() {
    const placa = readline.question("Placa: ");
    const modelo = readline.question("Modelo: ");
    const marca = readline.question("Marca: ");
    const cor = readline.question("Cor: ");

    this.veiculos.push(new Veiculo(
      placa, modelo, marca, cor, this.usuarioLogado.id
    ));
    console.log("Veículo cadastrado!");
  }

  minhasMultas() {
    const multas = this.multas.filter(
      m => m.idCondutor === this.usuarioLogado.id
    );
    console.table(multas);
  }

  pagarMulta() {
    const id = Number(readline.question("ID da multa: "));
    const multa = this.multas.find(m => m.id === id);

    if (multa && multa.idCondutor === this.usuarioLogado.id) {
      multa.status = "paga";
      console.log("Multa paga com sucesso!");
    }
  }

  recorrerMulta() {
    const id = Number(readline.question("ID da multa: "));
    const multa = this.multas.find(m => m.id === id);

    if (multa && multa.idCondutor === this.usuarioLogado.id) {
      multa.status = "recorrida";
      console.log("Multa recorrida!");
    }
  }
}

/* ================= EXECUÇÃO ================= */

const sistema = new Sistema();

// Agente padrão
sistema.agentes.push(new Agente(1, "Agente João", "000", "agente@sf.com", "123", "A001"));

while (true) {
  console.log("\n1- Login | 2- Cadastro | 0- Sair");
  const op = readline.questionInt("Escolha: ");

  if (op === 1) sistema.login();
  else if (op === 2) sistema.cadastrarCondutor();
  else break;

  if (sistema.tipoUsuario === "agente") {
    console.log("1- Aplicar multa | 2- Ver multas | 3- Alterar status");
    const a = readline.questionInt("Opção: ");
    if (a === 1) sistema.aplicarMulta();
    if (a === 2) console.table(sistema.multas);
    if (a === 3) sistema.alterarStatusMulta();
  }

  if (sistema.tipoUsuario === "condutor") {
    console.log("1- Minhas multas | 2- Cadastrar veículo | 3- Pagar multa | 4- Recorrer multa");
    const c = readline.questionInt("Opção: ");
    if (c === 1) sistema.minhasMultas();
    if (c === 2) sistema.cadastrarVeiculo();
    if (c === 3) sistema.pagarMulta();
    if (c === 4) sistema.recorrerMulta();
  }

  sistema.usuarioLogado = null;
  sistema.tipoUsuario = null;
}
