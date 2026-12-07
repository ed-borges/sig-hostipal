# Domínios, fluxos e dados

Este documento define limites conceptuais iniciais, não o esquema físico definitivo. Os nomes e relações devem ser confrontados com formulários, rotinas e terminologia de diferentes perfis institucionais; não há uma unidade-piloto seleccionada e os arquétipos não são evidência de prática nacional.

## 1. Domínios funcionais e responsabilidade dos dados

| Domínio | Responsabilidade / fonte de verdade | Dados-chave |
|---|---|---|
| Organização | Estrutura e recursos da instituição | Instituição, local, departamento, serviço, especialidade, consultório, cama, profissional, catálogo/configuração. |
| Identidade e acesso | Utilizadores internos e permissões SIG | Identidade externa OIDC, associação a pessoa, função, âmbito, conta activa, delegação e validade. |
| Registo de paciente | Identidade assistencial local | Processo, nome, data de nascimento, sexo conforme política, contactos, identificadores, relações, representante, alergias/condições relevantes. |
| Agenda | Reserva de capacidade | Disponibilidade, agenda, sala/profissional, duração, marcação, lista de espera, cancelamento. |
| Atendimento/consulta | Visita assistencial e sequência de estado | Encontro, fila, origem, equipa responsável, estado, localização e timestamps. |
| Triagem | Avaliação inicial/reavaliação | Sinais vitais, motivo, avaliação, protocolo e versão, prioridade, autoria, hora e reavaliações. |
| Processo clínico | Conteúdo clínico assinado | Notas, queixa, história, exame, diagnóstico, plano, evolução, encaminhamento, adendas e prescrições. |
| Diagnóstico | Execução de pedidos complementares | Pedido, item, amostra, colheita, execução, resultado, interpretação, validação, liberação e comunicação. |
| Farmácia/stock | Catálogo e movimentação física de artigos | Medicamento/produto, unidade, lote, validade, localização, saldo derivado de movimentos, dispensação, devolução e fornecedor. |
| Caixa/facturação | Valores cobrados/recebidos e reconciliação | Tabela de preços, orçamento, factura/documento, linha, desconto/isencão autorizada, pagamento, estorno, dívida, caixa e fecho. |
| Internamento | Permanência, localização e tarefas | Admissão, unidade, cama, atribuição, transferência, cuidados, administração de medicamento e alta. |
| Auditoria | Evidência de acesso/operação | Evento, actor, acção, alvo, instante, origem, motivo, resultado e correlation ID. |
| Integrações/relatórios | Troca de dados e medidas | Outbox/inbox, mapeamentos, tentativas, erros, versão do contrato e projecções aprovadas. |

## 2. Identificadores, proveniência e tempo

### 2.1 Identidade do paciente

- Gerar um UUID técnico imutável, não apresentado como único identificador humano.
- Gerar número de processo legível dentro do escopo da instituição, de acordo com convenção local; evitar codificar data de nascimento, diagnóstico ou departamento no número.
- Registar BI, passaporte ou outro documento como identificador com tipo, emissor, país, validade e estado quando disponível. Não usar como chave primária nem bloquear atendimento se ausente.
- Preservar nomes anteriores/alias e os identificadores que fundamentaram cada correspondência; acesso aos documentos é restrito.
- QR/código de barras no cartão contém token aleatório sem informação pessoal legível; token pode ser revogado/substituído.
- Paciente com nomes semelhantes não é automaticamente fundido. Sugestão de duplicado é uma fila de revisão, com evidências e decisão por pessoa autorizada. Fusão conserva IDs antigos como aliases redireccionados, mantém histórico, actor, data e motivo, e permite procedimento de reversão controlada.

### 2.2 Campos transversais

Conforme tipo de registo e finalidade, modelar: `id`, `institution_id`, `facility_id`, `department_id`, estado, `created_at`, `created_by`, `updated_at`, versão, origem (utilizador, integração, migração), instante efectivo (quando aconteceu) e instante de registo (quando foi documentado). Nem todo campo se aplica a toda tabela; não duplicar PHI sem necessidade.

- Instantes técnicos em UTC; mostrar hora local `Africa/Luanda` e manter explicitamente data/hora clínica local quando o significado assim exigir.
- Dados recebidos de terceiros mantêm origem, ID externo, versão e momento de importação.
- Valores monetários guardam montante decimal e moeda (AOA), além do documento/linha de origem; não derivar histórico aplicando a tabela de preços actual.
- Usar catálogos versionados para serviços, diagnósticos, protocolos de triagem, produtos, preços e unidade de medida. A alteração de catálogo não reescreve registos antigos.

