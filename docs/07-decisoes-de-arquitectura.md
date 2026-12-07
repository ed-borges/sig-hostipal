# Registo de decisões de arquitectura (ADR)

As decisões abaixo são **propostas v0.1**, não compromissos imutáveis. Cada ADR deve ser revisto após a descoberta e ter um responsável e uma data de aprovação. Alterações a decisões aprovadas devem explicar motivo, impacto e plano de migração.

## ADR-001 — Monólito modular antes de microserviços

- **Estado:** Proposto; aprovação pendente.
- **Contexto:** O produto começa em unidades com equipas e infraestrutura potencialmente pequenas. Separar serviços desde o primeiro dia cria custos de rede, observabilidade, deploy, segurança e transacções distribuídas.
- **Decisão:** Uma aplicação Spring Boot deployável, dividida em módulos de domínio com limites de dependência verificados. Cada módulo possui as suas regras e acesso aos seus repositórios. Comunicação entre módulos por serviços de aplicação/contratos e eventos internos; não por leitura arbitrária das tabelas de outro módulo.
- **Consequências:** Transacções locais são simples e o deploy inicial é menor. Um módulo que venha a necessitar de escala ou ciclo de lançamento independente pode ser extraído depois, quando houver métricas e fronteiras estáveis.
- **Não fazer:** Introduzir Kafka, Kubernetes ou microserviços sem caso de uso, equipa de operação e benefício demonstrado.

## ADR-002 — Disponibilidade local; sincronização desconectada posterior

- **Estado:** Proposto; sujeito a validação de campo.
- **Contexto:** Internet intermitente não deve interromper o atendimento dentro da unidade. Sincronização multi-master de prontuários pode causar conflitos clínicos e duplicados perigosos.
- **Decisão:** A aplicação e autenticação da instalação inicial ficam na rede local. Internet é necessária apenas para integrações/remoto que tenham sido aprovados. Não prometer operação de vários servidores isolados com sincronização automática no MVP.
- **Consequências:** Se a LAN/servidor local falhar, aplica-se procedimento de contingência em papel ou ambiente redundante aprovado. Futura sincronização será por eventos idempotentes, com reconciliação humana para conflitos clínicos e financeiros.

## ADR-003 — Identidade interna do paciente separada de documentos civis

- **Estado:** Proposto.
- **Contexto:** Nem todos os pacientes podem apresentar BI/passaporte, e documentos podem mudar ou estar ausentes.
- **Decisão:** UUID técnico e número de processo legível, único dentro da instituição. BI, passaporte e outros identificadores são identificadores opcionais, com tipo/emissor e protecção apropriada. QR contém referência opaca, nunca nome, diagnóstico ou número civil.
- **Consequências:** Pesquisa de duplicados usa sinais múltiplos e revisão humana; não se fundem processos automaticamente. Identidade nacional partilhada é integração futura, sujeita a base legal e mecanismo oficial.

## ADR-004 — Stack Java/Spring Boot + Angular + PostgreSQL

- **Estado:** Stack escolhida pelo proponente; versões por fixar.
- **Decisão:** Backend Java com Spring Boot, frontend Angular e base de dados PostgreSQL. Seleccionar versões ainda suportadas no início da implementação, fixar versões e dependências, executar actualizações de segurança e documentar compatibilidade.
- **Baseline a avaliar:** Java LTS suportado pela versão seleccionada do Spring Boot; Angular numa versão suportada; PostgreSQL numa versão suportada pelo fornecedor da instalação. Java 21 pode ser a base inicial, mas deve ser comparado com a LTS mais recente disponível e com o ciclo de suporte antes do bloqueio de versões.
- **Consequência:** A compatibilidade e licenças de todas as bibliotecas, extensões e componentes devem ser verificadas; dependências não devem ser escolhidas apenas por popularidade.

## ADR-005 — PostgreSQL transaccional e propriedade de dados por módulo

