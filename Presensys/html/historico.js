// DADOS MOCK (depois você pode puxar do backend)
const aulas = {
  "2026-05-09": {
    disciplina: "Arquitetura de Software",
    turma: "Eng. Software - 5º Período",
    horario: "14:00 - 16:00",
    presentes: 39,
    total: 42
  },
  "2026-05-08": {
    disciplina: "Banco de Dados",
    turma: "Eng. Software - 5º Período",
    horario: "10:00 - 12:00",
    presentes: 35,
    total: 42
  }
};

// ELEMENTOS
const dias = document.querySelectorAll(".calendar-dates span");
const titulo = document.querySelector(".resumo h4");
const turma = document.querySelector(".resumo span");
const horario = document.querySelector(".info span:first-child");
const qtd = document.querySelector(".info span:last-child");
const barra = document.querySelector(".barra div");
const badge = document.querySelector(".badge");
const dataTexto = document.querySelector(".data");

// FUNÇÃO PRA FORMATAR DATA
function formatarData(dia) {
  return `2026-05-${dia.padStart(2, "0")}`;
}

// CLIQUE NOS DIAS
dias.forEach(dia => {
  dia.addEventListener("click", () => {

    if (dia.classList.contains("disabled")) return;

    // remove seleção anterior
    dias.forEach(d => d.classList.remove("active"));
    dia.classList.add("active");

    const data = formatarData(dia.textContent);

    const aula = aulas[data];

    if (aula) {
      const porcentagem = Math.round((aula.presentes / aula.total) * 100);

      titulo.textContent = aula.disciplina;
      turma.textContent = aula.turma;
      horario.textContent = aula.horario;
      qtd.textContent = `${aula.presentes} de ${aula.total} alunos`;

      barra.style.width = porcentagem + "%";
      badge.textContent = porcentagem + "% presença";

      dataTexto.textContent = new Date(data)
        .toLocaleDateString("pt-BR", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric"
        });

    } else {
      titulo.textContent = "Nenhuma aula";
      turma.textContent = "-";
      horario.textContent = "-";
      qtd.textContent = "-";
      barra.style.width = "0%";
      badge.textContent = "0%";
    }
  });
}); 