# Matriz de capacidades por perfil institucional

**Versão:** 0.4 — rascunho de produto
**Fase:** P1 em preparação; P0 e validação de campo continuam abertas
**Estado:** matriz de referência para discutir e testar; não é catálogo oficial de serviços angolanos nem perfil aprovado por instituição. Foram documentadas sete entrevistas anonimizadas, uma por função, em sete unidades e três contextos gerais; a amostra é limitada e não valida todos os arquétipos. A CubaMedi foi indicada pelo proponente como possível destino de uma demonstração futura; a matriz não descreve nem presume os seus serviços ou processos.

## 1. Como ler esta matriz

Não há instituição-piloto seleccionada nem configuração aprovada de uma unidade específica. Existem relatos de campo anonimizados registados em `EV-RF-01`; os quatro perfis abaixo continuam a ser **arquétipos de desenho** (não configurações institucionais observadas) para verificar que o produto não depende de um único tamanho de unidade.

| Símbolo | Significado |
|---|---|
| **B** | Capacidade-base do produto, presente em todas as instalações (não significa que todos os utilizadores vejam os mesmos ecrãs). |
| **R** | Fluxo que deve ser exercitado no cenário de teste sintético daquele perfil; não significa que todas as instituições desse tipo prestem o serviço. |
| **O** | Módulo opcional; activar apenas se a instituição prestar o serviço e tiver responsável, catálogo e processo. |
| **D** | Dependente de decisão/aprovação clínica, jurídica, fiscal ou institucional local. |
| **I** | Integração externa; exige contrato, autorização, especificação, ambiente de teste e procedimento de falha. |
| **—** | Não incluído no cenário-base; pode ser habilitado se a realidade concreta o justificar e passar os gates. |

**Regra:** `R` não é uma afirmação sobre todos os hospitais ou clínicas de Angola. A configuração real prevalece depois de validada. A natureza pública/privada, dimensão, conectividade e serviços são eixos independentes; não inferir um do outro.

## 2. Perfis de teste de referência

| Código de cenário | Descrição de teste, não categoria oficial | Variação que queremos cobrir |
|---|---|---|
| **P-A — Unidade pequena/cuidados primários** | Posto/centro de saúde, unidade materno-infantil ou clínica pequena configurada com poucos serviços. | Equipa reduzida, possíveis funções acumuladas, atendimento espontâneo, papel, equipamento/conectividade limitados e módulos internos ausentes. |
| **P-B — Ambulatório/clínica** | Centro clínico com consultas e uma ou várias especialidades; serviços complementares podem ser internos ou encaminhados. | Agenda, recursos partilhados, enfermagem, caixa ou farmácia opcionais, laboratório/imagiologia internos ou externos. |
| **P-C — Hospital geral** | Cenário sintético com consultas, urgência, várias especialidades e internamento; alguns serviços complementares. | Turnos, departamentos, filas, camas, triagem configurada, pedidos/resultados, stock e responsabilidades distribuídas. |
| **P-D — Referência/especializado** | Cenário sintético de alto volume e serviços especializados, encaminhamentos e várias integrações. | Maior escala, múltiplos recursos, serviços de alta complexidade, formatos/anexos e dependências externas. |

A designação “hospital geral”, “provincial”, “central”, “de referência” ou “especializado” deve ser alinhada com a classificação e organização oficialmente aplicáveis quando houver fonte. Os nomes acima são atalhos de teste, não taxonomia legal.

**Cobertura de campo registada (`EV-RF-01`):** sete entrevistas, uma por função, em sete unidades e três contextos gerais (ambulatório privado, hospital público e laboratório clínico privado). A amostra é de n=1 por função, logo a confiança é baixa e não representa o sector. Não há relatos de cuidados primários rurais nem de unidades de referência/especialidade; P-A e P-D permanecem propostas a validar.

