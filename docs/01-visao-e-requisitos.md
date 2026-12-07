# Visão, âmbito e requisitos

**Estado:** proposta para descoberta; requisitos não aprovados.
**Contexto:** produto destinado a diferentes tipos de unidades sanitárias em Angola, desde operações pequenas com papel/Internet instável a hospitais com vários departamentos; nenhum hospital-piloto está seleccionado.

## 1. Visão do produto

Gerir, de forma segura e rastreável, o ciclo de atendimento desde a chegada até à alta/seguimento, com módulos que partilham um registo coerente do paciente. O produto deve ser simples numa unidade pequena e crescer para uma organização com várias instalações, especialidades e serviços, sem misturar dados nem obrigar todas as instituições a activar todos os módulos.

O sistema é apoio operacional e documental. Não substitui avaliação clínica, protocolo aprovado, supervisão profissional nem decisão do paciente. A plataforma não deve impor um fluxo financeiro que atrase uma urgência.

### 1.1 Produto configurável, sem instituição seleccionada

Não existe neste momento uma clínica ou hospital específico para implementação. O produto deve ser concebido para um conjunto de **perfis de referência configuráveis** (por exemplo, pequena unidade/cuidados primários, clínica ambulatória, hospital geral e hospital de referência/especializado), sem afirmar que estes rótulos constituem uma taxonomia oficial ou que descrevem toda a realidade do país. Propriedade pública/privada, serviços, capacidade, maturidade digital e conectividade são dimensões independentes. A configuração concreta de cada instituição será aprovada localmente; os perfis servem para orientar protótipos e testes sintéticos. A primeira proposta está na [matriz de capacidades por perfil](12-matriz-de-capacidades-por-perfil.md). Uma unidade real voluntária continua necessária mais tarde para validar instalação e operação antes do go-live.

## 2. Problemas que a descoberta deve confirmar

A proposta identifica estas hipóteses de problema; são perguntas de pesquisa, não resultados de entrevistas já realizadas:

- Duplicação de cadastros e demora a encontrar processo clínico.
- Filas sem estado visível e triagem sem informação partilhada com a consulta.
- Consultas, exames, resultados, prescrições e dispensação mantidos em registos separados.
- Falta de visibilidade sobre lotes, validade, stock mínimo, perdas e devoluções.
- Pagamentos parciais, dívidas, isenções e fecho de caixa difíceis de reconciliar.
- Internamento e ocupação de camas geridos sem informação actualizada.
- Sistemas ou formulários próprios de cada serviço, com retrabalho e acesso excessivo.
- Dependência de Internet pública, energia, dispositivos e capacidade de suporte que varia por local.
- Indicadores exigidos pela gestão ou por programas nacionais que precisam de ser recolhidos uma só vez e reportados de forma autorizada.

**Método de validação:** observação contextual, entrevistas por função, revisão de formulários anonimizados, mapeamento de excepções e medição de tempos/retrabalho. Registar frequência, gravidade, responsável e evidência de cada problema. Não presumir que a solução é digital para todos os passos.

## 3. Princípios de produto

1. **Paciente no centro, instituição como limite de confiança:** identidade interna coerente; dados não atravessam instituições por acidente.
2. **Atendimento clínico antes da cobrança em urgência:** sem bloqueio de triagem/assistência por saldo.
3. **Profissional decide:** triagem e protocolo são configurados/aplicados por pessoas habilitadas; alertas nunca substituem julgamento clínico.
4. **Uma única fonte operacional por domínio:** paciente, encontro, prescrição, stock, pagamento e cama têm um dono lógico.
5. **Registar uma vez, reutilizar com permissão:** dados recolhidos só são reutilizados para finalidade autorizada e com proveniência.
6. **Seguro por defeito:** mínimo privilégio, auditoria, confidencialidade e retenção controlada.
7. **Funciona localmente:** operação dentro da LAN não depende de serviços públicos na Internet.
8. **Configurável sem forks:** perfis de referência e módulos activáveis por instituição/instalação/serviço; fluxos e políticas locais são versionados, aprovados e auditados, sem criar cópias de código por hospital.
9. **Sem perda silenciosa:** falhas, conflitos, correções e reprocessamento são explícitos e rastreáveis.
10. **Linguagem adequada ao contexto:** Português de Angola como idioma inicial; termos, formatos, moeda, impressão e conectividade validados com utilizadores.

