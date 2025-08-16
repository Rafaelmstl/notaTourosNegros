const formulario = document.querySelector("form");
let nota = document.getElementById("NotaAtividade");
let nome = document.getElementById("NomeAtividade");
let corpo = document.querySelector("tbody");
let linhas = "";

formulario.addEventListener("submit", (e) => {
  e.preventDefault();
  let notas = Number(nota.value);
  let linha = "<tr>";
  linha += `<td>${nome.value}</td>`;
  linha += `<td>${notas}</td>`;
  linha += `<td>${
    notas > 7 ? `<img src ='astaFeliz.jpg'>` : `<img src ='astaTriste.jpeg'>`
  }</td>`;
  linha += "</td>";
  linhas += linha;
  corpo.innerHTML = linhas;
});
