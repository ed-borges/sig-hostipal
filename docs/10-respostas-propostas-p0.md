# Respostas propostas à matriz P0

**Versão:** 0.1 — síntese das respostas do proponente
**Data de registo:** 2026-12-07
**Estado:** propostas incorporadas; validação de campo, institucional e/ou jurídica pendente.

## Como interpretar este documento

Este registo organiza as respostas enviadas pelo proponente para os 40 itens da [matriz de descoberta](09-matriz-de-descoberta-e-validacao.md). É um **conjunto de hipóteses e decisões candidatas**, não resultado de entrevistas, observação numa unidade, parecer jurídico ou aprovação institucional. Não foram fornecidos artefactos de campo ou identificadores de evidência `EV-*`.

As referências à Lei n.º 2/26, de 30-10-2026, à Lei n.º 22/11, ao Decreto Presidencial n.º 71/25, à OMS/IITT, ao DHIS2 e a informação técnica datada de 2026 foram indicadas pelo proponente. Nesta actualização não foi possível confirmar texto oficial, publicação, vigência, alcance, interpretação ou aplicação a cada instituição. A equipa deve obter as fontes oficiais e parecer local antes de converter qualquer alegação legal/regulatória em regra de produção.

**Estados usados:**
- **PROPOSTA:** resposta do proponente; decisão institucional e/ou validação no terreno continuam pendentes.
- **PARCIAL:** foi indicada uma referência/documentação, mas a fonte, alcance ou aplicação precisam de verificação independente.
- **CONFIRMADA NO TERRENO:** só pode ser usada após evidência verificável e aprovação do responsável competente; nenhuma resposta está neste estado.

## 1. Governação, organização e acesso

### GOV-01 — Produto configurável sem hospital seleccionado — **PROPOSTA**
Não há um centro ou hospital específico para implementar. Em vez de optimizar o produto para um único estabelecimento, definir perfis de referência configuráveis para unidades pequenas/cuidados primários, clínicas ambulatórias, hospitais gerais e unidades de referência/especializadas. A propriedade pública/privada, serviços, volume, turnos, recursos, maturidade digital e conectividade são dimensões independentes; os arquétipos não são taxonomia oficial nem fluxos nacionais confirmados. Módulos activam-se por instituição/instalação/serviço. **Validar:** variação dos perfis com representantes de diferentes serviços/unidades; a escolha de uma instituição voluntária fica para o piloto real P5 e continua obrigatória antes de produção.

### GOV-02 — Hierarquia de regras e excepções — **PARCIAL**
Separar obrigação legal/regulatória, política institucional e protocolo clínico; nenhuma política local pode contrariar a lei e a configuração técnica não pode substituir decisão clínica. Políticas e protocolos devem ter versão, aprovação, vigência, revisão e histórico por episódio; excepções precisam de motivo, actor, aprovador e auditoria. Foi indicada a Lei de Bases n.º 2/26 e o artigo 3.º quanto a não recusar emergência por nacionalidade, situação documental, condição económica ou falta de pagamento prévio. **Validar:** texto oficial, entrada em vigor, regulamentação complementar e aplicação; assessoria jurídica prepara matriz de diplomas, direcções aprovam políticas.

### ORG-01 — Modelo organizacional — **PROPOSTA**
Modelar grupo/operador (quando exista), instituição, instalação, departamento/serviço, especialidade, recurso físico (consultório, cama, equipamento, posto de colheita) e centro de custo como conceitos relacionados, mas não como uma única árvore rígida. Profissionais podem trabalhar em várias instalações/especialidades; serviços podem ter vários recursos e centros de custo. Relações devem permitir vigência e estado activo/inactivo. **Validar:** comparar organogramas e regras de imputação de instituições representativas quando houver acesso; não assumir um organograma único.

### IAM-01 — Ciclo de vida de contas — **PROPOSTA**
Formalizar pedido, aprovação, criação individual, atribuição de função/escopo, revisão, transferência, suspensão e revogação, preservando histórico. Proposta de RBAC com contexto de instituição/instalação/serviço/relação assistencial; MFA para perfis privilegiados/de risco; revisão trimestral; LDAP/AD/SSO opcional, sem dependência obrigatória. **Validar:** quem solicita/aprova/executa/revê, política de MFA, SSO e prazo de revogação.