| Síntese inicial dos relatos | Classificação candidata | Estado |
|---|---|---|
| Cadastro, fila, consulta, pedidos/seguimento e auditoria | Comum | Proposta derivada dos relatos; validar variações e excepções. |
| Laboratório, farmácia e caixa/pagamentos | Opcional por serviço/instituição | Activar somente se o serviço existir e tiver dono, catálogo e processo aprovados. |
| Triagem e facturação fiscal/AGT | Condicional | Triagem depende de protocolo aprovado; emissão fiscal depende de parecer e mecanismo aplicável verificado. |
| Integrações externas | Bloqueadas até contrato | Cada integração exige proprietário, contrato, especificação, aprovação e teste de falha. |

Esta síntese reflecte os relatos disponíveis e não é uma decisão nacional ou institucional; a matriz detalhada abaixo continua sujeita a revisão.

## 3. Capacidades comuns e matriz de presença

| Capacidade/módulo | P-A | P-B | P-C | P-D | Condição global |
|---|:---:|:---:|:---:|:---:|---|
| Organização institucional, instalações, serviços e configuração versionada | B | B | B | B | Modelo configurável; não fixa uma árvore organizacional universal. |
| Identidade de utilizador, funções, escopos e auditoria | B | B | B | B | Privilégio mínimo, actor individual, isolamento e trilho são invariantes. |
| Registo do paciente, identificador interno e episódio de atendimento | B | B | B | B | ID interno por instituição; documentos civis não são assumidos como chave global. |
| Registo clínico e modelos de consulta | B | B | B | B | Modelos variam por especialidade; protocolos/catálogos locais precisam de aprovação. |
| Agenda e disponibilidade | O | R | R | R | Walk-in continua suportado; reservar apenas recursos que a unidade usa. |
| Chegada/fila/encaminhamento | R | R | R | R | Ecrãs partilhados expõem apenas dados mínimos; urgência pode alterar prioridade. |
| Triagem/urgência | O/D | O/D | R/D | R/D | Activar conforme serviço existente e protocolo institucional aprovado; sem protocolo, não classificar automaticamente. |
| Referência externa/transferência | R | R | R | R | Tipo de percurso varia: encaminhamento externo, interno, interserviços ou entre instalações. |
| Laboratório interno | —/O | O | R/O | R/O | Se ausente, manter pedido/encaminhamento externo; não inventar integração ou resultado. |
| Imagiologia interna | —/O | O | O | R/O | DICOM/PACS/RIS são integração/armazenamento à parte, se existirem e forem aprovados. |
| Farmácia e stock por lote/validade | O | O | R/O | R/O | Só activar com catálogo, inventário inicial e responsáveis; dispensa e saldo atómicos. |
| Caixa, pagamentos e documentos | D | D | D | D | Modelo financeiro/fiscal depende da instituição e de validação jurídica/AGT; nunca bloqueia cuidado urgente. |
| Internamento, camas e cuidados | — | —/O | R/O | R/O | Só se há internamento e processos aprovados; alta clínica e libertação da cama são estados separados. |
| Maternidade, pré-natal, parto e cuidados materno-infantis | O | O | O | O | Módulo específico, activado apenas onde o serviço existe; validação clínica própria. |
| Vacinação | O | O | O | O | Catálogo/calendário e reporte sujeitos a programa e fonte oficial vigentes. |
| Bloco operatório, sangue, cuidados intensivos, morgue, ambulâncias | — | —/O | O | O | Módulos de maior risco/complexidade, cada um com projecto de validação próprio. |
| RH, compras, contabilidade, equipamentos e manutenção | O | O | O | O | Gestão operacional opcional; não misturar com prontuário clínico. |
| Indicadores e relatórios de gestão | O | O | O | O | Definição, escopo, finalidade e autorização por relatório. |
| DHIS2/relatórios oficiais | I | I | I | I | Integração apenas com dicionário/API/canal oficial confirmado; minimização e agregação por defeito. |
| Identidade nacional/registo de paciente partilhado | I | I | I | I | Não criar nem activar sem entidade oficial, base legal, contrato e desenho de identidade aprovados. |
| Portal do paciente, telemedicina e app móvel | — | — | — | — | Fora do núcleo inicial; considerar apenas com caso de uso, identidade e segurança aprovados. |
| Sincronização de unidades sem ligação | — | — | — | — | Fase posterior; outbox/inbox e reconciliação, nunca replicação multi-master implícita. |

