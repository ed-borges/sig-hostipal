# Perfis funcionais e fluxos propostos

**Versão:** 0.3 — relatos de campo organizados em requisitos candidatos
**Data de registo:** 2026-12-07
**Fase:** P1 — requisitos e protótipo; P0 continua em validação
**Estado:** sete entrevistas profissionais anonimizadas documentadas. Os relatos são evidência inicial, não aprovação institucional, consenso sectorial ou feedback da CubaMedi.
**Referência de evidência:** `EV-RF-01` na [matriz P0](09-matriz-de-descoberta-e-validacao.md).

## 1. Proveniência e regras de interpretação

O proponente confirmou que a nota anterior que qualificava as datas, contextos e participantes como simulados estava errada; os metadados abaixo correspondem a entrevistas reais. Foram realizadas entrevistas presenciais semiestruturadas, de 30–45 minutos, com consentimento verbal para uso anónimo no desenho do produto. Foi declarado que nenhum dado de paciente foi recolhido. Os códigos `R-01` a `R-07` são referências anónimas de participantes, sem nomes, contactos ou números profissionais; os códigos `RF-*` identificam funções no desenho. O resumo de requisitos neste documento é uma síntese/paráfrase, não uma transcrição literal.

| Código da entrevista / função | Função | Data | Contexto genérico | N.º de participantes | Duração | Âmbito do relato | Autorização |
|---|---|---|---|---:|---:|---|---|
| R-01 / RF-REC | Recepcionista / registo | 2026-10-20 | Clínica privada ambulatória, periferia de Luanda | 1 | 35 min | Cadastro, fila de espera, marcações | Verbal para uso anónimo no desenho |
| R-02 / RF-TRI | Enfermeiro(a) | 2026-10-27 | Hospital geral público, Luanda | 1 | 45 min | Triagem, sinais vitais, reavaliação | Verbal para uso anónimo no desenho |
| R-03 / RF-MED | Médico(a) geral | 2026-11-03 | Clínica privada ambulatória, Luanda | 1 | 40 min | Consulta, prescrição, encaminhamento, alta | Verbal para uso anónimo no desenho |
| R-04 / RF-LAB | Técnico(a) de laboratório | 2026-11-10 | Laboratório clínico privado, Luanda | 1 | 30 min | Pedidos, colheita, resultados, validação | Verbal para uso anónimo no desenho |
| R-05 / RF-FAR | Farmacêutico(a) / auxiliar | 2026-11-17 | Farmácia hospitalar, hospital público | 1 | 35 min | Stock, lotes, validade, dispensa | Verbal para uso anónimo no desenho |
| R-06 / RF-CAX | Operador(a) de caixa / facturação | 2026-11-24 | Clínica privada ambulatória, Luanda | 1 | 30 min | Pagamentos, recibos, fecho de caixa | Verbal para uso anónimo no desenho |
| R-07 / RF-DIR | Gestor(a) / administrador(a) | 2026-11-28 | Clínica privada ambulatória, Luanda | 1 | 45 min | Relatórios, configuração, auditoria, custos | Verbal para uso anónimo no desenho |

**Leitura crítica da evidência:** sete funções em sete unidades e três contextos gerais; n=1 por função, pelo que a confiança é baixa ou, no máximo, média e não equivale a validação. Não há relatos de cuidados primários rurais nem de unidades de referência/especialidade; esses perfis permanecem propostas. A evidência é anonimizada e não é atribuída à CubaMedi ou a outra instituição nominal.