### IAM-02 — Acumulação de funções e segregação — **PROPOSTA**
Permitir acumulação necessária em equipas pequenas, mas definir incompatibilidades para criar/aprovar estornos, pagamentos, fornecedores, ajustes de stock ou validações independentes. Onde não houver segregação física, aplicar controlo compensatório (segunda aprovação, limites, relatório de excepções e revisão independente). A matriz, os limites e os controlos devem ser configuráveis por instituição. **Validar:** direcções, finanças, farmácia e auditoria aprovam combinações e compensações.

## 2. Identidade do paciente, recepção e agenda

### PAT-01 — Identificadores — **PARCIAL**
O ID interno deve ser único, permanente e não reutilizável; BI/passaporte são identificadores adicionais, não requisito universal. Suportar paciente com documento, sem documento, recém-nascido, estrangeiro ou identidade temporariamente desconhecida; permitir registo provisório e associação posterior controlada, com grau de confiança. A resposta associa a não exigência de documento à referência indicada da Lei n.º 2/26. **Validar:** texto legal oficial e formulários/procedimentos reais de recepção e arquivo.

### PAT-02 — Duplicados — **PROPOSTA**
Comparar identificadores fortes e atributos secundários para gerar candidatos, não fusões automáticas. Fusão/desfusão deve ser autorizada, motivada e auditada; preservar IDs originais como aliases, proveniência e vínculos com episódios/documentos, com mecanismo controlado de reversão. **Validar:** perfil autorizado, evidências aceites e procedimento local de revisão.

### PAT-03 — Representantes e identidade especial — **PROPOSTA**
Distinguir paciente, representante legal/encarregado, acompanhante e contacto de emergência. Modelar relações tipadas com validade e evidência; contacto de emergência não ganha automaticamente acesso clínico. Suportar recém-nascido associado a episódio/mãe, menor com representação adequada e pessoa inconsciente com identidade provisória e origem da informação. Falta de representante não bloqueia urgência. **Validar:** pediatria, maternidade, clínica e assessoria jurídica definem consentimento, representação e confidencialidade de menores.

### REC-01 — Dados mínimos — **PROPOSTA**
Separar cadastro mínimo de atendimento, cadastro administrativo completo e informação clínica. Recolher apenas dados necessários à identidade, contacto e serviço; aceitar “não informado”, “não aplicável” e “desconhecido” quando apropriado; completar depois campos fiscais/seguro/endereço se necessários. **Validar:** formulários actuais, campos legalmente necessários, tempo, retrabalho e abandono.

### REC-02 — Origem e fila — **PROPOSTA**
Suportar consulta marcada, chegada espontânea, urgência, encaminhamento interno/externo e retorno. Episódio de atendimento é distinto de marcação; fila ordena por serviço e prioridade clínica, com triagem capaz de reordenar. Registar faltas, atrasos, encaixes, cancelamentos e reagendamentos como estados diferentes, com timestamps e motivo. **Validar:** política local e observação de consulta externa/urgência em turnos distintos.

### AGE-01 — Agenda — **PROPOSTA**
Agendar recursos necessários (profissional, serviço, sala, equipamento/equipa), duração configurável, bloqueios com motivo, recorrência, excepções e lista de espera. O sistema deve evitar conflitos concorrentes e apresentar alternativas; manter histórico de alterações. **Validar:** agendas, durações, recursos partilhados e política de ausência/encaixe.

## 3. Triagem, urgência e consulta

### TRI-01 — Protocolo de triagem — **PARCIAL**
Não presumir protocolo único nacional/institucional. Identificar protocolo, versão, população, contexto, categorias, tempos/escaladas, aprovador e revisão. O proponente aponta o IITT da OMS como referência técnica possível, sem adopção automática para Angola. O software deve aplicar apenas protocolo aprovado localmente e guardar versão no episódio. **Validar:** obter fonte/edição oficial do IITT, avaliar adequação e aprovar protocolo, formação e revisão com direcção clínica/enfermagem.

### TRI-02 — Profissionais e sinais — **PROPOSTA**
Só profissionais habilitados conforme regras locais podem classificar/reavaliar. Guardar actor, hora, escala, sinais vitais, unidade, observações e reavaliações. Limiares/escaladas vêm de protocolo; alertas devem ter destinatário e confirmação, sem diagnóstico ou decisão automática do sistema. **Validar:** competências, parâmetros por população/equipamento e fluxo de escalada.

### URG-01 — Assistência de urgência — **PARCIAL**
Separar estados clínico, administrativo e financeiro. Permitir registar paciente sem identidade resolvida, triagem e assistência imediata, regularizando documentação/seguro/cobrança depois. A resposta cita o artigo 3.º da Lei de Bases n.º 2/26 como fundamento para não recusa em emergência por nacionalidade, documentos, condição económica ou falta de pagamento prévio. **Validar:** publicação e aplicação legal; direcção clínica/jurídica definem procedimento e cobrança posterior. A regra de produto proposta é que caixa nunca bloqueia cuidados urgentes.

