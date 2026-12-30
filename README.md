# MatarazzoX Tecnologia e Nova F5 Telecom – protótipo

Protótipo navegável de uma plataforma de **gestão de serviços de segurança eletrônica**: chamados, orçamentos em PDF, aprovação, visitas técnicas e ordens de serviço, num só portal, pelo celular ou computador.

> **Protótipo de apresentação.** Todos os dados, nomes, valores e códigos são fictícios. Não há servidor: as informações criadas durante a demonstração ficam salvas apenas no navegador de quem usou.

## Como acessar

Depois de ativar o GitHub Pages (veja abaixo), o protótipo fica em:

`https://ricardomelosalles.github.io/vision-service/` (site da empresa)

Portal do cliente: `https://ricardomelosalles.github.io/vision-service/portal.html`

No celular, abra o link no Chrome e toque em **Instalar o app neste aparelho** na tela de entrada (ou no menu do Chrome, **Adicionar à tela inicial**). O app ganha o ícone MatarazzoX e Nova F5 e abre em tela cheia.

## Perfis de demonstração

Na tela de entrada, escolha o perfil e toque em **Entrar**. Para mudar, use **Trocar perfil** no fim do menu.

| Perfil | O que faz |
|---|---|
| **Filial** | Abre solicitações com fotos, acompanha cada etapa, consulta orçamentos, O.S., visitas, equipamentos e o histórico do ano; escolhe os e-mails que recebem os orçamentos. |
| **Regional** | Vê pendências por estado, chamados críticos, indisponibilidade e gera relatório para a supervisão. |
| **Supervisão ADM** | Abre a proposta em PDF e aprova, recusa ou pede revisão (com comentário registrado). |
| **Proprietário** | Dashboard, fila por criticidade ou data, orçamentos item a item, agenda de visitas, conclusão de serviços, **ordens de serviço** e **tabela de produtos e serviços**. |

## Ordem de serviço

- Número automático e sequencial.
- Digite o código do produto ou serviço (ex.: `G003`, `S001`) e a descrição e o preço entram sozinhos.
- Desconto, total, garantia e **assinatura do cliente na tela**.
- Consulta com busca e filtro; a O.S. concluída fecha a solicitação ligada a ela.
- **Importar planilha**: traz O.S. do sistema anterior a partir de Excel (.xlsx/.xls) ou CSV.
  - Uma linha por item; linhas com o mesmo número formam uma O.S.
  - Reconhece colunas como Número, Data, Cliente, Técnico, Situação, Equipamento, Código, Descrição, Quantidade, Valor unitário e Total, mesmo com nomes parecidos (ex.: "OS", "Dt. Emissão", "Qtde", "Vl. Unit.").
  - Mostra uma prévia antes de gravar; ignora números que já existem; cadastra clientes e técnicos novos; a numeração continua depois do maior número importado.
  - O botão **Baixar planilha modelo** gera um exemplo no formato certo.
- **Restaurar exemplo** (fim da lista de O.S.) apaga tudo o que foi criado na demonstração, inclusive chamados e orçamentos, depois de confirmar.

## Roteiro sugerido para a videoconferência

1. **Filial** abre uma solicitação com foto.
2. **Proprietário** cria o orçamento dessa solicitação.
3. **Supervisão ADM** aprova o orçamento.
4. **Proprietário** agenda a visita e gera a O.S. com assinatura.
5. **Filial** consulta a O.S. e vê a solicitação concluída.

## Publicar no GitHub Pages

1. **Settings → General → Danger Zone → Change visibility → Public** (no plano gratuito do GitHub, o Pages só funciona em repositório público).
2. **Settings → Pages → Build and deployment**: *Source* = **Deploy from a branch**, *Branch* = **main**, pasta **/ (root)** → **Save**.
3. Em 1 a 2 minutos o link aparece no topo da página **Pages**.

## Arquivos

| Arquivo | Para quê |
|---|---|
| `index.html` | O app inteiro (telas, dados de exemplo e lógica). |
| `manifest.webmanifest` | Nome, cores e ícones para instalar como app. |
| `sw.js` | Guarda o app no aparelho para abrir rápido e funcionar sem internet. |
| `icons/` | Ícones do app. |
| `img/login.jpg` | Foto da tela de entrada. |

Ao alterar `index.html`, troque também `VERSAO` em `sw.js` (ex.: `vs-v2`) para os aparelhos baixarem a versão nova.
