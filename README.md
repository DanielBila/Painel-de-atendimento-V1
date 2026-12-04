# 📺 Painel de Atendimento

Painel de chamada de senhas para recepções e centrais de atendimento, feito com **HTML, CSS e JavaScript puro** (sem frameworks). Funciona direto no navegador e foi pensado para ser exibido em TVs, com fontes grandes, alto contraste e atualização em tempo real.

🔗 **Demonstração online:** https://danielbila.github.io/Painel-de-atendimento-V1/

![Painel de atendimento mostrando a senha chamada, as próximas senhas e o tempo de espera](docs/painel.png)

## ✨ Funcionalidades

- **Controle de senhas**: retirada de senhas de três tipos (A · Atendimento geral, B · Retirada de documentos, P · Prioritário) e chamada da próxima para um guichê
- **Fila com prioridade justa**: senhas prioritárias passam na frente, mas depois de cada prioritária é chamada uma comum, para ninguém ficar sem vez
- **Sincronização entre abas**: o controle e os painéis compartilham a fila pelo `localStorage`; ao chamar uma senha em uma aba, o painel aberto em outra janela atualiza na hora
- Senha atual em destaque com animação, **próximas senhas**, **histórico de chamadas**, tempo médio de espera e status dos guichês
- Relógio e data por extenso atualizados a cada segundo
- Faixa de notícias rolando no rodapé e quadro de avisos
- **Carrossel de vídeos institucionais** em três versões: manual, automático e automático com botões
- **Acessibilidade**: `aria-live` anunciando a senha chamada, `aria-label` nos botões, `alt` nas imagens e respeito à preferência de reduzir animações
- **Layout responsivo** com CSS Grid (TV, computador e celular)

A lista completa, com onde cada item aparece, está em [PainelAtendimento.md](PainelAtendimento.md).

## 🖥️ Telas

| Página | O que mostra |
|---|---|
| `index.html` | Menu com todas as versões do painel |
| `controle.html` | Retirada e chamada de senhas (para o atendente) |
| `atendimento.html` | Painel principal: senha chamada, fila, histórico, avisos e notícias |
| `atendimento2.html` | Painel com carrossel de vídeos manual |
| `atendimento3.html` | Painel com carrossel automático (5 s ou fim do vídeo) |
| `atendimento4.html` | Carrossel automático com botões de anterior, próximo e pausar |

![Tela de controle de senhas](docs/controle.png)

## 🚀 Como executar

Não precisa instalar nada. Clone o repositório e abra o `index.html` no navegador:

```bash
git clone https://github.com/DanielBila/Painel-de-atendimento-V1.git
cd Painel-de-atendimento-V1
```

Para testar a chamada em tempo real, abra o `controle.html` em uma janela e o `atendimento.html` em outra, retire algumas senhas e clique em **Chamar próxima**.

Se preferir um servidor local:

```bash
python -m http.server 8000
# depois acesse http://localhost:8000
```

## 🏗️ Estrutura

```
├── index.html            # Menu inicial
├── controle.html         # Controle de senhas
├── atendimento*.html     # Versões do painel
├── css/estilo.css        # Estilos (Grid, tema escuro, animações)
├── js/
│   ├── senhas.js         # Fila de senhas, regra de prioridade e sincronização
│   ├── carrossel.js      # Carrossel de vídeos (manual e automático)
│   └── relogio.js        # Data e hora em tempo real
└── img/logo.svg          # Logotipo
```

## 🛠️ Tecnologias

- HTML5 semântico
- CSS3 (Grid, Flexbox, variáveis CSS, animações, `prefers-reduced-motion`)
- JavaScript puro (sem bibliotecas)
- Web Storage API (`localStorage` e evento `storage`)
- GitHub Pages

## 👤 Autor

**Daniel Bila** — [GitHub](https://github.com/DanielBila)
