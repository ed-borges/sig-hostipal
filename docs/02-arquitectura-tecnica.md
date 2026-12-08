# Arquitectura técnica proposta

**Estado:** desenho v0.1 para revisão na Fase 0/1; primeira fatia experimental de código iniciada.
**Stack:** Java + Spring Boot (backend), Angular (frontend) e PostgreSQL (proposta de persistência).
**Baseline provisório de desenvolvimento (2026-12-07):** Java 21/Spring Boot 4.2.0 e Angular 22.3.2/Node 22.22.3/TypeScript 6.0.3. Spring Boot 4.2.0 declara Java 17–27 e Maven 3.6.3+; Angular 22.3.2 publica os intervalos de Node `^22.22.3 || ^24.15.0 || >=26.0.0`, e o compilador Angular 22.3.2 exige TypeScript `>=6.0 <6.1`. A compilação/testes Angular passaram localmente e a verificação do esqueleto Spring Boot passou em CI na PR #18; o backend não foi executado localmente por falta de JDK/Maven neste ambiente. Baseline não aprovado para produção nem substitui revisão de licenças, segurança, operação e versões suportadas na instalação. Fontes de compatibilidade consultadas: [requisitos do Spring Boot 4.2.0](https://github.com/spring-projects/spring-boot/blob/v4.2.0/documentation/spring-boot-docs/src/docs/antora/modules/ROOT/pages/system-requirements.adoc), [metadados Angular Core 22.3.2](https://registry.npmjs.org/@angular/core/22.3.2) e [metadados Angular Compiler CLI 22.3.2](https://registry.npmjs.org/@angular/compiler-cli/22.3.2).

## 1. Decisão arquitectural central

Começar por um **monólito modular**: uma aplicação backend Spring Boot e uma aplicação Angular, com limites internos explícitos por domínio. Usar PostgreSQL para dados transaccionais e manter autenticação, integrações e armazenamento de ficheiros como componentes substituíveis. Não dividir em microserviços antes de existirem necessidades de escala, equipa e operação que justifiquem esse custo.

Este desenho permite que uma clínica opere com uma implantação simples e que módulos sejam extraídos no futuro sem começar com transacções distribuídas, múltiplas bases de dados e deploys difíceis de suportar.

## 2. Vista de contexto e implantação inicial

```mermaid
flowchart LR
  staff[Profissionais e administração]
  browser[Navegador na LAN]
  proxy[Proxy HTTPS same-origin<br/>Angular + encaminhamento /api]
  api[Spring Boot<br/>monólito modular]
  db[(PostgreSQL<br/>dados transaccionais e outbox)]
  idp[Servidor OIDC local<br/>Keycloak a avaliar]
  files[(Armazenamento de anexos<br/>opcional, cifrado e separado)]
  backup[Destino de cópias cifrado<br/>local + cópia secundária quando possível]
  external[Integrações autorizadas<br/>DHIS2, laboratório, pagamentos, etc.]
  internet[(Internet pública<br/>não é dependência do atendimento local)]

  staff --> browser --> proxy --> api
  api <--> db
  browser -. sessão/OIDC .-> idp
  api -. autenticação/autorização .-> idp
  api -. objectos autorizados .-> files
  db --> backup
  files --> backup
  api -->|adaptadores + outbox| external
  external -. ligação sujeita a disponibilidade .-> internet
```

**Fronteira de confiança:** navegador e LAN são utilizadores não confiáveis; o proxy só aceita tráfego previsto; API confirma identidade e permissão; base de dados/anexos não ficam expostos ao navegador; integrações recebem apenas payloads aprovados. A LAN reduz dependência da WAN, mas não é por si só um controlo de segurança.

## 3. Componentes

### 3.1 Frontend Angular