## 4. Utilizadores e responsabilidades

As permissões são atribuídas a pessoas autenticadas e limitadas a instituição, unidade, departamento e finalidade. Uma pessoa pode acumular funções numa unidade pequena, mas atribuições e combinações sensíveis são explicitamente aprovadas e auditadas.

| Perfil operacional | Necessidade principal | Limites recomendados |
|---|---|---|
| Superadministrador da plataforma | Configuração técnica de uma implantação | Não ganha automaticamente acesso clínico; acesso de suporte deve ser temporário e auditado. |
| Administrador da instituição | Unidades, serviços, utilizadores, catálogos e parâmetros | Sem edição retroactiva silenciosa de registos clínicos/financeiros. |
| Direcção clínica | Supervisão de serviço, protocolos e indicadores clínicos autorizados | Acesso ao detalhe clínico apenas por responsabilidade/finalidade definida. |
| Direcção administrativa | Capacidade, operação e indicadores financeiros/administrativos | Não acede a notas clínicas por defeito. |
| Recepção | Cadastro mínimo, pesquisa, agenda, chegada e encaminhamento | Não lê notas clínicas ou resultados restritos. |
| Enfermeiro / triagem | Sinais vitais, prioridade, cuidados e administração autorizada | Sem alterar notas médicas assinadas. |
| Médico | Encontros, história autorizada, diagnóstico, pedidos, prescrição e evolução | Acesso conforme unidade, relação de cuidado e finalidade. |
| Técnico de laboratório / imagiologia | Pedidos, amostras, execução e resultados | Validar/libertar resultados apenas se a qualificação e o processo o permitirem. |
| Farmacêutico | Prescrições, dispensação e revisão farmacêutica definida localmente | Não altera a prescrição assinada; devoluções/ajustes deixam rasto. |
| Caixa | Serviços facturáveis, pagamentos, recibos e fecho | Sem consulta de história clínica, salvo informação mínima de serviço necessária. |
| Gestor de stock | Produtos, lotes, movimentos e inventário | Separar, quando viável, pedido, aprovação e execução de ajustes. |
| Recursos humanos | Funcionários, escalas e presenças | Dados de RH separados do prontuário clínico. |
| Auditor | Consulta de trilhos e relatórios autorizados | Só leitura, escopo temporal/finalidade definidos; cada consulta é auditada. |
| Paciente/representante (futuro) | Acesso a dados e serviços autorizados | Identidade e representação legal verificadas; escopo não equivale a acesso interno. |

## 5. Âmbito funcional por capacidade

### Essencial para o ciclo ambulatório

- Cadastro e pesquisa de pacientes; identificadores opcionais; alerta de possível duplicado; familiares/representantes; alergias e condições relevantes.
- Organização de instituição, unidades, departamentos, especialidades, profissionais, salas e horários.
- Agenda, disponibilidade, marcação presencial/online futura, cancelamento, confirmação, lista de espera e controlo de conflitos.
- Chegada, fila, motivo da visita e estado do atendimento.
- Triagem com sinais vitais, protocolo institucional configurável, prioridade, profissional, hora e reavaliação.
- Encontro clínico com queixa, história, exame, diagnóstico, plano, nota, evolução, encaminhamento e adenda.
- Prescrição e pedidos de exames com estados e rastreabilidade.
- Consentimentos/fundamentos de tratamento definidos após revisão jurídica.

### Módulos clínico-operacionais a acrescentar

- Laboratório: requisição, colheita, amostra, execução, validação, resultado, valores de referência locais, resultados críticos e comunicação.
- Imagiologia: requisição, agenda de equipamento, execução, relatório, anexos e disponibilidade ao profissional; armazenamento de imagens médicas em solução dimensionada à parte.
- Farmácia: catálogo, prescrição, lotes/validade, FEFO, dispensa parcial, devolução, reconciliação, alertas e inventário.
- Caixa/facturação: catálogo de preços, orçamento, documento fiscal/recibo conforme requisitos locais, pagamentos parciais, meios de pagamento, seguros/contratos, isenções, dívidas, estornos e fecho diário.
- Internamento: admissão, enfermaria/quarto/cama, transferência, evolução e cuidados de enfermagem, administração de medicamentos e alta.
- Serviços especializados conforme validação: urgência, maternidade, vacinação, banco de sangue, bloco operatório, morgue, ambulâncias, compras, equipamentos e atendimento/reclamações.
- Gestão e indicadores: relatórios operacionais, clínicos e financeiros sujeitos a permissão, finalidade e minimização.

