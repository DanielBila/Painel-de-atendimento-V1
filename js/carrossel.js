/*
  Carrossel automático (atendimento3.html e atendimento4.html).

  Regra de avanço:
  - Cada slide fica no ar por pelo menos "data-intervalo" ms (padrão 5000 = 5 s).
  - Se o vídeo não estiver tocando (ou o arquivo faltar), avança após esse tempo.
  - Se o vídeo estiver tocando, espera ele terminar (evento "ended") e então avança.
  - Se o vídeo terminar antes de 5 s, avança imediatamente.
  Botões opcionais: [data-acao="anterior"], [data-acao="proximo"], [data-acao="alternar"].
*/
(function () {
  function iniciar(raiz) {
    var slides = Array.prototype.slice.call(raiz.querySelectorAll(".slide"));
    var indicadores = Array.prototype.slice.call(raiz.querySelectorAll(".indicador"));
    var status = raiz.querySelector(".carrossel-status");
    var botaoAlternar = raiz.querySelector('[data-acao="alternar"]');
    var intervalo = Number(raiz.getAttribute("data-intervalo")) || 5000;
    var atual = 0;
    var temporizador = null;
    var pausado = false;

    if (slides.length === 0) return;

    function videoDo(indice) {
      return slides[indice].querySelector("video");
    }

    function tocar() {
      var video = videoDo(atual);
      if (!video || pausado) return;
      var promessa = video.play();
      // Navegadores podem bloquear a reprodução; nesse caso o temporizador cuida do avanço.
      if (promessa && typeof promessa.catch === "function") {
        promessa.catch(function () {});
      }
    }

    function agendar() {
      clearTimeout(temporizador);
      if (pausado) return;
      temporizador = setTimeout(function () {
        var video = videoDo(atual);
        var tocando = video && !video.paused && !video.ended && !video.error;
        if (!tocando) proximo();
        // Se estiver tocando, o evento "ended" chamará proximo().
      }, intervalo);
    }

    function mostrar(indice) {
      var anterior = videoDo(atual);
      if (anterior) {
        anterior.pause();
        try { anterior.currentTime = 0; } catch (e) { /* vídeo sem metadados */ }
      }

      atual = (indice + slides.length) % slides.length;

      slides.forEach(function (slide, n) {
        var ativo = n === atual;
        slide.classList.toggle("ativo", ativo);
        slide.setAttribute("aria-hidden", ativo ? "false" : "true");
      });
      indicadores.forEach(function (ind, n) {
        ind.classList.toggle("ativo", n === atual);
      });
      if (status) {
        status.textContent = "Vídeo " + (atual + 1) + " de " + slides.length;
      }

      tocar();
      agendar();
    }

    function proximo() { mostrar(atual + 1); }
    function anterior() { mostrar(atual - 1); }

    function atualizarBotaoAlternar() {
      if (!botaoAlternar) return;
      botaoAlternar.setAttribute("aria-label", pausado ? "Reproduzir carrossel" : "Pausar carrossel");
      botaoAlternar.innerHTML = pausado
        ? '<span aria-hidden="true">▶</span> Reproduzir'
        : '<span aria-hidden="true">❚❚</span> Pausar';
    }

    function alternar() {
      pausado = !pausado;
      if (pausado) {
        clearTimeout(temporizador);
        var video = videoDo(atual);
        if (video) video.pause();
      } else {
        tocar();
        agendar();
      }
      atualizarBotaoAlternar();
    }

    slides.forEach(function (slide) {
      var video = slide.querySelector("video");
      if (!video) return;
      video.addEventListener("ended", function () {
        if (!pausado && slides[atual] === slide) proximo();
      });
    });

    raiz.addEventListener("click", function (evento) {
      var botao = evento.target.closest("[data-acao]");
      if (!botao) return;
      var acao = botao.getAttribute("data-acao");
      if (acao === "proximo") proximo();
      else if (acao === "anterior") anterior();
      else if (acao === "alternar") alternar();
    });

    atualizarBotaoAlternar();
    mostrar(0);
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-carrossel]"), iniciar);
})();