- Aplicação web responsiva em Português de Angola; desktop de recepção/consulta como principal alvo inicial, com teste em equipamentos reais.
- Organização por funcionalidades e responsabilidade: `core` (sessão, autorização visual, navegação, tratamento de erros), `shared` (componentes e formatos sem regras clínicas), e funcionalidades `patients`, `scheduling`, `triage`, `encounters`, `laboratory`, `pharmacy`, `billing`, `inpatient`, `administration` e `reports`.
- Rotas e bundles carregados por funcionalidade para reduzir o carregamento inicial e manter fronteiras claras.
- Formulários tipados, validação próxima do campo e validação obrigatória também no backend. Mensagens não devem expor detalhes internos ou PHI em notificações/logs.
- Componentes de estado mostram claramente: rascunho, submetido, em validação, finalizado, cancelado, erro de sincronização ou indisponível. Não optimizar a interface para ocultar falhas.
- Guardas Angular servem para usabilidade; **não** são mecanismo de autorização. A API verifica permissões em todas as operações e objectos.
- Cliente de API baseado em contratos OpenAPI publicados pelo backend; avaliar geração de tipos para evitar DTOs duplicados.
- Preferir estado de ecrã local e serviços por funcionalidade. Acrescentar biblioteca de estado só quando complexidade/concorrência de dados justificar.
- Não guardar dados clínicos em `localStorage`, caches de Service Worker ou telemetria. O primeiro lançamento não é uma aplicação offline do posto de trabalho. PWA/cache de activos estáticos poderá ser avaliado separadamente, sem cache de respostas com PHI.
- Gestão de sessão same-origin via cookie seguro/BFF é a opção preferida; proteger acções contra CSRF e evitar tokens persistentes no armazenamento do navegador.
- Acessibilidade: foco visível, navegação por teclado, rótulos, contraste, estados não indicados apenas por cor, impressão clara e mensagens compatíveis com leitor de ecrã.

#### Fronteira da demonstração actual de pacientes (P1; 2026-12-07)

A vista Angular de pacientes é uma **demonstração de interface**, não a implementação do domínio `patient` descrito neste documento. O estado é mantido em sinais locais do componente e desaparece ao actualizar a página. A lista inicia com três registos sintéticos; a pesquisa limita-se ao código/rótulos sintéticos e a acção de criação gera outro código local `DEMO-P-*`. Os estados “não apresentado”, “BI fictício” e “passaporte fictício” são apenas rótulos: não se recolhem números, imagens, nomes, contactos nem outros identificadores reais. Não há chamadas HTTP, `localStorage`, IndexedDB, serviço de sincronização, auditoria persistente ou ligação ao backend.

O cenário de possível duplicado aponta sempre para um candidato sintético pré-existente (`DEMO-P-002`). A interface permite fechar o aviso ou filtrar a lista pelo candidato; não executa comparação probabilística, criação de duplicado, fusão ou desfusão. A indicação de revisão humana não define quem está autorizado, como se documenta a decisão ou qual procedimento deve ser usado. Estes limites são propositais e não validam um processo cadastral local. Um fluxo de produção exige requisitos, acesso por função, audit trail, persistência, política de documentos opcionais e critérios de duplicados aprovados separadamente, além de testes de segurança e aceitação institucional.

Os três diálogos da demonstração transferem o foco ao título ao abrir, mantêm Tab/Shift+Tab dentro do diálogo, fecham com Escape e devolvem o foco ao accionador. O editor de consulta é um painel não modal: leva o foco ao campo de texto e devolve-o ao accionador ao cancelar/guardar. Testes de componente cobrem esses comportamentos; o axe-core verifica os estados de recepção, pacientes, triagem, Consultas, diálogos e editor sem violações detectadas nas regras seleccionadas. A verificação em jsdom desactiva contraste de cor; não substitui teste em browser real, auditoria WCAG, leitor de ecrã ou validação com utilizadores.

A funcionalidade isolada `TriageView` acrescenta apenas um protótipo de captura manual de motivo e observações livres (rótulo, valor e unidade); está rotulada para cenários fictícios e as reavaliações são anexadas como novas entradas. Os campos livres não bloqueiam tecnicamente a inserção de dados reais; o estado permanece em memória e desaparece ao actualizar. Embora o proponente tenha informado que existe protocolo aprovado no serviço, a referência, versão e critérios não foram fornecidos nem configurados nesta build; por isso não há classificação, prioridade, pontuação, alerta ou recomendação clínica. Não usar para registos ou decisões reais.

