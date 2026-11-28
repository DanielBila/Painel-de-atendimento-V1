/*
  Sistema de senhas do Painel de Atendimento.

  - Os dados ficam no localStorage do navegador, então todas as abas/janelas
    abertas no mesmo navegador compartilham a mesma fila.
  - controle.html: retira senhas (A, B, P) e chama a próxima para um guichê.
  - Páginas de painel: mostram a senha chamada, a fila e o histórico,
    atualizando na hora quando outra aba chama uma senha.

  Regra de chamada: prioritárias (P) passam na frente, mas depois de cada
  prioritária é chamada uma senha comum (se houver), para ninguém ficar sem vez.
*/
(function () {
  var CHAVE = "painel-senhas-v1";
  var TIPOS = {
    A: "Atendimento geral",
    B: "Retirada de documentos",
    P: "Prioritário"
  };

  function estadoVazio() {
    return { contadores: { A: 0, B: 0, P: 0 }, fila: [], atual: null, historico: [], esperas: [] };
  }

  function carregar() {
    try {
      var bruto = localStorage.getItem(CHAVE);
      if (bruto) {
        var e = JSON.parse(bruto);
        if (e && e.contadores && Array.isArray(e.fila)) return e;
      }
    } catch (erro) { /* armazenamento indisponível */ }
    return estadoVazio();
  }

  function salvar(estado) {
    try { localStorage.setItem(CHAVE, JSON.stringify(estado)); } catch (erro) { /* ignora */ }
  }

  function formatar(tipo, numero) {
    return tipo + "-" + String(numero).padStart(3, "0");
  }

  /* ---------- Ações ---------- */

  function gerarSenha(tipo) {
    var estado = carregar();
    estado.contadores[tipo] = (estado.contadores[tipo] || 0) + 1;
    var senha = { codigo: formatar(tipo, estado.contadores[tipo]), tipo: tipo, criada: Date.now() };
    estado.fila.push(senha);
    salvar(estado);
    return senha;
  }

  function escolherProxima(estado) {
    if (estado.fila.length === 0) return -1;
    var ultimaFoiPrioritaria = estado.atual && estado.atual.tipo === "P";
    var indicePrioritaria = estado.fila.findIndex(function (s) { return s.tipo === "P"; });
    var indiceComum = estado.fila.findIndex(function (s) { return s.tipo !== "P"; });
    if (indicePrioritaria === -1) return 0;
    if (ultimaFoiPrioritaria && indiceComum !== -1) return indiceComum;
    return indicePrioritaria;
  }

  function chamarProxima(guiche) {
    var estado = carregar();
    var indice = escolherProxima(estado);
    if (indice === -1) return null;
    var senha = estado.fila.splice(indice, 1)[0];
    var agora = Date.now();
    if (estado.atual) {
      estado.historico.unshift(estado.atual);
      estado.historico = estado.historico.slice(0, 10);
    }
    estado.esperas.push(agora - senha.criada);
    estado.esperas = estado.esperas.slice(-20);
    estado.atual = { codigo: senha.codigo, tipo: senha.tipo, guiche: guiche, chamada: agora };
    salvar(estado);
    return estado.atual;
  }

  function chamarNovamente() {
    var estado = carregar();
    if (!estado.atual) return null;
    estado.atual.chamada = Date.now();
    salvar(estado);
    return estado.atual;
  }

  function zerar() {
    salvar(estadoVazio());
  }

  /* ---------- Exibição ---------- */

  function tempoMedio(estado) {
    if (estado.esperas.length === 0) return "—";
    var soma = estado.esperas.reduce(function (a, b) { return a + b; }, 0);
    var minutos = Math.round(soma / estado.esperas.length / 60000);
    return minutos < 1 ? "< 1 min" : minutos + " min";
  }

  function itemSenha(codigo, textoDireita, prioritaria) {
    var li = document.createElement("li");
    var cod = document.createElement("span");
    cod.className = "senha-codigo";
    cod.textContent = codigo;
    var serv = document.createElement("span");
    serv.className = "senha-servico";
    if (prioritaria && !textoDireita) {
      var etiqueta = document.createElement("span");
      etiqueta.className = "etiqueta etiqueta--prioridade";
      etiqueta.textContent = "Prioritário";
      serv.appendChild(etiqueta);
    } else {
      serv.textContent = textoDireita;
    }
    li.appendChild(cod);
    li.appendChild(serv);
    return li;
  }

  function itemVazio(texto) {
    var li = document.createElement("li");
    li.className = "lista-vazia";
    li.textContent = texto;
    return li;
  }

  function preencher(seletor, itens, textoVazio) {
    var lista = document.querySelector(seletor);
    if (!lista) return;
    lista.innerHTML = "";
    if (itens.length === 0) lista.appendChild(itemVazio(textoVazio));
    itens.forEach(function (item) { lista.appendChild(item); });
  }

  function texto(seletor, valor) {
    Array.prototype.forEach.call(document.querySelectorAll(seletor), function (el) {
      el.textContent = valor;
    });
  }

  function animarSenha() {
    Array.prototype.forEach.call(document.querySelectorAll(".chamada-senha"), function (el) {
      el.style.animation = "none";
      void el.offsetWidth; // reinicia a animação
      el.style.animation = "";
    });
  }

  function renderizar(estado) {
    var atual = estado.atual;
    texto(".chamada-senha", atual ? atual.codigo : "---");
    texto(".chamada-guiche", atual ? "Guichê " + atual.guiche : "Aguarde");

    preencher("[data-senhas='proximas']", estado.fila.slice(0, 5).map(function (s) {
      return itemSenha(s.codigo, s.tipo === "P" ? "" : TIPOS[s.tipo], s.tipo === "P");
    }), "Nenhuma senha na fila");

    preencher("[data-senhas='fila-completa']", estado.fila.map(function (s) {
      return itemSenha(s.codigo, TIPOS[s.tipo], false);
    }), "Nenhuma senha na fila");

    preencher("[data-senhas='ultimas']", estado.historico.slice(0, 3).map(function (s) {
      return itemSenha(s.codigo, "Guichê " + s.guiche, false);
    }), "Nenhuma chamada ainda");

    var proximas = estado.fila.slice(0, 3).map(function (s) { return s.codigo; });
    texto("[data-senhas='resumo']", proximas.length ? "Próximas: " + proximas.join(", ") : "Nenhuma senha na fila");
    texto("[data-senhas='espera']", tempoMedio(estado));
    texto("[data-senhas='na-fila']", String(estado.fila.length));
  }

  /* Bipe + voz ao chamar (o navegador pode bloquear até o primeiro clique na página). */
  function anunciar(atual) {
    if (!document.querySelector("[data-anunciar]")) return;
    try {
      var Contexto = window.AudioContext || window.webkitAudioContext;
      if (Contexto) {
        var ctx = new Contexto();
        [0, 0.25].forEach(function (inicio, n) {
          var osc = ctx.createOscillator();
          var ganho = ctx.createGain();
          osc.frequency.value = n === 0 ? 880 : 660;
          ganho.gain.setValueAtTime(0.25, ctx.currentTime + inicio);
          ganho.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + inicio + 0.22);
          osc.connect(ganho).connect(ctx.destination);
          osc.start(ctx.currentTime + inicio);
          osc.stop(ctx.currentTime + inicio + 0.22);
        });
      }
    } catch (erro) { /* sem áudio */ }
    try {
      if ("speechSynthesis" in window) {
        var partes = atual.codigo.split("-");
        var fala = new SpeechSynthesisUtterance(
          "Senha " + partes[0] + ", " + Number(partes[1]) + ". Guichê " + atual.guiche + "."
        );
        fala.lang = "pt-BR";
        window.speechSynthesis.cancel();
        setTimeout(function () { window.speechSynthesis.speak(fala); }, 600);
      }
    } catch (erro) { /* sem voz */ }
  }

  var ultimaChamada = null;

  function atualizarTela(podeAnunciar) {
    var estado = carregar();
    renderizar(estado);
    var marca = estado.atual ? estado.atual.codigo + "@" + estado.atual.chamada : null;
    if (marca && marca !== ultimaChamada && ultimaChamada !== undefined && podeAnunciar) {
      animarSenha();
      anunciar(estado.atual);
    }
    ultimaChamada = marca;
  }

  // Atualiza quando outra aba/janela muda a fila.
  window.addEventListener("storage", function (evento) {
    if (evento.key === CHAVE || evento.key === null) atualizarTela(true);
  });

  /* ---------- Página de controle ---------- */

  function iniciarControle() {
    var painel = document.querySelector("[data-controle]");
    if (!painel) return;
    var aviso = painel.querySelector("[data-senhas='aviso']");
    var seletorGuiche = painel.querySelector("#guiche");

    function mensagem(txt) {
      if (aviso) aviso.textContent = txt;
    }

    painel.addEventListener("click", function (evento) {
      var botao = evento.target.closest("[data-senha-acao]");
      if (!botao) return;
      var acao = botao.getAttribute("data-senha-acao");

      if (acao === "gerar") {
        var nova = gerarSenha(botao.getAttribute("data-tipo"));
        mensagem("Senha retirada: " + nova.codigo + " (" + TIPOS[nova.tipo] + ")");
      } else if (acao === "chamar") {
        var chamada = chamarProxima(seletorGuiche ? seletorGuiche.value : "1");
        mensagem(chamada
          ? "Chamando " + chamada.codigo + " no Guichê " + chamada.guiche
          : "Não há senhas na fila. Retire uma senha primeiro.");
      } else if (acao === "repetir") {
        var repetida = chamarNovamente();
        mensagem(repetida ? "Chamando novamente " + repetida.codigo : "Nenhuma senha foi chamada ainda.");
      } else if (acao === "zerar") {
        if (window.confirm("Apagar todas as senhas e recomeçar do zero?")) {
          zerar();
          mensagem("Fila zerada.");
        }
      }
      atualizarTela(true);
    });
  }

  ultimaChamada = undefined;
  atualizarTela(false);
  iniciarControle();
})();