### CLI-01 — Conteúdo por especialidade — **PROPOSTA**
Combinar campos estruturados e texto livre. Núcleo sugerido: paciente/episódio, profissional/hora, queixa, história, antecedentes, alergias/medicação, sinais vitais quando aplicáveis, exame, avaliação/diagnóstico, plano, pedidos/prescrição/encaminhamento, orientação e seguimento. Templates são versionados e aprovados por especialidade; não forçar um formulário único. **Validar:** modelos e campos obrigatórios por direcção clínica e profissionais.

### CLI-02 — Assinatura e correcção — **PROPOSTA**
Rascunhos editáveis segundo política; registos assinados preservados. Corrigir por adenda/versionamento com referência ao original, autor, hora, motivo e conteúdo complementar. **Validar:** política clínica e parecer jurídico sobre assinatura electrónica, validade probatória, retenção e correcções.

### CLI-03 — Acesso ao histórico — **PROPOSTA**
Aplicar mínimo necessário por papel e contexto assistencial. Recepção vê dados administrativos; farmácia vê prescrição/informação necessária; médico vê histórico autorizado; auditor tem leitura delimitada. Relação assistencial pode resultar de episódio, consulta, internamento, encaminhamento ou equipa. Break-glass tem justificação, duração e revisão. **Validar:** matriz de acesso por serviço, fundamento e revisão de acessos excepcionais.

## 4. Laboratório, imagiologia e medicamentos

### LAB-01 — Laboratório — **PROPOSTA**
Catálogo por laboratório com exame, amostra, recipiente, preparação, prazo, método, unidade, intervalo por população e local. Fluxo proposto: pedido, colheita/identificação, recepção, processamento, validação, libertação, comunicação e arquivo; estados de rejeição/cancelamento/envio externo explícitos. Etiquetas rastreiam amostras; não presumir interface em cada equipamento. **Validar:** catálogo, equipamento, responsáveis, amostras, rejeições e exames externos.

### LAB-02 — Resultados críticos — **PROPOSTA**
Valores/condições críticos são definidos por laboratório/direcção clínica, não inventados como lista universal. Protocolo identifica destinatário, canal alternativo, prazo, confirmação e escalada. Estados candidatos: emitido, entregue, reconhecido, escalado, fechado; envio não equivale a reconhecimento. **Validar:** critérios, prazos e simulação de ponta a ponta.

### IMG-01 — Imagiologia — **PROPOSTA**
Inventariar modalidade, fabricante/modelo, localização, sistema, formato, armazenamento, interface e suporte. Avaliar PACS/RIS existente e padrões DICOM/DICOMweb antes de armazenamento próprio. SIG gere pedido, agenda, execução, relatório validado e referência segura à imagem. **Validar:** inventário técnico e contratos.

### RX-01 — Prescrição — **PROPOSTA**
Registar paciente/episódio, prescritor, medicamento, dose/unidade/via/frequência/duração/quantidade/instruções, data e estado; permitir dispensa parcial com saldo, substituição documentada segundo regra e renovação como nova decisão clínica. Alertas de alergia/interacção dependem de base fiável e validação; não sugerir terapêutica automaticamente. **Validar:** campos, medicamentos controlados, substituição, renovação, assinatura e validade.

### FAR-01 — Lotes e validade — **PROPOSTA**
Stock por artigo/apresentação/unidade, lote, validade, fornecedor, localização, quantidade disponível/reservada/bloqueada. FEFO é regra sugerida, sujeita à política; bloquear lote expirado/recolhido e permitir rastrear entradas, transferências, dispensas, devoluções e destinatários. **Validar:** catálogo, unidades, níveis, inventário e recolha.

### FAR-02 — Movimentos e ajustes — **PROPOSTA**
Livro de movimentos sem edição directa do saldo. Registar tipo, quantidade, lote, origem/destino, actor, hora e motivo; devolução volta a stock só após avaliação de integridade/conservação. Ajustes/perdas exigem aprovação proporcional; ruptura não altera prescrição automaticamente. **Validar:** limites, aprovação, quarentena, perdas e devoluções.

## 5. Facturação, pagamentos e internamento

