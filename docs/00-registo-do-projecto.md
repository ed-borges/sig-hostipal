# Registo do projecto

**Produto:** SIG-Hospitalar
**Versão documental:** 0.9 (primeira fatia de desenvolvimento não-clínico iniciada)
**Actualizado em:** 2026-12-07
**Estado global:** Fase 0 — definição de perfis e validação sectorial em curso; não há instituição-piloto seleccionada.
**Repositório:** `ed-borges/sig-hostipal`

## 1. Propósito deste registo

Manter uma fonte única e auditável sobre a fase actual, decisões, entregáveis, riscos, pressupostos e questões em aberto. Não existe instituição específica escolhida para implementação. Os estados só passam a **Aprovado** após validação dos responsáveis funcionais, clínicos, jurídicos e técnicos relevantes; perfis de referência não são validação institucional nem evidência de prática nacional.

## 2. Estado actual

O produto será concebido para se adaptar a diferentes realidades de unidades sanitárias em Angola, sem ficar preso a uma clínica/hospital específico. A CubaMedi foi indicada pelo proponente como uma clínica a quem pretende apresentar o sistema quando houver uma versão demonstrável. É um possível destino de demonstração, não uma parceira, instituição-piloto ou fonte de requisitos confirmada. A documentação propõe perfis de referência, uma matriz de capacidades e configuração por instituição, instalação e serviço. Foram recebidas respostas propostas para 40 itens da matriz P0 e registadas sete entrevistas profissionais anonimizadas (uma por função), presenciais e semiestruturadas, com consentimento verbal para uso anónimo no desenho; não foram recolhidos dados de pacientes. A amostra fornece evidência inicial de três tipos de contexto, mas tem n=1 por função, não cobre cuidados primários rurais nem unidades de referência/especialidade e não constitui validação institucional ou nacional. **Foi iniciada uma fatia experimental e não-clínica:** protótipo Angular de recepção/fila com dados sintéticos e API Spring Boot limitada a health checks, sem persistência, autenticação institucional ou rotas de negócio. Não há uma instituição-piloto; protocolos/regras locais ainda exigem aprovação competente. Referências legais/técnicas indicadas pelo proponente ainda precisam de confirmação independente.

| Área | Estado | Observação |
|---|---|---|
| Perfis institucionais | Proposta | Arquétipos para cuidados primários, ambulatório, hospital geral e referência/especialidade; não são classificação oficial nem configuração validada. |
| Descoberta sectorial | Parcial | Sete entrevistas anonimizadas em sete unidades e três contextos gerais, uma por função; faltam cuidados primários rurais, referência/especialidade e observação/triangulação. |
| Requisitos e priorização | Rascunho | Sete entrevistas e a primeira classificação comum/opcional/condicional/integração registadas; requisitos continuam candidatos, sem aprovação como padrão nacional ou escopo final do MVP. |
| Arquitectura | Proposta v0.1; baseline executável provisório | Monólito modular proposto; skeleton Java 21/Spring Boot 4.2.0 e Angular 22.3.2/Node 22.22.3. Versões ainda precisam de build CI, revisão de suporte/licenças e ADR antes de produção; PostgreSQL e isolamento por validar. |
| Revisão clínica | Por fazer | Protocolos, modelos, resultados críticos, prescrição e cuidados precisam de aprovação clínica competente. |
| Revisão jurídica e privacidade | Por fazer | Confirmar legislação, APD, fiscalidade, contratos e transferências com assessoria local. |
| Protótipo de UX | Inicial, não validado | Painel sintético de recepção/fila em Angular; sem feedback de utilizadores, persistência ou fluxos clínicos. Testar tarefas com profissionais representativos e condições de conectividade. |
| Instituição-piloto | Não seleccionada | Escolher uma instituição voluntária mais tarde, para validar implantação/produção controlada; não é requisito para definir os arquétipos. |
| Demonstração | CubaMedi indicada pelo proponente | Apresentação futura planeada; sem confirmação de contacto, autorização, parceria, acesso a profissionais ou validação. Usar dados sintéticos. |
| Desenvolvimento | Em curso — fundação e protótipo não-clínicos | Continua limitado a health check técnico e interface com dados sintéticos; não autoriza uso real nem substitui gates P0/P1 antes de fluxos clínicos. |

