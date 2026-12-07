# Registo do projecto

**Produto:** SIG-Hospitalar
**Versão documental:** 0.2 (respostas iniciais P0 registadas; validação pendente)
**Actualizado em:** 2026-12-07
**Estado global:** Fase 0 — descoberta e validação; propostas registadas, evidência de campo pendente.
**Repositório:** `ed-borges/sig-hostipal`

## 1. Propósito deste registo

Manter uma fonte única e auditável sobre a fase actual, decisões, entregáveis, riscos, pressupostos e questões em aberto. Um estado só passa a **Aprovado** quando for validado pelos responsáveis designados da unidade-piloto; uma proposta neste documento não significa aprovação clínica, jurídica ou operacional.

## 2. Estado actual

Foi preparado o primeiro desenho do produto e da arquitectura, com Spring Boot no backend e Angular no frontend. Foram recebidas respostas propostas para 40 itens da matriz P0 e organizadas em [Respostas propostas à matriz P0](10-respostas-propostas-p0.md). **Não foi iniciado código de aplicação e nenhuma destas respostas foi confirmada por entrevista/observação de campo ou aprovação institucional.** As referências legais e técnicas indicadas pelo proponente também requerem verificação independente.

| Área | Estado | Observação |
|---|---|---|
| Descoberta no terreno | Pendente | Respostas propostas recebidas; entrevistas/observações e evidências de uma unidade continuam por fazer. |
| Requisitos e priorização | Rascunho | Propostas iniciais registadas; nenhuma foi confirmada no terreno ou aprovada como âmbito de MVP. |
| Arquitectura | Proposta v0.1 | Monólito modular, Angular, Spring Boot e PostgreSQL; decisões registadas como propostas. |
| Revisão clínica | Por fazer | Protocolos de triagem, documentação, assinaturas, resultados críticos e administração de medicamentos carecem de validação. |
| Revisão jurídica e privacidade | Por fazer | Confirmar legislação, obrigações perante a APD e requisitos fiscais/sanitários com assessoria local. |
| Protótipo de UX | Por fazer | Validar em tarefas reais, dispositivos e condições de conectividade locais. |
| Desenvolvimento | Não iniciado | Só começa após a passagem formal da descoberta/desenho e aprovação do primeiro âmbito. |

## 3. Registo das fases

A sequência é deliberadamente faseada. Cada fase tem critérios de saída no [plano de fases](06-plano-de-fases-e-aceitacao.md); as durações serão estimadas depois de conhecer equipa, acesso a utilizadores, orçamento e infraestrutura.

| ID | Fase | Estado em 2026-12-07 | Condição principal de saída |
|---|---|---|---|
| P0 | Descoberta, governação e validação do problema | **Em curso — propostas registadas; evidência de campo pendente** | Fluxos observados, responsáveis identificados, riscos e âmbito do piloto aprovados. |
| P1 | Desenho de produto, protótipo e especificação | Pendente | Protótipo testado; regras clínicas, permissões e contratos de dados validados. |
| P2 | Fundação técnica e segurança | Pendente | Ambientes, identidade, organização, auditoria, CI/CD, backups e controlos testados. |
| P3 | Atendimento ambulatório essencial | Pendente | Cadastro, agenda/fila, triagem e consulta funcionam de ponta a ponta em ambiente de teste. |
| P4 | Diagnóstico, farmácia e caixa | Pendente | Pedidos/resultados, stock/dispensa e facturação reconciliam sem quebrar o fluxo urgente. |
| P5 | Piloto controlado | Pendente | Utilização acompanhada, reconciliação de dados, recuperação e suporte exercitados. |
| P6 | Internamento e módulos clínicos avançados | Pendente | Camas, admissões, transferências, cuidados e altas validados pelos serviços. |
| P7 | Interoperabilidade, indicadores e multiunidade | Pendente | Contratos de integração, privacidade, reconciliação e suporte aprovados. |
| P8 | Expansão e operação contínua | Pendente | Plano de implantação, formação, continuidade e melhoria contínua aprovado por unidade. |