## 6. Requisitos funcionais verificáveis (primeira versão)

Os IDs são estáveis para discussão; critérios detalhados e prioridades serão refinados após observação.

### Identidade, instituição e acessos

- **FR-ORG-01:** configurar instituição, unidades, departamentos, especialidades, salas, camas, serviços, horários e fuso horário.
- **FR-IAM-01:** autenticar utilizadores individualmente; partilha de contas não é permitida.
- **FR-IAM-02:** atribuir permissões por função e âmbito institucional/departamental, com revogação e histórico.
- **FR-IAM-03:** aplicar autorização no servidor em cada pedido, não apenas esconder menus no Angular.
- **FR-IAM-04:** suportar acesso de emergência com motivo, escopo e duração limitados, sinalização e revisão posterior.

### Paciente e recepção

- **FR-PAT-01:** criar paciente com número interno único por instituição, sem exigir documento civil.
- **FR-PAT-02:** pesquisar por número, nome, telefone ou documento, respeitando permissão e minimização.
- **FR-PAT-03:** mostrar candidatos a duplicado e exigir decisão humana; preservar identificadores/visitas após fusão autorizada.
- **FR-PAT-04:** registar contactos, representante legal, relações familiares, alergias e condições com autoria e datas.
- **FR-PAT-05:** gerar cartão/QR que contenha apenas referência opaca não interpretável fora do sistema.

### Agenda e atendimento

- **FR-APPT-01:** reservar por profissional, serviço, sala e duração, impedindo conflitos concorrentes.
- **FR-APPT-02:** manter estados, confirmação, cancelamento com motivo, faltas e lista de espera.
- **FR-ENC-01:** criar encontro e fila com origem (agendado, espontâneo, encaminhado, urgência) e estado visível aos perfis autorizados.
- **FR-TRI-01:** registar sinais vitais, sintomas, avaliador, hora, protocolo/versão, prioridade e reavaliações.
- **FR-TRI-02:** permitir escalonamento da prioridade; nunca inferir diagnóstico ou substituir o profissional.
- **FR-CLI-01:** gravar nota clínica como rascunho e finalizá-la por profissional autorizado; preservar versão e adendas.
- **FR-CLI-02:** permitir diagnóstico, plano, encaminhamento, prescrição e pedido de exame ligados ao encontro.
- **FR-CLI-03:** restringir a história conforme finalidade/relacionamento e registar acessos relevantes.

### Diagnóstico, medicamentos e finanças

- **FR-LAB-01:** seguir o pedido de exame desde requisição até resultado validado, ligando amostra/etiqueta ao paciente e ao pedido.
- **FR-LAB-02:** distinguir resultado em rascunho, validado e disponibilizado; controlar resultados críticos e notificações pendentes.
- **FR-PH-01:** impedir dispensa de lote expirado; registar produto, lote, quantidade, profissional, prescrição e encontro.
- **FR-PH-02:** movimentar stock de forma transaccional, incluindo entradas, transferências, perdas, devoluções e ajustes justificados.
- **FR-BIL-01:** calcular valores a partir de catálogo versionado; permitir pagamento parcial e mais de um meio conforme política.
- **FR-BIL-02:** numerar documentos conforme parametrização fiscal validada localmente; estornar com motivo e documento compensatório.
- **FR-BIL-03:** manter estado financeiro separado do fluxo clínico; urgência não pode aguardar autorização de caixa.
- **FR-CASH-01:** abrir/fechar caixa por operador/turno, contar meios e reconciliar diferenças com aprovação.

### Internamento, auditoria e relatórios

