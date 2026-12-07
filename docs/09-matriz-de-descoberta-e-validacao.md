# Matriz de descoberta e validação

**Versão:** 0.2
**Fase:** P0 — descoberta, governação e validação do problema
**Estado:** respostas propostas para os 40 itens registadas; **nenhuma hipótese abaixo foi validada no terreno**.

Esta matriz transforma a visão inicial em perguntas verificáveis. Não é uma lista de funcionalidades aprovadas. A equipa deve registar evidência, contradições e decisões antes de converter uma hipótese em requisito de MVP.

## 1. Como usar

1. Atribuir um código a cada entrevista, observação e artefacto anonimizado (`INT-...`, `OBS-...`, `DOC-...`). Não registar nomes de pacientes nem anexar documentação identificável.
2. Atribuir um responsável institucional para validar cada resposta; “a equipa técnica acha” não substitui aprovação clínica, financeira ou legal.
3. Registar evidência favorável e contrária. Se um processo variar por serviço/unidade, manter as variantes; não escolher uma média fictícia.
4. Marcar cada linha como `PROPOSTA`, `PARCIAL`, `CONFIRMADA NO TERRENO`, `CONTRADITA` ou `NÃO APLICÁVEL`, com data, fonte, confiança e decisão. `PROPOSTA` regista uma resposta do proponente, não evidência independente; `PARCIAL` indica fonte/documentação apontada mas ainda por verificar.
5. Se os dados forem insuficientes ou divergentes, manter a questão em aberto e desenhar um protótipo/pergunta adicional; não construir a regra por inferência.
6. Uma hipótese confirmada ainda não é automaticamente requisito: definir tarefa, risco, prioridade, critério de aceitação e dono do produto.

**Níveis de confiança:**
- **Alta:** processo observado em mais de um turno/unidade e confirmado pelo dono do processo, sem contradição material.
- **Média:** observado ou documentado em um contexto, com confirmação parcial.
- **Baixa:** relato isolado, opinião, documento antigo ou inferência.

## 2. Matriz de perguntas e evidências

As respostas iniciais foram registadas em [Respostas propostas à matriz P0](10-respostas-propostas-p0.md). Os estados abaixo referem-se à maturidade da resposta, não à conclusão da validação no terreno. Não há actualmente linhas em `CONFIRMADA NO TERRENO`.