- **Estado:** Proposto.
- **Decisão:** PostgreSQL como fonte transaccional inicial, uma instalação lógica por implantação. Módulos são proprietários das suas tabelas e migrações. Queries entre domínios passam por interfaces definidas; relatórios pesados usam vistas/projecções controladas ou exportação, sem sobrecarregar transacções clínicas.
- **Consequências:** Forte consistência para pagamentos, dispensações, reservas de camas e assinaturas clínicas. FHIR/integrações não serão acoplados directamente ao esquema interno.

## ADR-006 — OIDC para identidade e autorização no domínio da aplicação

- **Estado:** Proposto; deve ser testado em rede isolada.
- **Decisão:** Usar OpenID Connect para autenticação (Keycloak é a primeira opção a avaliar numa instalação local). A aplicação mantém as permissões de domínio, associação a instituição/unidade/departamento e escopo clínico; o fornecedor de identidade não é a fonte única de autorização.
- **Navegador:** Preferir sessão same-origin com cookie `HttpOnly`, `Secure`, `SameSite` e protecção CSRF via backend/BFF. Não persistir tokens de acesso em `localStorage`. Se a implementação optar por SPA com tokens directos, a decisão e o modelo de ameaça precisam de ADR próprio.
- **Consequências:** MFA obrigatório para funções administrativas/remotas quando a infraestrutura o permitir; contas de emergência e recuperação devem ser testadas sem Internet pública.

## ADR-007 — Auditoria append-only e correcções clínicas como adendas

- **Estado:** Proposto.
- **Decisão:** Registar eventos de segurança e de negócio em trilho append-only, com identidade do actor, objecto, acção, hora, contexto e motivo quando necessário. Nota clínica assinada não é silenciosamente editada ou apagada; corrige-se por adenda ligada à versão original. Operações financeiras/de stock são revertidas por movimentos compensatórios, não por apagamento.
- **Consequências:** A política de retenção, acesso ao registo e resistência a adulteração deve ser validada por segurança e assessoria jurídica.

## ADR-008 — Urgência não depende de pagamento

- **Estado:** Regra de produto proposta; foi indicada pelo proponente uma referência à Lei de Bases n.º 2/26, mas o texto oficial, vigência e aplicação ainda precisam de verificação jurídica.
- **Decisão:** O estado financeiro nunca bloqueia triagem nem assistência de urgência. Facturação, isenção ou reconciliação podem ser executadas antes, durante ou depois do atendimento segundo política da unidade, sem remover as verificações clínicas.
- **Consequências:** Estados clínico e financeiro são separados; um teste de aceitação impede qualquer regressão que coloque um bloqueio de caixa no fluxo urgente. Direcção clínica/jurídica deve aprovar o procedimento local e a cobrança posterior.

## ADR-009 — Interoperabilidade por adaptadores e contratos versionados

- **Estado:** Proposto.
- **Decisão:** API REST `/api/v1`, documentada em OpenAPI. Integrações futuras ficam em adaptadores isolados e usam outbox/inbox idempotentes. Avaliar FHIR para recursos clínicos e DHIS2 para indicadores agregados, sem assumir que um formato resolve identidades, autorizações ou fluxos locais.
- **Consequências:** Cada integração precisa de dono, base legal, contrato de dados, testes de conformidade, monitorização, repetição segura e procedimento de reconciliação.

## ADR-010 — Isolamento de instituições

- **Estado:** Proposto; decisão final depende do modelo de negócio e implantação.
- **Decisão inicial:** Instalação dedicada por instituição para piloto, evitando partilha inadvertida de dados. Em futura oferta SaaS, escolher explicitamente entre base/instância por cliente ou esquema partilhado com `institution_id`, políticas PostgreSQL (RLS), testes contra fuga de dados, chaves e backups segregados.
- **Consequências:** Não desenhar relatórios, identificadores ou permissões assumindo que um utilizador pode ver todas as instituições.

## Modelo para novas decisões

Para cada decisão futura, registar: ID/título, data, responsável, estado, contexto, opções consideradas, decisão, consequências positivas/negativas, requisitos de segurança/privacidade, plano de migração, testes de aceitação e ligações a decisões relacionadas.