- **FR-IP-01:** reservar cama sem dupla atribuição; registar admissão, ocupação, transferência, alta e limpeza/libertação.
- **FR-IP-02:** guardar evolução e cuidados por autoria, hora e estado; registar administração/não administração de medicamentos conforme processo aprovado.
- **FR-AUD-01:** registar acessos, alterações, exportações, operações financeiras, dispensações e acções administrativas críticas.
- **FR-REP-01:** apresentar indicadores com período, filtros e população bem definidos; exportação apenas a utilizadores autorizados.
- **FR-INT-01:** disponibilizar API versionada e adaptadores futuros sem acoplar terceiros ao modelo físico interno.

## 7. Requisitos não funcionais (alvos a confirmar)

| ID | Requisito | Proposta inicial / verificação |
|---|---|---|
| NFR-AV-01 | Continuidade local | Atendimento dentro da LAN não depende de Internet pública; testar desligando a WAN. |
| NFR-PERF-01 | Resposta de ecrã | Alvo inicial: operações comuns p95 abaixo de 2 s na infraestrutura medida; relatórios pesados são assíncronos. Ajustar com dados reais. |
| NFR-SEC-01 | Confidencialidade | TLS, sessão segura, privilégio mínimo, separação de instituição e sem dados de saúde em logs técnicos. Testes negativos por perfil. |
| NFR-AUD-01 | Rastreabilidade | Autor, instante, acção, objecto, motivo quando aplicável e resultado em acções sensíveis; impedir edição normal do trilho. |
| NFR-DATA-01 | Integridade | Transacções para pagamento, stock, agenda e camas; idempotência e controlo de concorrência. |
| NFR-UX-01 | Usabilidade local | Fluxos testados com perfis e dispositivos reais; formulários acessíveis e operáveis com teclado; reduzir campos obrigatórios ao mínimo legal/operacional. |
| NFR-LOC-01 | Localização | Português de Angola, AOA/Kz, `Africa/Luanda`, formatos testados; armazenamento de instantes em UTC e apresentação no fuso da instituição. |
| NFR-RES-01 | Recuperação | Alvos provisórios a validar: RPO até 15 min e RTO até 4 h; teste real de restauro antes do piloto. |
| NFR-SCALE-01 | Crescimento | Suportar mais departamentos/utilizadores através de dimensionamento e optimização antes de dividir serviços. Medir consultas e volume. |
| NFR-OBS-01 | Operação | Saúde, erros e métricas sem PHI; alertas de falha de cópia, disco, filas de integração e latência. |
| NFR-INT-01 | Evolução | API/formatos documentados e versionados; migrações reversíveis quando possível e plano de compatibilidade. |

## 8. Fora do núcleo comum inicial, salvo aprovação expressa

- Diagnóstico automático, recomendação terapêutica ou classificação autónoma de risco.
- Portal/app do paciente com acesso externo, telemedicina ou pagamentos online.
- Sincronização bidireccional automática entre servidores isolados.
- Integrações com identidade nacional, seguros, bancos, pagamentos, DHIS2 ou sistemas hospitalares sem contrato e aprovação.
- Imagens DICOM/PACS de grande volume, prescrição electrónica legalmente certificada ou assinatura digital qualificada sem validação dos requisitos.
- Folha salarial/contabilidade geral completa; o módulo inicial de facturação não substitui um sistema contabilístico certificado.
- Migração em massa de registos históricos sem avaliação de qualidade, fundamento legal e plano de reconciliação.

## 9. Indicadores para medir benefício

Definir linha de base antes do piloto e comparar por serviço/período, sem expor dados pessoais desnecessários:

- tempo entre chegada, triagem e primeira avaliação clínica;
- percentagem de processos duplicados detectados e confirmados;
- percentagem de pedidos com resultado disponível e ligado ao encontro;
- tempo de resposta de laboratório, com definições por tipo de exame;
- divergência de stock, perdas por validade e dias de ruptura;
- pagamentos por reconciliar, duração de fecho de caixa e estornos;
- ocupação de camas e tempo de preparação após alta;
- indisponibilidade, erros de sincronização futura e tempo de recuperação;
- satisfação de profissionais/pacientes recolhida segundo política aprovada.

Todo indicador necessita de definição, fonte, responsável, periodicidade, exclusões e controlo de acesso. Não usar métricas de produtividade isoladas para substituir avaliação clínica.
