# SIG-Hospitalar — protótipo Angular

Interface demonstrativa de recepção/fila, cadastro, triagem manual e rascunhos de consulta, com códigos e estados fictícios. Não pede nomes, números/imagens de documentos, contactos ou campos clínicos estruturados, mas os campos livres podem aceitar tecnicamente texto real: nunca introduza dados reais. As alterações só existem em memória e desaparecem ao actualizar a página. Não há ligação ao backend.

## Requisitos

- Node.js `22.22.3` (`.nvmrc`)
- npm `10.9.8`

## Desenvolvimento

```sh
cd frontend
npm ci
npm start -- --host 0.0.0.0
```

O servidor fica disponível em `http://localhost:4200`. Para build e testes:

```sh
npm run build
npm test
npm audit
```

As dependências exactas ficam registadas no `package-lock.json`; execute `npm ci` para reproduzir a instalação.

## Limites de produto

- O painel/fila e uma vista de cadastro sintético estão implementados apenas como demonstração: o ecrã de pacientes lista códigos `DEMO-P-*`, permite pesquisar e gerar códigos locais, sem campos para dados de identidade real.
- O estado de documento civil é somente um rótulo sintético (não apresentado, BI fictício ou passaporte fictício); não se recolhem números nem imagens. Um cenário fixo mostra um candidato fictício a duplicado e permite ver o código existente ou fechar; não há criação duplicada nem fusão automática.
- A área Triagem é um protótipo de captura manual, rotulado para cenários inventados; aceita motivo e rótulo/valor/unidade em campos livres e mantém tudo em memória. Esses campos não bloqueiam tecnicamente a inserção de dados reais — não usar com pacientes. Cada reavaliação é uma nova entrada. A referência do protocolo aprovada pelo serviço foi indicada, mas ainda não foi fornecida/configurada; não há categorias, prioridade, pontuação, alertas ou recomendações.
- A área Consultas lista apenas encontros sintéticos em atendimento e permite guardar texto livre como rascunhos locais não assinados. Não há modelo de nota aprovado/configurado, ligação à API, diagnóstico, plano terapêutico, prescrição, assinatura ou finalização. O campo livre não bloqueia dados reais — não usar com pacientes nem inserir qualquer dado real.
- Os diálogos movem o foco para o título, mantêm a navegação por Tab dentro do diálogo, fecham com Escape e devolvem o foco ao accionador; o editor de consulta leva o foco ao campo de texto e devolve-o ao botão de abertura ao cancelar/guardar. Os testes incluem verificações axe-core das vistas e diálogos; a regra de contraste fica fora do scan jsdom. Isto não é uma auditoria formal nem substitui testes em browser/leitor de ecrã.
- Actualizar a página repõe os dados de exemplo. Agenda, cadastro real, consulta clínica operacional, aplicação de protocolo/classificação de triagem, laboratório, farmácia, caixa, OIDC, auditoria persistente, PostgreSQL e integrações externas não estão implementados.
- O aviso de urgência representa um princípio de desenho; não é fluxo clínico nem protocolo de triagem.
- Não utilizar a demonstração para atendimento, diagnóstico, cobrança ou decisões institucionais.