## 3. Entidades nucleares sugeridas

| Entidade | Principais atributos/conceitos | Regra de integridade importante |
|---|---|---|
| `Institution`, `Facility`, `Department` | Hierarquia e fuso, contactos e estado | Cada objecto operacional pertence a escopo institucional; transferência de propriedade é explícita. |
| `ConfigurationProfile`, `ConfigurationVersion`, `ServiceModuleAssignment` | Perfil de referência, configuração aprovada por escopo, versão, vigência, módulo habilitado e responsável | Valores são dados tipados/versionados, não forks de código; não podem enfraquecer segurança, auditoria ou integridade; mudança de política não altera retroactivamente episódios. |
| `UserAccountLink`, `StaffProfile`, `RoleAssignment` | Sujeito OIDC, trabalhador, função e âmbito com validade | Uma conta desactivada perde acesso; atribuições históricas preservadas. |
| `Patient` | ID interno, número legível, estado, proveniência | Unicidade por instituição; não usar documento civil como único requisito. |
| `PatientIdentifier` | Tipo, valor protegido, emissor/validade/estado | Índice de procura protegido; tipos e valores podem ter duplicados a investigar. |
| `PatientContact`, `Relationship`, `Guardian` | Telefone, endereço, contacto de emergência, parentesco/representação | Distinguir contacto de emergência de representante legal; acesso conforme necessidade. |
| `AllergyIntolerance`, `RelevantCondition` | Substância/condição, estado, gravidade, fonte, confirmado/desconhecido | Alergia não confirmada não pode aparecer como confirmada; alteração tem autoria. |
| `Appointment`, `AvailabilitySlot` | Paciente, profissional/serviço/sala, duração, estado | Restrição transaccional impede sobreposição conforme recursos configurados. |
| `Encounter`, `QueueEntry` | Paciente, tipo, serviço, responsável, estado e origem | Um encontro pertence a um paciente e ao escopo da instituição; estados clínico e financeiro separados. |
| `TriageAssessment`, `VitalObservation` | Motivo, valores/unidades, protocolo, categoria, autor | Valor inclui unidade, instante, método/contexto quando necessário; reavaliações são novos registos. |
| `ClinicalNote`, `Diagnosis`, `ClinicalOrder` | Nota e versão, diagnóstico, plano, autor/revisor, estado | Nota final não é sobrescrita; pedido rastreia quem pediu, para que encontro e o seu estado. |
| `Prescription`, `PrescriptionItem` | Produto/princípio activo conforme catálogo, dose, via, frequência, duração e quantidade | Prescrição assinada fica imutável; mudança é nova versão/ordem e não pode ser atribuída ao prescritor errado. |
| `LabOrder`, `Specimen`, `Result` | Teste, amostra/etiqueta, estados, valor/unidade e validação | ID de etiqueta único no escopo definido; resultado tem autor, método/intervalo e estado. |
| `MedicationProduct`, `InventoryLot`, `StockMovement` | Produto, lote, validade, local, unidade, quantidade e movimento | Saldo é reconciliável com movimentos; lote expirado não é dispensável; movimentos não são apagados. |
| `Dispense`, `DispenseItem` | Prescrição, quantidade/lote, operador e paciente | Uma dispensa parcial/total consome stock atomicamente e deixa vínculo ao encontro. |
| `Invoice`, `InvoiceLine`, `Payment`, `CashSession` | Documento, catálogo/preço versionado, desconto, recebimento e caixa | Estorno compensa; soma e moeda reconciliáveis; segregação e fecho deixam trilho. |
| `Admission`, `BedAssignment`, `CareRecord`, `Discharge` | Admissão, cama, transferências, cuidados e alta | Não permitir duas atribuições activas incompatíveis; transferência mantém sequência temporal. |
| `ConsentOrProcessingRecord` | Finalidade, base indicada, versão do aviso, actor/representante, instante | Base e registo dependem de parecer jurídico; não pressupor que todo tratamento usa consentimento. |
| `AuditEvent`, `OutboxEvent`, `IntegrationInbox` | Evento, actor/escopo, hash/versão, tentativas e estado | Acesso restrito; deduplicação e sequência; payload minimizado e prazo definido. |

São entidades lógicas, não uma exigência de criar uma tabela por linha. A normalização, cardinalidade e estratégia de histórico serão especificadas a partir das tarefas e relatórios observados.

## 4. Fluxo ambulatório ponta a ponta

### 4.1 Recepção e identificação