A funcionalidade isolada `EncounterView` expõe apenas os encontros sintéticos com estado `in-progress` e permite acrescentar texto livre como rascunho local não assinado. O aviso informa que o campo não bloqueia tecnicamente dados reais. Não existe modelo de nota aprovado/configurado, identidade profissional, API, persistência ou auditoria; não há diagnóstico, plano terapêutico, prescrição, assinatura nem finalização. Os rascunhos desaparecem ao actualizar e esta vista não satisfaz os requisitos FR-CLI-01/02 nem está apta para atendimento. Não usar com pacientes ou decisões clínicas.

### 3.2 Backend Java/Spring Boot

Cada módulo possui, por princípio, quatro áreas internas. O desenho final deve ser confirmado com a versão do Spring Boot e dependências escolhidas.

1. **`api`** — controllers REST, DTOs, validação de formato, mapeamento de erros e autorização de rota/objecto.
2. **`application`** — casos de uso/transacções, coordenação entre domínios por interfaces e publicação de eventos.
3. **`domain`** — entidades/valores, invariantes, estados e políticas sem dependência de HTTP ou do fornecedor de base de dados.
4. **`infrastructure`** — repositórios, integração OIDC, armazenamento, clientes externos e implementação de adaptadores.

Pacotes de referência (nomes indicativos):

```text
com.sighospitalar
  platform       # configuração, localização, health, erros comuns não clínicos
  identity       # associação de utilizadores, funções e permissões da aplicação
  organization   # instituição, unidades, departamentos, salas, catálogos e profissionais
  patient        # identidade, processo, contactos, relações, alergias e duplicados
  scheduling     # recursos, disponibilidade, agenda e lista de espera
  encounter      # chegada, fila, encontro e estado do atendimento
  triage         # avaliação, sinais vitais, versão de protocolo e prioridade
  clinical       # notas, diagnósticos, evolução, prescrições e encaminhamentos
  diagnostics    # pedidos, amostras, laboratório, imagiologia e resultados
  pharmacy       # catálogo, lotes, dispensação e stock farmacêutico
  billing        # preços, factura, pagamentos, recibos, dívida e caixa
  inpatient      # camas, admissões, transferências, cuidados e altas
  audit          # eventos de negócio/segurança e pesquisa autorizada
  reporting      # consultas e projecções de leitura com escopo
  integration    # outbox/inbox e adaptadores de terceiros
```

**Limites:** um módulo não importa repositórios nem altera tabelas do outro. Chama um serviço de aplicação público do módulo ou reage a evento bem definido. Eventos internos desacoplam processos; alterações que precisam de consistência imediata ficam na mesma transacção do monólito. Eventos enviados para fora são publicados por padrão **transactional outbox**, com repetição e idempotência. Pode-se avaliar Spring Modulith para verificar fronteiras/documentar módulos, mas não é requisito até avaliar compatibilidade.

### 3.3 Base de dados