### FIN-01 — Fiscalidade e documentos — **PARCIAL**
Preços versionados por instituição/serviço/tipo de pagador/acordo e vigência; descontos/isencões autorizados; impostos e documentos conforme enquadramento; séries/números controlados. O proponente cita o Decreto Presidencial n.º 71/25 e regime de facturação electrónica/AGT, incluindo eventual uso de software validado. Não assumir que todos os contribuintes têm o mesmo calendário nem emitir documento legal antes de validação. **Validar:** texto oficial, regime do prestador, enquadramento fiscal, software certificado/integrável, documentos, transmissão e contingência.

### FIN-02 — Meios de pagamento e cobertura — **PROPOSTA**
Meios configuráveis (numerário, TPA, transferência, pagamento electrónico, seguro, empresa/acordo, crédito autorizado). Estados distinguem declarado/iniciado/confirmado/recusado/estornado/reembolsado/parcial. Transferência só se confirma com evidência; cobertura, copagamento, limites e reconciliação são parametrizados. **Validar:** meios disponíveis, contratos, APIs/ficheiros e prazos de liquidação.

### FIN-03 — Sessão de caixa — **PROPOSTA**
Sessão por operador/terminal/turno; fundo inicial, movimentos vinculados a documentos, esperado versus contado, diferenças justificadas, estornos aprovados e reconciliação. Fecho não apaga movimentos; reabertura é auditada. **Validar:** horários, fundo, dupla aprovação, limites e tratamento de divergências.

### INT-01 — Camas e alta — **PROPOSTA**
Distinguir cama disponível, reservada, ocupada, em limpeza/manutenção ou bloqueada. Admissão e transferência guardam decisão, origem/destino, equipa e hora. Alta clínica, fecho administrativo e libertação física são etapas distintas; cama só volta a disponível após limpeza/inspecção prevista. **Validar:** tipos de cama, isolamento, reservas, admissão, alta e limpeza.

### INT-02 — Cuidados e medicação — **PROPOSTA**
Registar avaliação/evolução de enfermagem, sinais vitais/balanços, plano, administração efectiva (dose/via/hora/profissional), recusa/omissão e motivo, procedimentos, incidentes, passagem de turno e tarefas pendentes. Prescrição planeada não conta como dose administrada. **Validar:** formulários, periodicidade, nomenclatura e processo de administração.

## 6. Privacidade, auditoria e continuidade

### PRIV-01 — Base/finalidade e retenção — **PARCIAL**
Manter inventário por finalidade, base jurídica, categorias de dados/titulares, destinatários, retenção, responsável/subcontratantes, aviso, direitos e medidas. A resposta cita a Lei n.º 22/11 e artigo 14.º sobre dados de saúde, excepções e sigilo, mas não adopta consentimento como base universal. **Validar:** texto vigente, papéis das partes, direitos, retenção, menores, investigação/estatística, suporte remoto, alojamento e transferências com assessoria angolana.

### PRIV-02 — Obrigações APD e interconexão — **PARCIAL**
Mapear destinatários, integrações, subcontratação, alojamento e transferência. A resposta indica que Lei n.º 22/11 pode exigir notificações/autorizações para dados sensíveis/interconexão; não activar integração com dados reais sem análise. **Validar:** artigos e regulamentos vigentes, necessidade de registo/notificação/autorização, transferência internacional e confirmação formal perante APD.

### AUD-01 — Trilho de auditoria — **PROPOSTA**
Auditar autenticação, leitura sensível, alterações/assinaturas/adendas, exportações, break-glass, privilégios, fusões de pacientes, prescrições, resultados críticos, dispensa/administração, stock, facturação/pagamento/estorno, caixa, integração e suporte. Evento contém actor, hora, acção, objecto, contexto, resultado e motivo; logs são protegidos e têm retenção/revisão definida. **Validar:** eventos, retenção, revisão e escalonamento.

### INF-01 — Modos de falha — **PROPOSTA**
Distinguir Internet/WAN, LAN, energia, servidor e serviço cloud. WAN em baixo com LAN e servidor local pode permitir operação local; falha LAN/servidor requer contingência manual ou redundância; ausência de energia exige UPS/gerador. Não chamar cache de browser de operação offline. **Validar:** medições em horários distintos, testes autorizados e aprovação de quais tarefas continuam em cada falha.

### INF-02 — Dispositivos e capacidade — **PROPOSTA**
Inventariar computadores/tablets, SO/browser, impressoras A4/térmicas/etiquetas, leitores, equipamentos, rede, utilizadores por função/turno, simultaneidade e picos. Desenvolver UI responsiva e homologar dispositivos; dimensionar por volume medido. **Validar:** inventário e período representativo de picos.