`R/O` indica que o módulo entra no cenário de teste para exercitar o fluxo, mas continua opcional no produto real. `—/O` significa que o arquétipo-base não o inclui, mas a instituição pode activá-lo após confirmar que presta o serviço.

## 4. O que é realmente comum

O núcleo comum é um conjunto de capacidades e invariantes, não um processo de trabalho idêntico:

1. **Contexto institucional:** cada registo pertence a uma instituição e, quando aplicável, instalação/serviço; associação e transferência são explícitas.
2. **Acesso:** contas individuais, autorização server-side, escopo por função/instituição/finalidade, auditoria e revogação.
3. **Paciente:** ID local não reutilizável, identificadores opcionais, pesquisa controlada, registo de identidade provisória e processo humano de duplicados.
4. **Atendimento:** episódios rastreáveis com origem e estados; fluxo clínico separado dos estados financeiros.
5. **Registo e proveniência:** actor, hora, origem, versão de catálogo/protocolo e correcção por adenda/movimento compensatório.
6. **Configuração:** módulos, escopo, parâmetros e catálogos versionados; mudança com responsável, aprovação, vigência e rollback.
7. **Operação local:** ausência de Internet pública não deve, por si só, impedir uso da instalação local quando LAN/servidor/identidade local estiverem disponíveis.

O conteúdo de notas, escalas de triagem, formulários, serviços, pagamentos, documentos, unidades e relatórios não é universal. Deve ser configurado e aprovado localmente.

As sete entrevistas e a sua proveniência estão documentadas em [Perfis funcionais e fluxos propostos](14-perfis-funcionais-e-fluxos-propostos.md). São evidência inicial para requisitos candidatos, não confirmação de que toda unidade tenha todos os serviços ou funções; revisão institucional, triangulação e cobertura dos perfis em falta continuam pendentes.

## 5. Campos de configuração por capacidade

| Capacidade | Configuração que o sistema deve permitir | Gate para activar |
|---|---|---|
| Organização | Grupo (opcional), instituição, instalações, departamentos, serviços, especialidades, recursos, centros de custo e relações muitos-para-muitos com vigência | Administrador institucional com aprovação do responsável de negócio. |
| Acesso | Funções, permissões, escopo, combinação/incompatibilidade, delegação e validade | Dono de segurança/RH/chefia; não pode enfraquecer invariantes. |
| Agenda | Horários, duração, recurso, encaixe, lista de espera, cancelamento e fuso | Chefia de serviço confirma recursos e regras. |
| Triagem | Nome/versão do protocolo, população, categorias, campos/unidades, escalada, periodicidade e formação | Aprovação clínica formal; sem valor pré-carregado como protocolo nacional. |
| Consulta | Templates por especialidade, campos estruturados e texto, obrigatoriedade, assinatura e adenda | Profissionais da especialidade e direcção clínica. |
| Laboratório | Exames, amostra, recipiente, método, unidade, intervalo, prioridade, validade do resultado, estados e responsável | Laboratório e direcção clínica validam catálogo/equipamento. |
| Imagiologia | Modalidades, equipamentos, agenda, formato, PACS/RIS, referência a imagem e relatório | Imagiologia/TI, licenciamento e contrato de integração. |
| Farmácia | Produtos, apresentações, unidades, lotes, validade, FEFO, locais, mínimos, bloqueio/recolha e aprovações | Farmácia valida catálogo e inventário; movimentos sempre auditados. |
| Financeiro | Pagadores, tabela/preço e vigência, isenção, meios, série, impostos, documentos e integração | Finanças/assessoria fiscal e validação AGT, conforme aplicável. |
| Internamento | Tipos de cama, estados, isolamento, regras de admissão, transferências, limpeza e alta | Direcção clínica/enfermagem e operações. |
| Relatórios | Indicador, definição, numerador/denominador, filtros, público, finalidade, agregação e periodicidade | Dono dos dados e autorização legal/institucional. |
| Integrações | Sistema/dono, finalidade, contrato, formato, versão, autenticação, frequência, retry, reconciliação e SLA | Aprovação legal, técnica e funcional; credenciais de teste. |
| Apresentação | Idioma, termos, moeda/formato, documentos, etiquetas, impressoras e canais de contacto | Utilizadores locais e administração aprovam; evitar PHI em impressos/ecrãs públicos. |