- PostgreSQL como fonte de verdade transaccional inicial; esquema relacional, restrições de unicidade/foreign key, transacções ACID, índices deliberados e consultas parametrizadas.
- Uma base por implantação institucional na configuração inicial. O produto é reutilizável entre instituições; módulos são donos de conjuntos de tabelas/migrações, eventualmente agrupados por schema PostgreSQL. A decisão entre schema único e schemas por domínio será confirmada na P1; não usar schema como substituto de autorização.
- Migrações versionadas com ferramenta integrada escolhida (por exemplo, Flyway ou Liquibase); não editar produção manualmente sem migração registada.
- Operações críticas são transaccionais: reservar horário/cama; assinar nota; aprovar resultado; movimentar stock; dispensar; facturar, receber e estornar; registar auditoria.
- Concorrência optimista (`version`/ETag) para edição de recursos; bloqueios/constraints para evitar oversell de lote, reserva dupla e dupla atribuição de cama.
- Dados monetários com decimal de precisão e código de moeda; não usar `float`. Armazenar instantes em UTC, datas clínicas/calendário com semântica local explícita e apresentar no fuso `Africa/Luanda` por defeito.
- Identificadores internos UUID aleatórios; números humanos de processo/documentos são sequenciais apenas segundo regras aprovadas e com mecanismo concorrente por instituição/ano/tipo.
- Índices de pesquisa por nome/documento/telefone devem equilibrar rapidez e privacidade. Evitar expor resultados de pesquisa ampla e limitar paginação/tentativas. Avaliar extensão de similaridade de texto PostgreSQL só com revisão de segurança e desempenho.
- Não incluir conteúdo clínico em chaves de cache, métricas, nomes de ficheiro ou URLs.

### 3.4 Identidade e autorização

Proposta de autenticação OIDC, com fornecedor local (Keycloak a avaliar) para que a autenticação continue disponível sem Internet pública. A aplicação guarda associações entre sujeito autenticado e pessoa/profissional, instituição, serviço, funções e permissões. O serviço de identidade autentica; o backend SIG decide se a pessoa pode executar a acção sobre aquele registo.

**Modelo de autorização recomendado:** RBAC como base (papéis/permissões) + atributos/escopo (instituição, unidade, departamento, contexto de atendimento, sensibilidade, finalidade). Regras avaliadas por caso de uso, não apenas por ecrã.

**Web:** preferir sessão de servidor same-origin via BFF Spring Security e cookie `HttpOnly`, `Secure`, `SameSite`, com defesa CSRF, duração curta e renovação segura. Se for usado fluxo SPA com tokens, não armazenar tokens em `localStorage`; PKCE/OIDC e decisão de threat model próprios.

### 3.5 Integrações e tarefas assíncronas

- Adaptadores isolam formatos e falhas de parceiros; não propagar modelo interno ao parceiro.
- Outbox grava evento no mesmo commit da operação de negócio; trabalhador tenta publicar, marca tentativa, retoma após falha e move evento esgotado para fila de revisão/DLQ com alerta.
- Inbox do destino deduplica por `event_id`/chave idempotente; eventos fora de ordem são detectados por versão/seqüência do agregado.
- Na primeira implantação, pode-se usar worker agendado e PostgreSQL; broker como RabbitMQ/Kafka só é introduzido com volume/latência/independência comprovados.
- Todas as integrações têm timeout, limite de repetição, circuit breaker quando adequado, credenciais secretas, modo suspenso e estado de reconciliação visível.

### 3.6 Configuração por perfil e instituição

O produto deve suportar perfis-base de referência e configuração institucional como dados versionados, não como forks do código. Escopos candidatos: perfil de referência → instituição → instalação → departamento/serviço. A regra de precedência e os tipos de parâmetros serão especificados na P1.

- Cada parâmetro indica tipo, escopo, valor, versão, vigência, responsável, aprovador e motivo.
- Módulos podem ser activados por instituição/instalação/serviço; desactivá-los não apaga dados nem tarefas pendentes.
- Protocolos clínicos, triagem, modelos de consulta, catálogos e preços são específicos da instituição/serviço, com aprovação e histórico; nenhum protocolo, preçário ou percurso é presumido como nacional.
- Configuração local não pode enfraquecer invariantes de autorização, auditoria, isolamento, integridade ou não bloqueio de urgência.
- Alterações passam por ambiente de teste, revisão, diff, promoção controlada, rollback e auditoria.
- Os perfis de cuidados primários, clínica ambulatória, hospital geral e referência/especializado são arquétipos de teste, não categorias legais confirmadas.

## 4. Contrato HTTP