## 3. Registo das fases

A sequência é faseada. A descoberta e o desenho do produto podem usar múltiplos contextos representativos; a implantação real em produção exige uma unidade que aceite ser piloto e aprove os seus próprios protocolos, dados e operação.

| ID | Fase | Estado em 2026-12-07 | Condição principal de saída |
|---|---|---|---|
| P0 | Descoberta, governação e validação do problema | **Em curso — sete entrevistas documentadas; cobertura e revisão institucional incompletas** | Variações, fluxos comuns, evidências, lacunas e responsáveis documentados; escopo de referência revisto. Não exige escolher já um hospital. |
| P1 | Desenho de produto, arquitectura e protótipo | **Protótipo sintético de recepção/fila iniciado; feedback e escopo MVP pendentes** | Perfis/configurações e fluxos prototipados e testados com representantes; regras clínicas e legais pendentes explicitamente bloqueadas. |
| P2 | Fundação técnica e segurança | **Em início — health check público mínimo; CI/backend ainda por validar** | Ambiente, identidade, organização, configuração versionada, auditoria, backups e isolamento testados. |
| P3 | Atendimento ambulatório essencial | Pendente | Núcleo configurável funciona em testes dos perfis de referência; aceitação clínica/operacional definida antes de uso real. |
| P4 | Diagnóstico, farmácia e caixa | Pendente | Módulos independentes activam-se conforme a unidade e passam validação clínica, farmacêutica e fiscal. |
| P5 | Piloto controlado numa instituição voluntária | Pendente | Unidade real escolhida, configurada, formada e autorizada; operação, segurança e recuperação exercitadas. |
| P6 | Internamento e módulos clínicos avançados | Pendente | Camas, admissões, transferências, cuidados e módulos especializados validados pelos serviços que os usam. |
| P7 | Interoperabilidade, indicadores e multiunidade | Pendente | Contratos, privacidade, isolamento, reconciliação e suporte aprovados. |
| P8 | Expansão e operação contínua | Pendente | Implantação por instituição, formação, suporte, continuidade e melhoria contínua aprovados. |

Os perfis de referência apoiam protótipos e testes sintéticos; não substituem uma instituição-piloto antes de entrada em produção.

## 4. Registo de actualizações

| Data | Actualização | Resultado / seguimento |
|---|---|---|
| 2026-12-07 | Criada a primeira estrutura documental de visão, arquitectura, domínios, segurança, operação, fases e decisões. | Validar pressupostos e actualizar o registo com evidências autorizadas. |
| 2026-12-07 | Preparada a matriz de descoberta para acompanhar hipóteses, evidências, responsáveis e decisões. | Nenhuma questão foi validada no terreno; usar a matriz em entrevistas e workshops autorizados. |
| 2026-12-07 | Incorporadas respostas propostas para 40 itens P0 e criada uma síntese por domínio. | Propostas não equivalem a evidência; referências legais/técnicas aguardam verificação e aprovação competente. |
| 2026-12-07 | Confirmado que não há uma instituição específica para implementação; iniciada a abordagem de perfis configuráveis para Angola. | Definir arquétipos de referência sem os tratar como taxonomia oficial; manter a selecção do piloto real para P5. |
| 2026-12-07 | Criada a primeira matriz de capacidades por perfil com núcleo comum, módulos opcionais e gates de activação. | Rascunho sintético; rever com profissionais de diferentes contextos antes de aprovar o escopo do MVP. |
| 2026-12-07 | CubaMedi indicada pelo proponente como clínica a quem pretende apresentar o sistema quando houver versão demonstrável. | Preparar demonstração segura com perfil ambulatório e dados fictícios; não tratar como parceria, piloto ou validação. |
| 2026-12-07 | O proponente confirmou que a nota que classificava datas/contextos/participantes como simulados estava errada; os sete relatos e a proveniência da Secção 1 correspondem a entrevistas reais anonimizadas. | Registos organizados em `docs/09` e `docs/14`; uma pessoa por função, consentimento verbal para uso anónimo no desenho e sem dados de pacientes. Confiança baixa por função; não atribuir à CubaMedi nem tratar como aprovação institucional/nacional. |
| 2026-12-07 | Iniciada uma fatia experimental de desenvolvimento: UI Angular de recepção/fila com interacções em memória e API Spring Boot com saúde técnica e negação das restantes rotas. | Apenas dados sintéticos; sem OIDC, PostgreSQL, migrações, armazenamento, integração ou fluxos clínicos. Build/testes frontend locais passaram; backend aguarda execução em CI/JDK 21. A Fase 0 e a validação do protótipo continuam abertas. |