1. Pesquisar primeiro por número interno, documento/telefone ou nome com filtros autorizados.
2. Mostrar candidatos em quantidade limitada, com sinais de correspondência necessários; não divulgar notas clínicas nesta pesquisa.
3. Confirmar identidade por campos e processo institucional; em caso de dúvida, encaminhar à pessoa responsável por identidade.
4. Criar paciente com mínimos dados obrigatórios e fundamento/aviso aplicável; atribuir processo; associar acompanhante/representante com tipo de relação.
5. Marcar ou abrir chegada; o paciente recebe fila/etiqueta sem diagnóstico nem PHI excessiva.

### 4.2 Agendamento e fila

- Reserva verifica simultaneamente disponibilidade de profissional, serviço, sala/equipamento e duração configurada. O servidor é árbitro final para duas reservas concorrentes.
- Estados de marcação sugeridos: `requested`, `confirmed`, `arrived`, `in_service`, `completed`, `cancelled`, `no_show`, `rescheduled`. Motivo e actor são guardados nas transições relevantes.
- A fila é operacional e própria da unidade; ecrãs partilhados mostram apenas informação mínima para chamar o paciente.
- Chegada tardia, encaixe, falta e reagendamento obedecem a política local configurável; não apagar a reserva original.

### 4.3 Triagem e urgência

1. Profissional habilitado confirma paciente e motivo, regista sinais vitais com unidade/instante e avaliação.
2. Sistema apresenta protocolo e versão aprovados pela instituição; profissional escolhe prioridade e regista observações.
3. Se houver alteração clínica, cria-se reavaliação com autoria/hora e nova prioridade, sem substituir a anterior.
4. Estado urgente pode encaminhar directamente para assistência médica e gerar tarefas administrativas em paralelo ou posteriores.
5. O sistema nunca exige pagamento, validação do seguro ou consulta de dívidas para permitir triagem/assistência. A base legal específica indicada pelo proponente (Lei de Bases n.º 2/26, art. 3.º) está pendente de verificação oficial e parecer jurídico; ver [respostas propostas P0](10-respostas-propostas-p0.md).
6. Protocolo, categorias, cores, tempos e escalonamentos não são fixados por software até validação clínica local.

### 4.4 Consulta e processo clínico

- Abrir encontro autorizado e mostrar história relevante segundo papel/finalidade; acesso a nota anterior gera evento de auditoria.
- Registar queixa, história, exame, alergias, diagnóstico, plano, educação, encaminhamento, prescrições e pedidos.
- Nota pode ser guardada em rascunho. Assinatura/finalização registra autor, momento, versão e confirmação. Depois, correção é adenda ligada, com motivo e autoria. Registos de migração são marcados como importados, não como notas escritas pelo profissional actual.
- Evitar texto livre sempre que catálogo apropriado possa estruturar dados, sem impedir documentação clínica necessária. Modelos por especialidade são configuráveis e versionados.

### 4.5 Pedidos, laboratório e imagiologia

Estados possíveis (personalizar por serviço): `draft → ordered → accepted → collected/scheduled → in_progress → result_draft → verified → released → communicated/closed`; cancelamento/recolha repetida têm motivo e ligação ao original.

- Ordem identifica encontro, paciente, profissional requisitante, item, prioridade, instante e indicação necessária.
- Amostra recebe código único e confirmação de identidade antes de colheita; reimpressão de etiqueta não altera a identidade da amostra.
- Resultado é separado em rascunho, validado e libertado; intervalos/unidades são adequados ao método/laboratório e guardam a versão.
- Resultado crítico tem alerta a profissional e estado de confirmação/encaminhamento conforme protocolo aprovado. Não marcar tarefa como concluída apenas porque um e-mail foi enviado.
- Imagens de alta dimensão ficam fora da base relacional, com referência e permissões; não guardar URL público permanente.

### 4.6 Prescrição, farmácia e inventário

- Prescrição assinada referencia encontro/paciente, autor habilitado, data e itens: medicamento/catálogo, dose, via, frequência, duração, quantidade e instruções necessários à instituição.
- Farmacêutico confirma paciente, prescrição e disponibilidade, escolhe lote válido conforme regra de expedição (por exemplo, FEFO se aprovada), regista dispensação total/parcial e instruções.
- A redução de stock é atómica com registo da dispensação; falha reverte toda a transacção.
- Entrada, transferência, ajuste, devolução, perda e dispensação são movimentos; ajuste de inventário exige motivo e, quando possível, aprovação separada.
- Devoluções não reescrevem uma dispensa já entregue; produzem movimento inverso e documentação.
- Stock negativo não é permitido por defeito. Qualquer excepção necessita regra explícita, permissão e alerta.