As fases P3–P7 podem ser divididas em entregas menores e demonstráveis. Uma unidade-piloto não deve receber módulos que ainda não tenham sido aceites, treinados e configurados.

## 4. Registo de actualizações

| Data | Actualização | Resultado / seguimento |
|---|---|---|
| 2026-12-07 | Criada a primeira estrutura documental de visão, arquitectura, domínios, segurança, operação, fases e decisões. | Fazer descoberta no terreno; confirmar pressupostos e actualizar este registo antes de iniciar a implementação. |
| 2026-12-07 | Preparada a matriz de descoberta para acompanhar hipóteses, evidências, responsáveis e decisões. | Estado continua P0; nenhuma questão foi validada no terreno. Usar a matriz em entrevistas autorizadas e registar as lacunas. |
| 2026-12-07 | Incorporadas respostas propostas pelo proponente para 40 itens P0 e criada uma síntese por domínio. | Propostas não equivalem a entrevistas/evidência de campo. Referências legais e técnicas indicadas aguardam confirmação oficial e aprovação competente. |

## 5. Pressupostos e referências por validar

1. A primeira instalação terá uma instituição/unidade principal, podendo incluir vários departamentos e locais.
2. A aplicação deve funcionar na rede local da instituição sem Internet pública; a sincronização multiunidade ficará fora do primeiro MVP.
3. O número interno do paciente é único no âmbito da instituição. BI/passaporte não será obrigatório para prestar atendimento, sujeito a confirmação do procedimento e base legal aplicável.
4. A triagem usa protocolo aprovado pela instituição e é preenchida por profissional habilitado; o software não decide a prioridade sozinho.
5. A integração com DHIS2, normas nacionais, seguradoras, pagamentos electrónicos e sistemas existentes depende de requisitos, credenciais de teste e aprovação formal.
6. As referências à Lei n.º 22/11, PDN 2023–2027, Lei de Bases n.º 2/26, Decreto Presidencial n.º 71/25, OMS/IITT e DHIS2 foram indicadas pelo proponente. Texto oficial, publicação, vigência, interpretação, aplicação e requisitos concretos precisam de confirmação independente antes de produção.
7. Um percurso em papel de contingência é necessário para falha de energia, rede local ou sistema; a unidade definirá quem reconcilia os registos depois.

## 6. Próximas acções de descoberta

O [guia de descoberta e workshops](08-plano-de-descoberta-e-workshops.md) contém o roteiro de entrevistas; a [matriz](09-matriz-de-descoberta-e-validacao.md) e as [respostas propostas P0](10-respostas-propostas-p0.md) acompanham hipóteses, validações e decisões. As respostas actuais não são evidência de campo.

- Escolher formalmente a unidade-piloto e nomear patrocinador, responsáveis clínico, administrativo, privacidade/segurança, operacional e técnico.
- Obter e verificar publicações oficiais e parecer jurídico para as referências legais/fiscais indicadas; confirmar obrigações perante a APD e AGT conforme o tipo de instituição.
- Mapear um dia real de atendimento: chegada, identificação, triagem, consulta, pedidos, resultados, prescrição, dispensa, cobrança, seguimento e arquivo.
- Medir conectividade (Internet e LAN separadamente), energia, dispositivos, impressoras, leitores de código de barras e capacidade de suporte.
- Identificar variações entre consulta programada, urgência, pediatria, maternidade, internamento e atendimento sem documento de identificação.
- Observar como são registados lotes, validades, pagamentos parciais, isenções, devoluções, resultados e correcções.
- Recolher amostras **anonimizadas** de formulários e relatórios; não copiar dados clínicos identificáveis para esta documentação.
- Validar o modelo de implantação e a capacidade real de cópias de segurança e recuperação.
- Aprovar, por escrito, o que entra no primeiro piloto e o que fica explicitamente fora.