## 5. Pressupostos e referências por validar

1. O produto deve suportar diferentes tipos de instituição/serviço; não há unidade-piloto seleccionada nesta fase.
2. A primeira implantação real poderá ser dedicada a uma instituição; a capacidade multi-instituição do produto não implica partilha de dados nem registo nacional de pacientes.
3. O sistema deve considerar operação local sem Internet pública, variabilidade de energia, equipas pequenas, papel e sistemas existentes; condições reais precisam de medição por local.
4. O identificador interno é único no escopo institucional; BI/passaporte não será assumido como pré-requisito universal, sujeito a confirmação de procedimento e base legal.
5. Triagem usa protocolo aprovado pela instituição que o adopta; nenhum protocolo único é presumido.
6. Integração com DHIS2, normas nacionais, seguradoras, pagamentos, fiscalidade e sistemas existentes depende de contratos, especificações e aprovação formal.
7. As referências à Lei n.º 22/11, PDN 2023–2027, Lei de Bases n.º 2/26, Decreto Presidencial n.º 71/25, OMS/IITT e DHIS2 foram indicadas pelo proponente. Texto oficial, publicação, vigência, interpretação, aplicação e requisitos concretos precisam de confirmação independente antes de produção.
8. O primeiro piloto em produção será uma instituição voluntária seleccionada mais tarde; sem essa instituição, só se fazem desenho, testes sintéticos e validação consultiva, não go-live.
9. A CubaMedi é identificada pelo proponente como clínica e possível destino de demonstração. Não foram fornecidos detalhes dos seus serviços, operações, sistemas ou conectividade; nada disso deve ser presumido nem qualquer dado real utilizado sem autorização.

## 6. Próximas acções

O [guia de descoberta e workshops](08-plano-de-descoberta-e-workshops.md), a [matriz P0](09-matriz-de-descoberta-e-validacao.md), as [respostas propostas](10-respostas-propostas-p0.md), o [plano de perfis/configuração](11-perfis-e-configuracao-angola.md), a [matriz de capacidades](12-matriz-de-capacidades-por-perfil.md), os [relatos funcionais de profissionais](14-perfis-funcionais-e-fluxos-propostos.md) e o [plano de demonstração para a CubaMedi](13-plano-de-demonstracao-cubamedi.md) orientam a descoberta, o desenho e uma futura apresentação segura.

- Testar o protótipo sintético com profissionais autorizados para observar a divergência R-01/R-03 e obter feedback adicional de cuidados primários rurais e unidades de referência/especialidade; manter essas lacunas como propostas até validação.
- Rever a [matriz de capacidades](12-matriz-de-capacidades-por-perfil.md) com representantes, marcando o que é núcleo, opcional, condicional ou integração; não escolher uma instituição inexistente como se fosse piloto.
- Procurar participação consultiva de profissionais de cuidados primários, clínicas/ambulatório, hospitais gerais e unidades de referência/especialidade, quando houver acesso/autorização.
- Obter/verificar fontes oficiais e parecer jurídico para requisitos de saúde, protecção de dados, APD, fiscalidade e interoperabilidade.
- Validar protocolos, modelos, permissões, agendas, catálogos, equipamentos e condições de conectividade com profissionais competentes.
- Criar testes sintéticos para cada perfil; deixar explícito que não substituem observação nem aceitação de uma unidade real.
- Quando houver versão estável, preparar e agendar com a CubaMedi uma apresentação de demonstração conforme o plano; usar dados fictícios e pedir autorização separada para qualquer feedback estruturado.
- Escolher uma instituição-piloto voluntária em P5 antes de migração de dados reais ou produção.