### 4.7 Facturação, pagamentos e caixa

- Serviços/consumos geram linhas facturáveis segundo catálogo versionado; estado financeiro vive separado do estado clínico.
- Cobrança pode ser antes/depois segundo serviço, mas urgência não espera por ela.
- Pagamento pode ser total ou parcial e incluir meio configurado (numerário, transferência, Multicaixa/outro, seguro/acordo); guardar referência/valor/moeda e resultado de reconciliação sem armazenar dados de cartão.
- Cancelamento, desconto, isenção, devolução e estorno têm perfil autorizador, motivo e referência ao original. Usar documentos/movimentos compensatórios em vez de apagar.
- Fecho de caixa agrega valores por operador/turno/meio, valores esperados e contados, diferença, revisão/aprovação e estado.
- Requisitos de factura, numeração, impostos, assinatura, arquivo e integração fiscal dependem de validação local, inclusive com especialistas em fiscalidade.

### 4.8 Internamento

Estados sugeridos: cama `available → reserved → occupied → cleaning → available`, podendo haver `blocked/maintenance`; admissão `planned → admitted → transferred/discharged/deceased` segundo regra institucional.

- Admissão liga paciente a unidade/serviço, motivo/ordem, responsável e cama.
- Transferência confirma cama de destino e equipa responsável antes de libertar a origem; mantém hora e autor.
- Cuidados, evolução e administração de medicamentos são registos datados e assinados pelo perfil responsável; não misturar administração prevista com administrada, recusada ou omitida.
- Alta guarda resumo, plano, destino, instruções, autor e tarefas/documentos associados. Fluxo de óbito/morgue requer revisão e política próprias.

## 5. Estados e transições: regras gerais

- Cada agregado define estado permitido, evento/transição, papel autorizado, pré-condições, efeitos e auditoria.
- Alterações de estado são feitas por comando (por exemplo, `verifyResult`, não `update status` genérico) para executar regras e publicar eventos.
- Repetição de comando é idempotente quando adequado; transição duplicada não duplica pagamento ou dispensa.
- Estados inválidos são rejeitados de forma explícita; nunca ajustar silenciosamente ao estado “mais próximo”.
- Persistir estado e evento/outbox na mesma transacção quando o evento precisa ser divulgado.
- Uso de UTC não elimina a necessidade de hora local e de ordenação; manter `occurred_at` e `recorded_at` quando o atraso de registo importa.

## 6. Eventos de domínio candidatos

`PatientRegistered`, `PossibleDuplicateFound`, `AppointmentBooked`, `PatientArrived`, `TriageRecorded`, `TriageEscalated`, `EncounterOpened`, `ClinicalNoteSigned`, `OrderPlaced`, `SpecimenCollected`, `ResultVerified`, `CriticalResultAcknowledged`, `PrescriptionIssued`, `MedicationDispensed`, `StockAdjusted`, `InvoiceIssued`, `PaymentReceived`, `PaymentReversed`, `AdmissionCreated`, `BedTransferred`, `PatientDischarged`.

Eventos internos são factos, não comandos. Eventos para terceiros transportam payload mínimo, versão de esquema, ID de origem e política de retry. Não incluir texto integral de notas clínicas em eventos gerais nem em broker.

## 7. Invariantes de segurança clínica e de negócio

1. Um identificador interno de paciente nunca é reutilizado.
2. Pedido, nota, resultado, prescrição e pagamento permanecem ligados ao paciente/encontro que os originou.
3. Registos clínicos assinados não são apagados/substituídos pelo fluxo comum; adenda preserva o original.
4. Triagem guarda profissional, instante e protocolo/versão; categoria é escolha profissional conforme regra aprovada.
5. Resultado não validado não é apresentado como final.
6. Lote expirado não pode ser dispensado; saldo e movimento reconciliam.
7. Cobrança não controla transição clínica de urgência.
8. Nenhuma instituição obtém acesso a dados de outra por ID previsível, pesquisa ou exportação.
9. Acesso de emergência tem motivo e trilho; é revisto conforme política.
10. Integração indisponível não elimina transacção local nem a marca como enviada.

## 8. Retenção e eliminação (decisão jurídica pendente)

Definir por categoria de dados, não por um único prazo global: cadastro, prontuário, resultados, contabilidade/fiscalidade, consentimentos, segurança/auditoria, anexos, exportações e backups. Cada política deve documentar fonte normativa, responsável, prazo, suspensão legal, acesso, arquivo, anonimização/eliminação e propagação a cópias. Não implementar `hard delete` clínico genérico; proteger a integridade e cumprir a política legalmente aprovada.
