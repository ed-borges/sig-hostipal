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

- **Estado:** Baseline provisório para fundação experimental; revisão de CI, segurança, licenças, implantação e aprovação de produção pendentes.
- **Decisão:** Backend Java com Spring Boot, frontend Angular e PostgreSQL proposto. Para a primeira fatia não-clínica, fixar Java 21/Spring Boot 4.2.0 e Angular 22.3.2/Node 22.22.3/TypeScript 6.0.3 nos manifestos. Spring Boot 4.2.0 publica suporte a Java 17–27 e Maven 3.6.3+; Angular 22.3.2 publica os intervalos de Node `^22.22.3 || ^24.15.0 || >=26.0.0` e o compilador requer TypeScript `>=6.0 <6.1`.
- **Fora desta decisão inicial:** versão PostgreSQL, fornecedor OIDC, topologia de produção e ambiente de implantação; escolher após verificar suporte, licenças, contratos e capacidade local.
- **Consequência:** A build/verificação do esqueleto backend passou em CI na PR #18, mas o backend não foi compilado localmente neste ambiente e a compatibilidade/licenças de todas as bibliotecas, extensões e componentes ainda precisam de revisão. CI não estabelece aprovação para produção, fluxos clínicos nem uso de dados reais.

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

- **Estado:** Proposto; nenhuma instituição-piloto foi seleccionada.
- **Contexto:** O produto deve servir perfis institucionais variados. Adaptabilidade funcional não autoriza a partilha de dados clínicos entre instituições.
- **Decisão inicial:** Reutilizar o produto através de configuração por instituição, mantendo implantação dedicada/isolada como modelo inicial. Não criar identificador nacional de paciente nem partilha entre instituições por defeito. Uma oferta SaaS partilhada só será considerada com `institution_id` invariável, autorização por recurso, políticas PostgreSQL (RLS) ou isolamento equivalente, testes contra fuga, segregação de cópias/chaves e aprovação jurídica.
- **Consequências:** Não desenhar relatórios, identificadores ou permissões assumindo que um utilizador pode ver todas as instituições. A implantação multi-instituição é uma decisão técnica/operacional separada da existência de perfis configuráveis.

## ADR-011 — Perfis configuráveis, não forks de código

- **Estado:** Proposto; arquétipos a validar.
- **Contexto:** Não há hospital ou clínica específico para implementação. O produto deve adaptar-se a unidades pequenas, clínicas ambulatórias e hospitais de diferentes dimensões sem assumir que os seus serviços, políticas ou protocolos são iguais.
- **Decisão:** Criar perfis de referência para design/testes e configurar módulos, organização, formulários, catálogos, protocolos e integrações como dados versionados por escopo. Os perfis não são classificação oficial nem valores clínicos/fiscais por omissão. Limites de segurança, auditoria, integridade e isolamento não podem ser sobrescritos por configuração local.
- **Consequências:** Evita cópias de código por instituição e permite módulos opcionais; aumenta a necessidade de governação de configuração, validação, versionamento, teste e rollback. Variações sem dono/aprovador não são habilitadas.

## ADR-012 — Descoberta sem unidade-piloto seleccionada

- **Estado:** Decisão de produto proposta, aceite como pressuposto de trabalho; validação sectorial pendente.
- **Contexto:** O proponente informa que não existe instituição específica para implementar neste momento.
- **Decisão:** A descoberta e o desenho inicial usam perfis de referência, participantes e dados sintéticos; não bloqueiam na escolha imediata de uma unidade. Entrevistas/observações representativas continuam necessárias para validar necessidades. Antes de migração de dados reais, operação clínica ou go-live, será escolhida uma instituição voluntária que aprove a sua configuração e participe no piloto controlado.
- **Consequências:** O sistema não pode alegar validação nacional a partir de arquétipos. A ausência de piloto impede aceitação em produção, mas não impede protótipos e definição de uma arquitectura configurável.

## ADR-013 — Limitar a demonstração de pacientes a dados sintéticos em memória

- **Data:** 2026-12-07.
- **Estado:** Aceite apenas como limite da demonstração; arquitectura de produção pendente.
- **Contexto:** Ainda não há unidade-piloto, regras locais aprovadas, validação institucional ou autorização para utilizar dados reais. Uma experiência visual de cadastro/duplicados pode apoiar desenho, mas não deve criar a impressão de estar pronta para atendimento.
- **Decisão:** A vista Angular usa apenas registos e códigos sintéticos `DEMO-P-*`, estado volátil em memória, pesquisa por código/rótulos e estados documentais sem números/imagens. O cenário de possível duplicado aponta a um candidato sintético fixo e permite apenas fechar ou filtrar/consultar o código; não cria registos duplicados nem funde/desfunde. Não ligar a persistência, API, serviços externos ou dados reais nesta fatia.
- **Consequências:** A demonstração é reiniciada ao actualizar a página e não oferece trilho de auditoria, autorização real, detecção de duplicados ou fluxo de resolução. Não é cadastro clínico nem valida política sobre BI/passaporte ou revisão humana. O domínio de produção exige decisão própria sobre minimização, unicidade, pesquisa, permissões, auditoria, revisão/curadoria, reversibilidade, retenção e aceitação local.
- **Critério de mudança:** Qualquer pedido para aceitar dados reais, persistir identidades, automatizar comparação/fusão ou usar esta interface num atendimento requer revisão de segurança/privacidade, requisitos aprovados e um novo gate P1/P2 antes da alteração.

## ADR-014 — Limitar Consultas a rascunhos de demonstração não clínicos

- **Data:** 2026-12-07.
- **Estado:** Aceite apenas como limite da demonstração; modelo e arquitectura de notas clínicas pendentes.
- **Contexto:** O módulo Consultas é o próximo fluxo de interface, mas não foi fornecido um modelo de nota aprovado nem informação suficiente para implementar autoria, assinatura, finalização, auditoria ou persistência. Os campos de texto livre não conseguem garantir que só recebam conteúdo fictício.
- **Decisão:** Expor apenas encontros com códigos sintéticos cujo estado de demonstração é `in-progress`. Permitir acrescentar texto livre como rascunho local não assinado, ligado ao código, guardado em memória e perdido ao actualizar. Não inventar campos/modelos clínicos ou activar diagnóstico, plano terapêutico, prescrição, assinatura ou finalização. Não ligar a API, persistência ou dados reais; avisar que o campo livre não bloqueia informação real.
- **Consequências:** A vista serve apenas para experimentar navegação e captura de texto fictício; não satisfaz FR-ENC-01 nem FR-CLI-01/02, não é registo clínico e não deve ser usada com pacientes. A implementação de produção exige requisitos e modelo aprovados, permissões, autoria, versionamento, assinatura/finalização, adendas, auditoria, retenção, segurança, integração e aceitação institucional definidos por responsáveis competentes.
- **Critério de mudança:** Qualquer pedido para aceitar dados reais, persistir notas, enviar dados à API, finalizar/assinar conteúdo ou usar esta interface em atendimento requer decisão/revisão clínica, institucional, legal e de segurança e gate P1/P2 antes da alteração.

## Modelo para novas decisões

Para cada decisão futura, registar: ID/título, data, responsável, estado, contexto, opções consideradas, decisão, consequências positivas/negativas, requisitos de segurança/privacidade, plano de migração, testes de aceitação e ligações a decisões relacionadas.