| ID | Tema e pergunta a responder | Evidência mínima desejada | Responsável por validar | Estado actual da resposta |
|---|---|---|---|---|
| GOV-01 | Que perfis de unidade, serviços, turnos e níveis de decisão o produto deve poder configurar, sem presumir uma instituição-piloto? | Comparação de fluxos/configurações entre perfis e entrevistas autorizadas com representantes | Patrocinador e representantes dos perfis | PROPOSTA |
| GOV-02 | Quais tarefas são obrigatórias por lei/política e quais são convenções locais? Quem pode aprovar excepções? | Política/protocolo vigente e responsável identificado | Direcção e assessoria jurídica | PARCIAL — referência legal indicada; verificar |
| ORG-01 | Como se relacionam instituição, instalações, serviços, departamentos, especialidades, consultórios e centros de custo? | Organograma/configuração usada actualmente | Administração | PROPOSTA |
| IAM-01 | Como se criam, autorizam, transferem, revogam e revêem contas e funções? | Procedimento actual + exemplos de mudanças de equipa | RH, TI e responsáveis de serviço | PROPOSTA |
| IAM-02 | Que combinações de funções são inevitáveis em equipas pequenas e quais exigem segregação/aprovação? | Matriz actual de responsabilidades e casos de excepção | Direcção clínica/administrativa | PROPOSTA |
| PAT-01 | Que identificadores existem na chegada e quais são fiáveis/disponíveis para pessoas sem BI/passaporte? | Formulários anonimizados e observação de registo | Recepção e arquivo | PARCIAL — referência legal indicada; verificar |
| PAT-02 | Como detectam, decidem e corrigem pacientes duplicados? Quem pode fundir/desfundir processos? | Casos anonimizados, regra vigente e dono da decisão | Arquivo e direcção clínica | PROPOSTA |
| PAT-03 | Que regras existem para recém-nascido, menor, paciente inconsciente, representante e contacto de emergência? | Protocolos/documentos vigentes e percursos observados | Pediatria, maternidade, recepção e assessoria | PROPOSTA |
| REC-01 | Que dados mínimos são necessários para criar processo e iniciar atendimento? Que campos causam abandono ou retrabalho? | Medida de tarefa e formulários em uso | Recepção | PROPOSTA |
| REC-02 | Como funcionam chegada espontânea, encaixe, encaminhamento, falta, atraso e reagendamento? | Observação em horários distintos e regra local | Recepção e chefias de serviço | PROPOSTA |
| AGE-01 | A agenda reserva médico, serviço, sala, equipamento, duração ou vários recursos? Como trata bloqueios e ausência? | Agenda actual e conflitos observados | Agendamento e serviços clínicos | PROPOSTA |
| TRI-01 | Qual protocolo de triagem foi aprovado, por quem, para que população/serviço e quando revisto? | Documento vigente, versão e aprovação | Direcção clínica e enfermagem | PARCIAL — referência OMS indicada; verificar |
| TRI-02 | Quem está habilitado a classificar/reavaliar, que sinais/unidades usa e quais são as escaladas? | Competências, equipamento e protocolo observados | Enfermagem e direcção clínica | PROPOSTA |
| URG-01 | Como se garante assistência de urgência quando identidade, seguro ou pagamento não estão resolvidos? | Percurso real e política autorizada | Urgência, caixa e direcção | PARCIAL — referência legal indicada; verificar |
| CLI-01 | Que elementos devem estar no registo de consulta por especialidade e quais podem ser estruturados? | Formulários/modelos e consulta observada sem dados identificáveis | Médicos e direcção clínica | PROPOSTA |
| CLI-02 | Como se assina, corrige, adenda ou completa uma nota depois do atendimento? | Norma de registo clínico e exemplos anonimizados | Direcção clínica e assessoria | PROPOSTA |
| CLI-03 | Que partes do histórico cada função pode consultar e como se estabelece relação de cuidado? | Casos de uso por perfil e regras de acesso | Direcção clínica, privacidade e profissionais | PROPOSTA |
| LAB-01 | Quais exames são internos/externos; que estados, amostras, etiquetas e validações existem? | Catálogo actual, fluxo e lista de equipamentos | Laboratório e TI | PROPOSTA |
| LAB-02 | Como se definem resultado crítico, destinatário, confirmação de leitura, escalonamento e fecho? | Protocolo documentado e simulação sem dados reais | Laboratório e direcção clínica | PROPOSTA |
| IMG-01 | Que modalidades/equipamentos existem, onde ficam imagens e relatórios, e que interface suportam? | Inventário técnico e contratos disponíveis | Imagiologia e TI | PROPOSTA |
| RX-01 | Que campos e aprovações uma prescrição exige? Como se tratam substituição, parcialidade e renovação? | Prescrição actual e política clínica/farmacêutica | Médicos e farmácia | PROPOSTA |
| FAR-01 | Como são controlados produto, unidade, lote, validade, localização, FEFO e recolhas? | Inventário físico vs sistema/livro e processo de contagem | Farmácia e armazém | PROPOSTA |
| FAR-02 | Como se regista falta, dispensa parcial, devolução, perda, ajuste e aprovação de stock? | Casos reais anonimizados e responsabilidades | Farmácia, armazém e administração | PROPOSTA |
| FIN-01 | Quais serviços/preços, descontos, isenções, impostos, numeração e documentos fiscais são exigidos? | Tabela em vigor e revisão fiscal/contabilística | Finanças e assessoria fiscal | PARCIAL — referência fiscal indicada; verificar |
| FIN-02 | Que meios de pagamento, seguros/acordos, pagamentos parciais e dívidas são aceites? Como se confirma/reconcilia? | Procedimento de caixa e reconciliação | Caixa, finanças e parceiros | PROPOSTA |
| FIN-03 | Como abrem/fecham caixas, contam meios, aprovam estornos e tratam divergências? | Formulário/relatório de fecho e matriz de funções | Caixa e direcção administrativa | PROPOSTA |
| INT-01 | Como se decide admissão, reserva de cama, transferência, alta, limpeza e libertação? | Mapa de camas e processo observado | Internamento e enfermagem | PROPOSTA |
| INT-02 | Que registos de enfermagem/medicação e passagem de turno são indispensáveis? | Protocolos e modelos de cada serviço | Enfermagem, farmácia e direcção clínica | PROPOSTA |
| PRIV-01 | Qual é a base/finalidade por fluxo, informação ao paciente, direitos, retenção e responsável pelo tratamento? | Parecer jurídico e políticas institucionais vigentes | Responsável de privacidade e assessoria | PARCIAL — referência legal indicada; verificar |
| PRIV-02 | Há obrigação de registo, notificação, autorização ou avaliação perante APD, e condições para subcontratante/transferência? | Confirmação jurídica documentada e contacto competente | Assessoria jurídica/privacidade | PARCIAL — referência regulatória indicada; verificar |
| AUD-01 | Que acessos, alterações, exportações e operações precisam de trilho e quem pode rever o trilho? | Política de auditoria, exemplos e periodicidade | Segurança, auditoria e direcção | PROPOSTA |
| INF-01 | Qual é a diferença entre disponibilidade da Internet, LAN, energia e servidor? Que tarefas continuam em cada falha? | Medições de conectividade/energia e simulação autorizada | TI e chefias operacionais | PROPOSTA |
| INF-02 | Que dispositivos, impressoras, leitores, browsers, turnos, utilizadores concorrentes e picos existem? | Inventário, observação e medição de volume | TI e donos de serviço | PROPOSTA |
| DR-01 | Onde ficam backups, quem controla chaves, qual RPO/RTO é aceitável e quando foi feito restauro real? | Política, logs de backup e exercício de recuperação | TI, direcção e privacidade | PROPOSTA |
| INTG-01 | Que sistemas já existem? Que interfaces, versões, proprietários e contratos de integração estão disponíveis? | Inventário de sistemas, documentação e ambiente de teste | TI e donos dos sistemas | PARCIAL — referência DHIS2 indicada; verificar |
| INTG-02 | Que indicadores são reportados ao DHIS2 ou outras entidades, com que dicionário e periodicidade? | Conjunto de dados oficial vigente e reconciliação | Estatística, gestão e TI | PARCIAL — referência DHIS2 indicada; verificar |
| MIG-01 | Que dados históricos são úteis, confiáveis, legalmente migráveis e passíveis de reconciliação? | Perfil de qualidade anonimizado e decisão de arquivo | Arquivo, clínica, TI e jurídico | PROPOSTA |
| REP-01 | Que decisões apoiam os relatórios e quais colunas identificáveis são realmente necessárias? | Relatórios existentes, destinatários e finalidade | Gestão e responsáveis dos dados | PROPOSTA |
| UX-01 | Quais termos, idiomas, tamanho de ecrã, impressão, acessibilidade e competências digitais existem? | Testes de tarefa/protótipo com perfis variados | Utilizadores e formação | PROPOSTA |
| OPS-01 | Quem instala, actualiza, apoia e responde a incidentes? Qual é o horário e capacidade local? | Plano de suporte, contratos e simulação de incidente | TI e direcção | PROPOSTA |

