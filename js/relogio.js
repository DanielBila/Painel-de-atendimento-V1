/* Relógio do cabeçalho: atualiza data e hora a cada segundo. */
(function () {
  var elData = document.getElementById("data");
  var elHora = document.getElementById("hora");
  if (!elData || !elHora) return;

  function doisDigitos(n) {
    return String(n).padStart(2, "0");
  }

  function atualizar() {
    var agora = new Date();
    var iso = agora.getFullYear() + "-" + doisDigitos(agora.getMonth() + 1) + "-" + doisDigitos(agora.getDate());

    elData.textContent = agora.toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric"
    });
    elData.setAttribute("datetime", iso);

    elHora.textContent = agora.toLocaleTimeString("pt-BR", { hour12: false });
    elHora.setAttribute("datetime", iso + "T" + agora.toTimeString().slice(0, 8));
  }

  atualizar();
  setInterval(atualizar, 1000);
})();
