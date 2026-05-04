const dados = [
  {nome:"Ana Carolina Silva", matricula:"2021001", hora:"14:03", status:"presente"},
  {nome:"Bruno Henrique Costa", matricula:"2021002", hora:"14:01", status:"presente"},
  {nome:"Camila Ferreira", matricula:"2021003", hora:"-", status:"ausente"},
  {nome:"Daniel Oliveira Santos", matricula:"2021004", hora:"14:05", status:"presente"},
  {nome:"Eduarda Lima", matricula:"2021005", hora:"14:15", status:"manual"},
  {nome:"Felipe Rodrigues", matricula:"2021006", hora:"14:02", status:"presente"},
  {nome:"Gabriela Mendes", matricula:"2021007", hora:"-", status:"ausente"},
  {nome:"Henrique Alves", matricula:"2021008", hora:"14:04", status:"presente"}
];

function render(lista) {
  const tabela = document.getElementById("tabela");
  if (!tabela) return;

  tabela.innerHTML = "";

  lista.forEach((aluno, i) => {
    tabela.innerHTML += `
      <tr>
        <td>${i + 1}</td>
        <td>${aluno.nome}</td>
        <td>${aluno.matricula}</td>
        <td>${aluno.hora}</td>
        <td><span class="status ${aluno.status}">${aluno.status}</span></td>
        <td>✏ 👁</td>
      </tr>
    `;
  });
}

function filtrar(tipo, btn) {
  document.querySelectorAll('.filters button')
    .forEach(b => b.classList.remove('active'));

  btn.classList.add('active');

  if (tipo === 'todos') {
    render(dados);
  } else {
    render(dados.filter(a => a.status === tipo));
  }
}

const search = document.getElementById("search");

if (search) {
  search.addEventListener("input", (e) => {
    const val = e.target.value.toLowerCase();

    const filtrado = dados.filter(a =>
      a.nome.toLowerCase().includes(val) ||
      a.matricula.includes(val)
    );

    render(filtrado);
  });
}

render(dados);