- REST em `/api/v1`, com OpenAPI versionado. A interface e os clientes externos usam apenas contratos publicados.
- JSON com nomes/códigos estáveis; IDs opacos; datas ISO 8601 com fuso quando se trata de instante; dinheiro decimal/currency; enumerações documentadas e preparadas para evolução.
- Erros consistentes (por exemplo, `code`, `message`, `fieldErrors`, `correlationId`), sem stack trace, segredo nem detalhe clínico não autorizado.
- Paginação e ordenação limitada; filtros permitidos por lista branca; exportações de grande volume assíncronas e auditadas.
- `Idempotency-Key` para criação/repetição de acções financeiras, pedidos ou dispensação quando a repetição de rede possa duplicar efeitos.
- `ETag`/`If-Match` ou versão de objecto para escrita concorrente; conflito explícito (HTTP 409) em vez de sobrescrever alteração recente.
- `correlationId` de pedido para suporte e rastreio, sem codificar paciente/diagnóstico nesse identificador.
- Limitar taxa e enumerabilidade em autenticação, pesquisa, exportação e endpoints de alto risco; CORS restrito à origem de implantação. TLS termina no proxy confiável e a rede entre proxy/API/DB também é protegida conforme ameaça local.
- Exemplos de recursos (a validar): `GET/POST /api/v1/patients`, `POST /api/v1/appointments`, `POST /api/v1/encounters`, `POST /api/v1/encounters/{id}/triage`, `POST /api/v1/encounters/{id}/notes`, `POST /api/v1/orders`, `POST /api/v1/dispenses`, `POST /api/v1/invoices/{id}/payments`.

## 5. Organização do código e repositório (futura)

Criar uma estrutura de código apenas depois da passagem P1/P2. Possível raiz:

```text
backend/            # aplicação Spring Boot e testes
frontend/           # aplicação Angular e testes de UI
infra/              # configurações de desenvolvimento/deploy, sem segredos
contracts/          # OpenAPI, integrações e exemplos sem dados reais
docs/               # decisões, operação, arquitectura e formação
```

Separar desenvolvimento local de configuração de produção. Não guardar no Git certificados, passwords, tokens, backups, exportações ou amostras de pacientes. Usar ficheiros `.env.example` sem valores e um cofre/gestor de segredos na implantação.

## 6. Escolha de versões e dependências

Para a primeira fatia não-clínica foram fixados Java 21/Spring Boot 4.2.0, Angular 22.3.2/Node 22.22.3/TypeScript 6.0.3; as restrições publicadas são compatíveis. A compilação do frontend e os seus testes passam localmente; a build/verificação do esqueleto backend passou em CI na PR #18, embora o backend não tenha sido executado neste ambiente por falta de JDK/Maven. Antes de considerar P2 concluída ou escolher produção, repetir os checks na CI actual, rever licenças e ciclo de suporte, e seleccionar versões PostgreSQL/OIDC compatíveis com os ambientes das unidades. Manter lockfiles/versões exactas, SBOM, análise de vulnerabilidades e processo de actualização.

## 7. Crescimento e limites da proposta

- **Escala vertical inicial:** medir CPU, memória, IOPS, conexões e tamanho da base; optimizar queries/índices e pooling antes de ampliar topologia.
- **Leitura pesada:** separar projecções de relatório ou executar exportações fora do pedido síncrono; não replicar tabelas sem dono e sem regra de consistência.
- **Arquivos/imagens:** guardar blobs fora da base, com metadados, hash, antivírus, controlo de tamanho e acesso temporário autenticado; imagens DICOM exigem projecto PACS/armazenamento próprio.
- **Microserviço futuro:** extrair apenas módulo com fronteira, dados, SLO, operação, autorização e plano de consistência claros; nunca quebrar fluxo de cuidado apenas para adoptar uma moda técnica.
- **Produto multi-instituição:** usar perfis/configurações por instituição sem forks de código. A implantação inicial é isolada por instituição. Se for adoptado SaaS partilhado, rever ADR-010, fazer threat modelling e provar isolamento de dados, cópias, chaves e relatórios antes de o disponibilizar.