### DR-01 — Backup e recuperação — **PROPOSTA**
Cobrir base, anexos, configuração, chaves e requisitos de identidade; cópia isolada/offsite ou offline/imutável, cifrada e com custódia. RPO/RTO são aprovados a partir do risco/capacidade, não inventados. Monitorizar backups e provar restauro completo, com runbook e contingência manual. **Validar:** RPO/RTO, localização, retenção, chaves e exercício real.

## 7. Integrações, migração, relatórios e operação

### INTG-01 — Sistemas existentes — **PARCIAL**
Inventariar SIG, LIS, RIS/PACS, farmácia/logística, contabilidade/facturação, RH, identidade, pagamentos, mensageria e sistemas públicos; registar dono, versão, campos, protocolo, autenticação, contrato, teste e suporte. A resposta indica uso nacional do DHIS2 e trabalho de harmonização/integracão logística em informação de 2026; integração concreta não está demonstrada. **Validar:** fontes oficiais, MINSA/entidade competente, interfaces autorizadas e credenciais de teste.

### INTG-02 — Indicadores oficiais — **PARCIAL**
Não inventar indicadores. Para cada um obter definição, numerador/denominador, desagregação, origem, validador, periodicidade, prazo, canal e regra de correcção. Privilegiar agregação; não transmitir identificadores ao DHIS2 sem especificação e base explícitas. **Validar:** dicionário/formulário oficial e ambiente de teste.

### MIG-01 — Migração — **PROPOSTA**
Migrar selectivamente dados activos/necessários após medir completude, duplicados, formato, datas, unidades, códigos, origem e legitimidade. Fazer ETL em ensaio, mapear erros, reconciliar contagens/totais, rever amostra, guardar ID legado/proveniência e aprovar corte/rollback. Arquivo em papel pode permanecer segundo regra aprovada. **Validar:** âmbito, qualidade, base legal, retenção e plano de reconciliação.

### REP-01 — Relatórios — **PROPOSTA**
Catálogo de relatórios por decisão suportada, dono, finalidade, público, campos, cálculo, período e classificação. Usar agregação quando possível; controlar linhas/colunas, exportação e download, auditar e evitar fórmulas perigosas em CSV. **Validar:** relatórios em uso, destinatários e finalidade.

### UX-01 — Idioma e usabilidade — **PROPOSTA**
Português claro como idioma inicial, vocabulário próximo dos utilizadores, UI responsiva e acessível, impressão legível, ecrãs por tarefa e ajuda/formação. Internacionalização e línguas nacionais podem ser avaliadas com necessidade demonstrada. **Validar:** testes de protótipo por perfil, dispositivos, termos e idiomas.

### OPS-01 — Suporte e releases — **PROPOSTA**
Separar responsabilidades de fornecedor, TI local, donos funcionais, direcção e segurança/privacidade. Definir severidade, horário, contacto, escalonamento, release, ambientes, migração, rollback, manutenção, monitorização e acesso remoto temporário/auditado. **Validar:** RACI, SLA, contratos, capacidade local e janela de manutenção.

## 8. Acções de validação prioritárias

1. **Definir perfis de referência e donos de validação** (GOV-01/02, ORG-01, IAM-01/02); escolher uma unidade voluntária apenas mais tarde, antes de P5/go-live.
2. **Confirmar o enquadramento legal oficial antes de incorporar regras**: obter cópias/publicações oficiais da Lei n.º 2/26, Lei n.º 22/11 e DP n.º 71/25; confirmar vigência, artigos, regulamentação, APD e aplicação ao tipo de prestador.
3. **Aprovar protocolo clínico e fluxos urgentes** (TRI-01/02, URG-01, CLI-01/02/03) com direcção clínica e profissionais.
4. **Observar fluxo real e equipamentos** (PAT/REC/AGE/LAB/IMG/RX/FAR/FIN/INT) e registar evidências `EV-*` sem dados identificáveis.
5. **Medir LAN, energia, dispositivos, volumes e restauro** (INF-01/02, DR-01) no local candidato.
6. **Obter dicionários/contratos oficiais** de facturação, DHIS2 e sistemas existentes (FIN-01, INTG-01/02).
7. Actualizar estados na matriz; só usar `CONFIRMADA NO TERRENO` com fonte identificada e aprovação competente.

**Gate:** as decisões candidatas deste documento não autorizam, por si só, configuração de protocolo, emissão de documento fiscal legal, tratamento real de dados, integração externa ou entrada em produção.