## 6. Prioridade do desenvolvimento por capacidade

Esta ordem é uma proposta de desenho, não autorização para iniciar código:

### Base de plataforma

- Configuração de instituição/instalação/serviço e perfis de referência;
- identidade, funções, autorização e auditoria;
- registo/pesquisa de paciente e relação entre pessoa, identificadores e representante;
- localização, filas/episódios e core de consulta;
- versionamento de configuração e trilho de mudança.

### Fluxo ambulatório configurável

- agenda opcional, chegada e fila;
- triagem só quando há serviço e protocolo aprovado;
- consulta, nota, diagnóstico, plano, encaminhamento e adenda;
- pedidos e prescrições em estados rastreáveis.

### Módulos activáveis

- laboratório/imagiologia;
- farmácia/stock;
- caixa/financeiro;
- internamento;
- maternidade/vacinação e módulos de alta complexidade.

Cada módulo tem definição de dependências, dono, dados, permissões, critério de aceitação e teste de indisponibilidade. Um perfil não precisa activar tudo.

## 7. Testes cruzados obrigatórios

- O fluxo base mantém os mesmos controlos de paciente, permissão, auditoria e correcção nos quatro cenários.
- Desactivar módulo opcional não deixa links quebrados, tarefas ocultas, saldo perdido nem pedido sem estado.
- Registo sem laboratório interno permite encaminhamento externo sem resultado fictício.
- Unidade sem camas não mostra ocupação/internamento; uma unidade com camas não admite dupla ocupação.
- Instituição sem farmácia interna pode registar prescrição/encaminhamento conforme regra aprovada sem criar stock inventado.
- Instituição com caixa parametriza os seus meios, mas não consegue condicionar triagem/urgência a pagamento.
- Internet desligada não quebra operação local testada; falha de LAN/servidor activa contingência, não cache insegura.
- Alteração de protocolo/preço afecta novos episódios/documentos após a vigência, não reescreve históricos.
- Utilizador da instituição A não acede a dados, relatórios, anexos ou configurações da instituição B por ID directo ou exportação.
- Perfis sintéticos são claramente identificados em dados de teste e nunca confundidos com registos reais.

## 8. Decisões em aberto e passagem seguinte

1. Quais nomes e perfis são úteis para comunicação, sem os tratar como classificação oficial?
2. Quais fluxos fazem parte do núcleo comum e quais variam de forma que exige outro módulo?
3. Quem representa cada perfil na revisão e quais evidências/documentos podem ser partilhados?
4. Como separar configuração global segura, parâmetros institucionais e decisões clínicas/financeiras locais?
5. Que módulo deve formar a primeira fatia demonstrável, com cenários sintéticos e testes de acessibilidade/baixa conectividade?
6. Que critérios legais e de segurança são bloqueadores para qualquer código que trate dados reais?

**Próximo gate:** rever esta matriz com mais profissionais, em especial cuidados primários rurais e unidades de referência/especialidade; observar a divergência de fila/cadastro; fechar limites do núcleo comum e seleccionar os primeiros fluxos de protótipo. A instituição-piloto real continua a ser seleccionada só antes de P5.

## 9. Documentos relacionados

- [Perfis institucionais e configuração para Angola](11-perfis-e-configuracao-angola.md)
- [Respostas propostas à descoberta P0](10-respostas-propostas-p0.md)
- [Matriz de descoberta e validação](09-matriz-de-descoberta-e-validacao.md)
- [Perfis funcionais e fluxos propostos](14-perfis-funcionais-e-fluxos-propostos.md)
- [Plano de fases e critérios de aceitação](06-plano-de-fases-e-aceitacao.md)