## 3. Registo de evidências

Não incluir dados de paciente, números de telefone, BI, nomes de profissionais ou screenshots identificáveis. Usar referências anónimas e manter as notas num local aprovado pela instituição. As respostas do proponente e referências mencionadas em conversa são entradas de proposta, não evidência independente nem fonte oficial verificada; não lhes atribuir IDs `EV-*`.

| ID da evidência | Tipo | Local/perfil (código) | Data/período | ID(s) da matriz | Resumo sem dados pessoais | Confiança | Localização controlada / retenção |
|---|---|---|---|---|---|---|---|
| `EV-___` | Observação / entrevista / documento anonimizado / medição / teste | `SITE-__` / `ROLE-__` | AAAA-MM-DD | `___` |  | Baixa / Média / Alta |  |

**Conflito entre evidências:** registar ambas, quem deve decidir e qual observação/teste pode resolver a questão. Não apagar uma evidência só por contradizer a preferência do desenho.

## 4. Registo de decisões resultantes

| ID | Questão/hipótese | Decisão | Justificação e evidências | Aprovação necessária | Data/versão | Impacto em requisitos/ADR |
|---|---|---|---|---|---|---|
| `DEC-___` |  |  |  |  |  |  |

Decisões de segurança, clínica, privacidade, fiscalidade e integração precisam de aprovador competente. Mudança de versão de protocolo, catálogo ou política deve guardar data efectiva e responsável.

## 5. Modelo para transformar um achado em requisito

```text
ID requisito:
Como [perfil] preciso de [tarefa] para [resultado observável].
Contexto/unidade/variante:
Evidência (IDs EV):
Frequência / volume e método de medida:
Consequência do erro ou atraso:
Regra actual e excepções:
Dados necessários e classificação:
Permissão/actor responsável:
Critérios de aceitação (incluindo negativo):
Prioridade: Must / Should / Could / Later
Confiança: Baixa / Média / Alta
Donos de produto e validação clínica/legal:
Risco/dependências:
Estado: Hipótese / Proposto / Aprovado / Rejeitado
```

Uma história de utilizador não deve prescrever solução (por exemplo, “adicionar um botão”) antes de confirmar a necessidade, regra, efeito e critério de segurança.

## 6. Gate para fechar P0

A selecção de um hospital-piloto **não é requisito para começar o desenho genérico**. P0 pode estabelecer um baseline de produto configurável se:

- Fluxos comuns e variações entre perfis/unidades e cenários de excepção estiverem identificados, com origem e confiança da evidência.
- Houver participação representativa de funções/contextos ou, quando isso não for possível, as lacunas e hipóteses não verificadas estiverem explicitamente registadas.
- Responsáveis por protocolo clínico, acesso, privacidade, facturação, stock e operação estiverem identificados como papéis a envolver na validação futura.
- Requisitos candidatos tiverem utilizador, evidência/proveniência, prioridade, critério de aceitação e risco.
- Itens legais, APD, retenção, fiscalidade e integração tiverem confirmação competente ou permanecerem bloqueados, sem serem codificados como regra.
- Perfis de referência, núcleo comum e dimensões configuráveis estiverem documentados; a linha de base de métricas estiver definida para recolha futura quando existir uma unidade participante.
- Âmbito do produto de referência e exclusões estiverem registados; a selecção do piloto real for adiada para P5.

**Regra de saída:** a ausência de um local específico não invalida o desenho configurável, mas também não permite declarar validação nacional ou clínica. Se não houver acesso a profissionais/dados institucionais, P0 fica como baseline documental com descoberta de campo pendente. Nenhum protocolo, regra fiscal, migração de dados reais ou go-live pode ser aprovado por falta de evidência. Uma instituição voluntária deve ser escolhida e aprovar a sua configuração antes do piloto P5.