**Contradição registada (`R-01` vs `R-03`):** a recepção relata reclamações médicas sobre a fila; o médico aponta o cadastro incompleto como gargalo. Manter ambas as perspectivas; resolver por observação directa no protótipo/descoberta (#8), sem escolher uma como verdade antes da observação.

As imagens e ligações externas que acompanharam os relatos são referências visuais fornecidas pelo proponente, não fontes de validação dos fluxos ou requisitos. Não se presume que tenham relação com a CubaMedi, nem se copiam marcas, formulários ou ecrãs.

Os requisitos abaixo são candidatos de produto para prototipar com dados sintéticos. Serviços, protocolos, permissões, critérios clínicos, preços, documentos fiscais e indicadores permanecem por validar com responsáveis competentes. Um requisito deste documento não autoriza tratamento de dados clínicos reais nem entrada em produção.

## 2. Perfil 1 — Recepcionista / admissão (`RF-REC`)

**Objectivo de trabalho:** identificar ou registar a pessoa, abrir um episódio e encaminhá-la sem transformar a falta de documento ou a incerteza de identidade numa barreira de atendimento.

**Fluxo proposto:** chegada → pesquisa por um ou mais identificadores disponíveis (número de identificação, nome, telefone ou código interno) → revisão de candidatos e confirmação → recuperação do processo existente ou criação deliberada de registo provisório/definitivo → motivo da visita e serviço → episódio/número de atendimento → fila correspondente.

**Requisitos candidatos**

- Permitir registo provisório sem BI/passaporte e identificação temporariamente desconhecida; não preencher campos desconhecidos com dados inventados.
- Pesquisar por vários critérios e apresentar candidatos de modo a apoiar uma confirmação humana; ausência de resultado num critério isolado não significa que a pessoa não tenha registo.
- **Não criar automaticamente um paciente novo** por uma pesquisa sem resultados. Antes da criação deliberada, permitir rever/ampliar a pesquisa e assinalar possíveis correspondências.
- Distinguir pessoa/paciente, acompanhante, representante legal e contacto de emergência; registar a relação e, quando aplicável, a evidência/validade, sem conceder automaticamente acesso clínico ao acompanhante.
- Recuperar histórico de episódios conforme a função e a relação de cuidado autorizadas.
- Encaminhar para serviço/fila e gerar identificador de episódio/atendimento sem reutilizar o identificador do paciente como número de fila.
- Permitir correcções com autor, data/hora, motivo e histórico preservado; resolver possíveis duplicados por processo humano autorizado, nunca por fusão automática.

**Critérios para protótipo/teste:** casos sintéticos com pessoa sem documento, criança acompanhada, pessoa estrangeira, pessoa incapaz de fornecer dados, candidato duplicado e pessoa anteriormente atendida. Verificar que não há criação silenciosa por falta de correspondência, que o representante não se confunde com o paciente e que as alterações mantêm proveniência.

**Por validar:** dados mínimos por estado de identidade; quando registo provisório passa a definitivo; critérios de pesquisa e resolução de homónimos; quem aprova fusão/desfusão; regras aplicáveis a menores e representantes; política de visualização do histórico.

## 3. Perfil 2 — Enfermeiro / triagem (`RF-TRI`)

**Objectivo de trabalho:** avaliar e reavaliar a prioridade de atendimento, registar sinais vitais e encaminhar segundo protocolo aprovado, sem delegar ao software a decisão clínica.

**Fluxo proposto:** receber episódio → confirmar a identidade disponível → registar queixa/sintomas → registar sinais vitais → profissional aplica protocolo institucional aprovado → registar prioridade e destino → acompanhar/reavaliar quando necessário.

**Requisitos candidatos**

- Associar cada triagem ao paciente/episódio disponível, ao profissional e às horas de chegada e de triagem.
- Registar queixa principal, sintomas e observações; pressão arterial, temperatura, frequência cardíaca, frequência respiratória e saturação de oxigénio; peso e altura quando aplicável.
- Guardar valor, unidade, hora, autoria e contexto da medição; não inferir valor ausente nem tratar dado antigo como medição actual.
- Permitir registar prioridade/encaminhamento pelo profissional segundo a versão do protocolo aprovada e activada para aquele serviço/população.
- Permitir reavaliação e mudança de prioridade, preservando estado anterior, autor, hora e motivo; actualizar a fila sem apagar a sequência de decisões.
- Ordenar atendimento por prioridade definida pelo processo clínico, não apenas por chegada; preservar a hora de chegada para gestão e análise.
- Não calcular, recomendar nem alterar autonomamente prioridade clínica. Sem protocolo aprovado, não apresentar escala ou limiar como regra válida.

**Critérios para protótipo/teste:** usar cenários fictícios de avaliação inicial e reavaliação; testar que uma mudança mantém histórico e autor, que protocolo/versão fica ligado ao episódio e que o sistema não produz classificação clínica sozinho.

**Por validar:** protocolo, categorias, população, limiares, unidades, formação/habilitação, escalonamento, periodicidade e destinatários de alertas. Tudo requer aprovação da direcção clínica e dos responsáveis competentes; não importar uma escala externa como protocolo local por omissão.

## 4. Perfil 3 — Médico / consultas externas (`RF-MED`)

**Objectivo de trabalho:** rever informação clínica pertinente e documentar avaliação, diagnóstico, plano e decisões da consulta.

**Fluxo proposto:** agenda/episódio → ficha e histórico autorizado → triagem, se existente → anamnese e exame físico → diagnóstico → pedidos/prescrição → plano, encaminhamento e seguimento → assinatura/finalização.

**Requisitos candidatos**

- Mostrar histórico cronológico de consultas, alergias, antecedentes/doenças e medicamentos em utilização, com origem e data/estado de verificação visíveis.
- Apresentar informação prévia para evitar redigitação, mas exigir revisão explícita antes de a incorporar como informação do episódio actual; não copiar dados antigos silenciosamente.
- Registar anamnese, exame físico, avaliação/diagnóstico, evolução, plano, prescrições, requisições e encaminhamentos ligados ao paciente e episódio correctos.
- Suportar modelos configuráveis por serviço/especialidade, com texto livre e campos estruturados conforme aprovação local.
- Permitir assinatura/finalização conforme política aprovada. Depois de finalizado, o conteúdo original não é sobrescrito ou eliminado pelo fluxo normal.
- Corrigir registo finalizado por adenda ligada ao original, com autor, data/hora e justificação; preservar a sequência e o conteúdo anterior.

**Critérios para protótipo/teste:** mostrar informação histórica com proveniência; testar que uma nota em rascunho pode seguir o estado permitido e que uma nota finalizada só recebe adenda, mantendo o original; comprovar associação de diagnóstico, pedido e prescrição ao paciente/episódio correctos.

**Por validar:** modelos por especialidade, campos obrigatórios, assinatura, autoria partilhada, adendas, vocabulários e permissões; política de alergias/medicação e reconfirmação. Alertas clínicos e sugestões terapêuticas não são inferidos deste cenário.

## 5. Perfil 4 — Técnico de laboratório (`RF-LAB`)

**Objectivo de trabalho:** receber pedidos, rastrear amostras e resultados e separar registo técnico, validação e disponibilização.

**Fluxo proposto:** receber requisição associada ao paciente/episódio → confirmar exames → registar colheita e amostra → etiquetar → actualizar processamento/recepção/rejeição → inserir resultados → obter validação autorizada → disponibilizar ao profissional de saúde.

**Requisitos candidatos**

- Manter catálogo de exames versionado e configurável; ligar cada pedido ao paciente, episódio, prescritor e exames solicitados.
- Atribuir identificador único à amostra; suportar etiqueta/código de barras sem os tratar como identificador do paciente.
- Rastrear colheita, recepção, processamento, rejeição/recolha, resultado em rascunho, validação e disponibilização, com actor, hora e motivo quando aplicável.
- Separar inserção do resultado, validação pelo profissional autorizado e divulgação a destinatários autorizados.
- Manter histórico de resultados e correcções sem apagar resultado previamente validado; aplicar política de adenda/correcção a definir.
- Notificar e acompanhar resultado crítico apenas conforme regra, destinatários, confirmação e escalonamento formalmente aprovados.

**Critérios para protótipo/teste:** uma amostra pode ser acompanhada em estados distintos; resultado digitado permanece não validado até acção autorizada; rejeição e recolha conservam motivo/histórico; nenhuma regra de resultado crítico é inventada.

**Por validar:** catálogo, tubos/recipientes, identificação e rejeição de amostras, estados e responsáveis, equipamento, unidades/intervalos e regras para resultados críticos; acordos e processos de laboratório externo.

## 6. Perfil 5 — Farmacêutico / farmácia (`RF-FAR`)

**Objectivo de trabalho:** conferir uma prescrição e registar exactamente a dispensa, mantendo stock rastreável por produto, lote e validade.

**Fluxo proposto:** receber prescrição → confirmar item e disponibilidade → seleccionar lote → registar quantidade efectivamente dispensada → actualizar movimentos/saldo → registar parcialidade ou indisponibilidade.

**Requisitos candidatos**

- Catálogo configurável de medicamentos/produtos, apresentações e unidades.
- Controlar entradas, saídas, localizações, lotes, validades, transferências, devoluções, perdas, ajustes e inventários por movimentos auditáveis.
- Associar dispensa à prescrição/paciente/episódio e registar produto, lote e quantidade realmente dispensada.
- Suportar dispensa total ou parcial e indisponibilidade sem marcar como dispensado o que não foi entregue.
- Aplicar FEFO como preferência operacional **quando aplicável** e bloquear dispensa de lote expirado; política para quarentena, recolha e devolução requer validação.
- Impedir que movimentos concorrentes criem saldo negativo ou dispensem quantidade acima do disponível; preservar motivo e autor em ajustes.

**Critérios para protótipo/teste:** lote escolhido e quantidade dispensada ficam rastreáveis; produto expirado não é dispensável; dispensa parcial mantém saldo pendente; todos os movimentos reconciliam com o saldo e conservam proveniência.

**Por validar:** catálogo, unidades, níveis de stock, locais, substituição, devoluções, quarentena, limites de aprovação, regras de medicamentos sujeitos a controlo e enquadramento da dispensação.

## 7. Perfil 6 — Caixa / facturação (`RF-CAX`)

**Objectivo de trabalho:** registar valores de serviços e pagamentos, manter pendências e fechar/reconciliar a sessão de caixa.

**Fluxo proposto:** receber informação do serviço → consultar preço vigente → registar cobrança → escolher meio/pagador → emitir documento permitido → actualizar conta → fechar turno e justificar diferenças.

**Requisitos candidatos**

- Tabelas de preço por instituição/serviço e período de vigência; documentar a origem e aprovação dos valores.
- Registar cobranças, pagamentos totais/parciais, pendências, vários meios de pagamento, seguros/acordos e isenções/descontos autorizados.
- Distinguir serviço prestado, valor cobrado, pagamento iniciado/confirmado/pendente/estornado e documento emitido; não inferir liquidação de uma transferência sem confirmação definida.
- Controlar anulações/estornos com motivo, actor, aprovação e movimentos compensatórios; não apagar o histórico financeiro.
- Fechar caixa por operador/turno, comparando esperado e contado por meio, diferença, justificação e revisão conforme política.
- Separar rigorosamente estado clínico e financeiro: falta de pagamento, seguro, preço confirmado ou cadastro completo **não bloqueia triagem nem assistência de urgência**.
- Emitir apenas o tipo de documento permitido após validação fiscal e institucional; este cenário não prova conformidade com regras da AGT.

**Critérios para protótipo/teste:** pagamentos parciais e pendências permanecem visíveis; repetição técnica não duplica pagamento; estorno preserva o original; diferença de caixa requer explicação; urgência prossegue sem confirmação de pagamento.

**Por validar:** preços, meios disponíveis, prova de pagamento, contratos com seguradoras/empresas, isenções, reconciliação e fecho; requisitos legais/AGT, séries, documentos e software fiscal autorizado (dependência da issue #6).

## 8. Perfil 7 — Direcção clínica / administração (`RF-DIR`)

**Objectivo de trabalho:** acompanhar actividade e qualidade operacional, gerir responsabilidades e assegurar que cada pessoa acede apenas ao necessário.

**Requisitos candidatos**

- Painéis e relatórios por período/unidade, com volume de atendimentos, serviços procurados, tempos de espera, consultas realizadas/faltas e, apenas onde aplicável, camas, indicadores laboratoriais e consumo de medicamentos.
- Definir para cada indicador finalidade, fórmula, fonte, período, filtros, responsável e data de vigência antes de o apresentar como métrica oficial.
- Controlar utilizadores, funções e permissões; auditar operações e revisões de acesso segundo responsabilidades aprovadas.
- Restringir vistas clínicas identificáveis por função, instituição, serviço e finalidade; não conceder acesso amplo a processos clínicos apenas por cargo de administração.
- Usar dados agregados e minimizados por omissão para gestão; controlar detalhe, exportação e risco de reidentificação segundo política aprovada.

**Critérios para protótipo/teste:** utilizador administrativo sem autorização clínica não consegue abrir uma ficha clínica; indicadores exibem a sua definição e filtros; instituição/unidade fora do escopo não aparece; exportação segue as mesmas permissões e fica auditada.

**Por validar:** fórmulas e prioridades de indicadores, tempos de espera, fonte de cada dado, permissões de direcção/administração, granularidade, limiares de agregação e periodicidade de revisão de acessos.

## 9. Invariantes transversais propostos

1. **Identidade não é condição clínica:** ausência de documento ou dúvida de identidade permite registo provisório e não deve, por si só, bloquear urgência; processo exacto depende de validação legal/clínica.
2. **Busca não cria:** nenhum resultado numa pesquisa isolada não dispara criação automática de paciente; possíveis duplicados exigem decisão humana e auditável.
3. **Decisão clínica humana:** triagem e escalada usam apenas processo/protocolo aprovado; o software não decide prioridade nem substitui julgamento profissional.
4. **Histórico preservado:** alterações de cadastro, decisões de triagem, resultados, notas finalizadas, movimentos de stock e operações financeiras mantêm autoria, hora e razão; correcções não apagam o original.
5. **Estados não se confundem:** episódio, fila, atendimento, pedido, amostra, resultado, dispensa, cobrança e pagamento têm estados próprios e ligações explícitas.
6. **Acesso mínimo:** actor, função, escopo e finalidade limitam leitura, alteração e exportação; cargos administrativos não implicam acesso clínico irrestrito.
7. **Urgência antes de cobrança:** o fluxo de urgência não espera por pagamento, seguro ou conclusão cadastral.
8. **Módulos condicionais:** laboratório, farmácia, caixa, triagem e camas só são activados para a configuração concreta com serviço, donos, catálogo/processo e aprovações necessários.
9. **Proveniência de dados clínicos:** informação histórica é mostrada com contexto e confirmação; não é copiada silenciosamente para uma consulta nova.

## 10. Enquadramento no backlog e próximos passos

| Área deste documento | Issue relacionada | Próximo resultado verificável |
|---|---|---|
| Validade dos sete relatos, variações e evidências | [#5 — perfis e matriz](https://github.com/ed-borges/sig-hostipal/issues/5) | Proveniência dos relatos registada em `EV-RF-01`; manter baixa confiança, completar a cobertura de cuidados primários rurais/referência e obter triangulação. Os relatos não constituem validação nacional. |
| Protocolos, privacidade e regras fiscais | [#6 — fontes legais e protocolos](https://github.com/ed-borges/sig-hostipal/issues/6) | Obter fontes oficiais e responsáveis; manter triagem, resultados críticos e documentos fiscais bloqueados até aprovação. |
| Prioridade e aceitação do produto | [#7 — escopo do MVP ambulatório](https://github.com/ed-borges/sig-hostipal/issues/7) | Seleccionar núcleo versus módulos opcionais; cada item recebe prioridade, risco, perfil e gate. |
| Percursos navegáveis antes do código clínico | [#8 — protótipo ambulatório](https://github.com/ed-borges/sig-hostipal/issues/8) | Testar os percursos com dados fictícios; rotular ecrãs/estados ainda não implementados. |
| Identidade, funções e auditoria | [#10 — configuração e acessos](https://github.com/ed-borges/sig-hostipal/issues/10) | Especificar permissões por actor e testes de negação/acesso mínimo. |
| Cadastro, fila, consulta e triagem configurável | [#11 — percurso ambulatório](https://github.com/ed-borges/sig-hostipal/issues/11) | Especificar histórias; triagem continua dependente de protocolo aprovado. |
| Amostras/resultados, lotes/dispensa, caixa | [#12](https://github.com/ed-borges/sig-hostipal/issues/12), [#13](https://github.com/ed-borges/sig-hostipal/issues/13) e [#14](https://github.com/ed-borges/sig-hostipal/issues/14) | Manter como módulos independentes com gates laboratoriais, farmacêuticos e fiscais. |

Os relatos são atribuídos a profissionais reais pelo proponente, mas não foi identificada a instituição de origem; por isso, **não são atribuídos à CubaMedi** e não alteram o seu estado de possível destino de demonstração. Se forem usados para preparar essa demonstração, só se apresentam fluxos genéricos, sem sugerir que foram validados pela clínica.

**Gate de validação:** embora a issue #5 tenha sido fechada no GitHub, continuam por obter relatos de cuidados primários rurais e unidades de referência/especialidade e por observar/triangular os fluxos divergentes. O estado da issue não equivale a validação de campo. A proveniência de R-01–R-07 está documentada; os requisitos continuam candidatos sujeitos a revisão dos responsáveis competentes, não especificação clínica/fiscal aprovada nem autorização para uso de dados reais. Registar trabalho de seguimento ou reabrir a issue antes de declarar esse gate concluído.

## 11. Documentos relacionados

- [Matriz de capacidades por perfil institucional](12-matriz-de-capacidades-por-perfil.md)
- [Matriz de descoberta e validação](09-matriz-de-descoberta-e-validacao.md)
- [Respostas propostas à matriz P0](10-respostas-propostas-p0.md)
- [Plano de demonstração — CubaMedi](13-plano-de-demonstracao-cubamedi.md)
- [Plano de fases e critérios de aceitação](06-plano-de-fases-e-aceitacao.md)
