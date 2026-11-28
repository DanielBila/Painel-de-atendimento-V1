# Painel de Atendimento — Funcionalidades

Funcionalidades escolhidas entre as 20 de referência e implementadas no painel.

| # | Funcionalidade | Como aparece no painel |
|---|----------------|------------------------|
| 1 | **Chamada de senhas** | A senha atual aparece em destaque com o guichê de destino (ex.: "A-012 → Guichê 2"), com uma animação de pulso ao carregar. |
| 2 | **Data e hora** | O cabeçalho mostra a data por extenso e a hora atual, atualizadas a cada segundo. |
| 3 | **Fila de próximas senhas** | A lista "Próximas senhas" exibe as cinco senhas seguintes e o tipo de serviço de cada uma. |
| 4 | **Atendimento prioritário** | Senhas prioritárias (prefixo P) recebem uma etiqueta "Prioritário" em cor diferente. |
| 5 | **Histórico de chamadas** | O quadro "Últimas chamadas" mostra as senhas chamadas recentemente e seus guichês. |
| 6 | **Tempo de espera** | O quadro "Situação do atendimento" informa o tempo médio de espera estimado. |
| 7 | **Status dos guichês** | O mesmo quadro mostra quantas pessoas estão na fila e quantos guichês estão abertos. |
| 8 | **Anúncios e avisos** | Um quadro de avisos lembra os direitos de atendimento prioritário garantidos por lei. |
| 9 | **Notícias** | Uma faixa de notícias rola continuamente na parte inferior do painel e pausa ao passar o mouse. |
| 10 | **Mídia institucional** | As páginas 2, 3 e 4 exibem vídeos institucionais em um carrossel ao lado da senha chamada. |
| 11 | **Rotação automática de conteúdo** | Nas páginas 3 e 4 o carrossel avança sozinho a cada 5 segundos ou ao fim do vídeo em reprodução. |
| 12 | **Controle de reprodução** | A página 2 tem setas e indicadores para navegação manual; a página 4 tem botões de anterior, próximo e pausar/reproduzir. |
| 13 | **Acessibilidade** | Fontes grandes e alto contraste, `alt` nas imagens, `aria-label` nos botões, área `aria-live` que anuncia a senha chamada e redução de animações para quem prefere menos movimento. |
| 14 | **Layout responsivo** | O layout em Grid se reorganiza em uma coluna em telas pequenas, funcionando em TVs, computadores e celulares. |
| 15 | **Informações de contato** | O rodapé mostra telefone, e-mail, endereço e horário de funcionamento. |

## Funcionalidades de referência não implementadas

Ficaram de fora, entre outras, as funcionalidades **multilíngue** e **feedback**, porque exigiriam JavaScript além do indispensável ou um servidor para guardar as respostas.
