# Plano de fases e critérios de aceitação

**Estado:** proposta v0.1. A sequência e âmbito são hipóteses de planeamento; datas e estimativas dependem da descoberta, equipa e orçamento. Nenhuma fase se considera concluída apenas por código estar pronto.

## 1. Forma de entrega

- Entregar fatias verticais pequenas: interface, regras, autorização, auditoria, persistência, testes, formação e operação juntas.
- Demonstrar a utilizadores reais ao fim de cada iteração; recolher achados e alterar o desenho antes de ampliar o âmbito.
- Definir dono de produto, responsável clínico e dono operacional para cada módulo.
- Usar ambientes separados de desenvolvimento, teste/formação e produção; nunca copiar dados identificáveis reais para ambientes não autorizados.
- Uma funcionalidade com risco clínico, financeiro ou de privacidade não passa a produção sem revisão do perfil responsável e plano de reversão.
- Instalação piloto deve começar com funcionalidades habilitadas por configuração, instruções de contingência e suporte nomeado.

## 2. Fases

### P0 — Descoberta, governação e validação do problema (**actual; perfis configuráveis, sem local-piloto seleccionado**)

**Objectivo:** compreender variações entre unidades sanitárias e definir um núcleo configurável sem o prender a uma instituição específica; identificar quem valida regras, dados, segurança e operação. A ausência de um local-piloto não bloqueia desenho e protótipos, mas limita o que se pode afirmar como validado.

**Actividades**
- Nomear patrocinador, dono do produto, responsáveis clínico, administrativo, privacidade, segurança e tecnologia.
- Entrevistar/observar recepção, triagem, médicos, enfermagem, laboratório, farmácia, caixa, gestão, TI e pacientes/representantes quando autorizado.
- Mapear percursos normal, urgente, pediátrico, sem documento, pagamento pendente, falha de rede, resultado crítico e transferência.
- Inventariar software actual, formulários, dados duplicados, equipamentos, energia, LAN/Internet e competência de suporte.
- Recolher requisitos legais, retenção, acesso, consentimento/fundamento, fiscalidade, relatórios nacionais e integração.
- Medir tarefas/tempos e documentar excepções, volume e horários de pico.

**Entregáveis:** mapa de processos AS-IS/TO-BE por perfil; personas/tarefas; matriz de requisitos priorizada; mapa de dados; riscos; inventário de sistemas; perfis de referência e dimensões configuráveis; decisões confirmadas/por resolver; plano de validação; definições dos indicadores que serão medidos numa futura instalação. A escolha de uma instituição-piloto fica para P5.

**Saída / gate:** representantes dos serviços/contextos confirmam os fluxos quando houver acesso; direcção do produto aprova o âmbito configurável; assessoria identifica/resolve ou bloqueia temas legais; TI avalia viabilidade por perfil. Não é necessário escolher um hospital agora. Se faltar evidência de campo, marcar a baseline como documental/hipótese e não aprovar regras clínicas/fiscais para produção. O gate permite avançar com protótipos; não autoriza go-live nem tratamento de dados reais.

### P1 — Desenho de produto, arquitectura e protótipo

**Objectivo:** validar interfaces, linguagem, estados e regras antes de codificar fluxos críticos.

**Actividades:** usar os [relatos anonimizados de sete profissionais](14-perfis-funcionais-e-fluxos-propostos.md) como evidência inicial para protótipos navegáveis de cadastro/duplicados, fila/triagem, consulta, resultados, dispensa e caixa; internamento pode ser prototipado em cenário separado. Triangular a divergência entre fila e cadastro, procurar representação adicional de cuidados primários rurais e unidades de referência/especialidade, e testar tarefas por função/perfil sem presumir uma instituição-piloto; especificar estados/transições; matriz de permissões; modelo lógico; contratos REST/OpenAPI iniciais; modelo de ameaça; estratégia de migração/contingência; protótipo de impressão e códigos de barras. Os relatos não equivalem a consenso, aprovação institucional ou validação nacional.

**Entregáveis:** protótipo testado com representantes sempre que houver acesso; matriz de variação/configuração; requisitos de aceitação; arquitectura e ADRs revistos; plano de testes clínicos/operacionais; estratégia de implantação e custo por perfil.

**Saída / gate:** tarefas críticas são compreendidas por representantes utilizadores; equipa clínica aprova estados e linguagem; segurança/privacidade aprova desenho preliminar; versão e componentes foram verificados quanto a suporte/licenças. Se não houver representantes disponíveis, o protótipo permanece hipótese e essa lacuna deve bloquear aprovação clínica e produção.

### P2 — Fundação técnica, dados e segurança

**Objectivo:** criar uma plataforma mínima de desenvolvimento e operação segura, antes de acrescentar funcionalidades clínicas.

**Âmbito sugerido:** repositório organizado; Java/Spring Boot; Angular; PostgreSQL e migrações; pipeline CI; qualidade de código; ambientes; identidade OIDC local; instituição/unidades; perfis-base/configuração institucional versionada por escopo; utilizadores/funções/permissões; sessão; auditoria; segredos; logs sem PHI; cópias/restauro; health checks; métricas; documentação de operação.

**Aceitação:** teste de autorização negativa por função e isolamento institucional; configuração pode ser comparada, aprovada, promovida e revertida; alteração local não enfraquece invariantes; restauração demonstrada; nenhuma chave em Git; migrações repetíveis; auditoria verificável; imagem/containers fixados e digitalizados; sistema inicia/autentica sem Internet pública; criação/desactivação de utilizador testada.

### P3 — Atendimento ambulatório essencial

**Objectivo:** tornar possível uma consulta ambulatória rastreável, configurável para diferentes tipos de instituição, desde o cadastro à nota clínica, sem bloquear atendimento urgente.

**Âmbito sugerido:** cadastro/pesquisa de paciente; alerta de duplicados; agenda básica; chegada/fila; triagem e reavaliação; encontro clínico; história autorizada; diagnóstico; nota assinada/adenda; encaminhamento; prescrição e pedido de exames em estado de requisição; seguimento; audit trail. Módulos e relações organizacionais devem poder variar por configuração, sem forks de código.

**Testes de aceitação principais:** dois recepcionistas não criam silenciosamente dois processos quando pesquisam o mesmo identificador; permissões limitam notas; triagem guarda versão de protocolo, autor e hora; nota assinada não é sobrescrita; prescrição pertence ao paciente/encontro correcto; urgência nunca aguarda pagamento; conflito de agenda é rejeitado mesmo com duas reservas concorrentes; os mesmos invariantes de segurança passam em perfis sintéticos de unidade pequena, ambulatório e hospital com vários serviços.

### P4 — Laboratório/imagiologia, farmácia/stock e caixa

**Objectivo:** ligar pedidos e tratamento a resultados, dispensa e reconciliação financeira.

**Entrega incremental:** primeiro pedidos, amostras e resultados de exames prioritários; depois catálogo/lotes/movimentos e dispensa; por fim preços, pagamentos, recibos, caixa e reconciliação. A ordem pode variar conforme a unidade e integração necessária.

**Testes de aceitação:** resultado em rascunho não aparece como validado; resultado crítico fica numa lista de seguimento até confirmação segundo protocolo; amostra é rastreável; lote expirado não pode ser dispensado; duas dispensas concorrentes não excedem stock; ajuste exige motivo e autoria; pagamento repetido com a mesma chave idempotente não duplica; estorno cria movimento compensatório; caixa fecha com diferenças explícitas; falha de caixa não suspende cuidado urgente.

### P5 — Piloto controlado numa instituição voluntária

**Objectivo:** depois de existir uma instituição participante, verificar configuração local, fluxo real, segurança, suporte e recuperação num âmbito limitado. O local ainda não está seleccionado; perfis sintéticos, entrevistas de P0/P1 e uma demonstração a uma clínica prospectiva (por exemplo, a CubaMedi, se a apresentação se concretizar) não substituem este piloto antes da produção.

**Actividades:** configurar catálogo/protocolos; migrar apenas dados autorizados e necessários; limpar duplicados com responsáveis; formar perfis por tarefa; correr simulação e operação paralela; abrir canal de suporte; medir erros, tempos e dúvidas; testar procedimentos de falha LAN/energia/servidor; fazer restauro com equipa local; recolher feedback semanal.

**Condições de entrada:** utilizadores identificados; dispositivo e rede testados; dados e permissões validados; backups e suporte demonstrados; procedimento em papel definido; contacto para incidentes e critérios de suspensão definidos.

**Saída:** reconciliação de registos entre papel e sistema; incidentes críticos resolvidos; utilizadores aprovam tarefas essenciais; relatório de lições e plano de expansão. Parar ou reverter se houver risco de paciente, fuga de dados ou perda de integridade não mitigada.

### P6 — Internamento e módulos clínicos avançados

**Âmbito potencial:** disponibilidade de camas/quartos, admissão e elegibilidade; transferência com confirmação; evolução e cuidados; administração de medicamentos; alta e resumo; óbito/documentação segundo política; urgência avançada; maternidade, vacinação, bloco, sangue e morgue por projecto e validação próprios.

**Aceitação:** uma cama não é atribuída a dois pacientes; ocupação, limpeza e libertação têm estados distintos; transferência não perde responsabilidade de equipa; cuidados e medicamentos mantêm autoria/hora; alta fecha tarefas pendentes e gera documentos autorizados; cenários de óbito/sangue/cirurgia têm revisão clínica e operacional especializada antes de uso.

### P7 — Relatórios, integrações e expansão multiunidade

**Âmbito potencial:** indicadores e exportações autorizadas; integração agregada com DHIS2; FHIR/HL7 conforme sistemas parceiros; seguradoras e pagamentos; adaptador de equipamento/laboratório; sincronização controlada entre locais.

**Aceitação:** cada fluxo tem contrato/versionamento, base legal, owner, minimização, reconciliação, idempotência, monitorização e teste de falha; dados agregados são confrontados com fonte; dados individuais não são enviados por defeito em relatórios de saúde pública.

**Sincronização offline:** projecto separado com protótipo e testes de conflito antes de produção. Deve demonstrar operação idempotente, fila de pendências, integridade de eventos, mapeamento de identidade, separação de instituições, recuperação de conflito humano e sincronização após períodos longos sem ligação. Não fazer multi-master por cópia directa de base de dados.

### P8 — Expansão e operação contínua

Replicar por unidade de forma controlada, com configuração, formação, conectividade, suporte, cópias, indicadores de qualidade e responsabilidades locais. Rever capacidade/arquitectura à luz de métricas; extrair serviços ou introduzir infraestrutura adicional apenas quando houver justificação operacional documentada.

## 3. Definição de pronto (DoD) para qualquer funcionalidade

- Critérios de aceitação aprovados pelo dono funcional e, quando necessário, pelo responsável clínico.
- Autorização do lado servidor e testes de acesso permitido/negado.
- Validação de entrada, erros compreensíveis, estados vazios, concorrência e repetição.
- Auditoria de acções sensíveis; registo técnico sem valores de saúde, tokens ou documentos civis.
- Testes unitários, integração com PostgreSQL, API, UI e regressão dos fluxos relacionados.
- Migração de esquema e plano de compatibilidade/rollback revistos.
- Textos, datas, moeda, impressão e acessibilidade testados em Português de Angola.
- Telemetria sem PHI, instrução de suporte, manual/ajuda e formação preparados.
- Revisão de segurança (dependências, segredos, autorização, exposição de anexos, abuso de pesquisa/exportação).
- Backup e restauro abrangem novos dados; retention e purge/anonymization são definidos.
- Aprovação funcional e registo da versão entregue.

## 4. Estratégia de testes

| Camada | O que cobre | Exemplos |
|---|---|---|
| Unitário de domínio | Regras sem infraestrutura | Transições de atendimento; cálculo de saldo; elegibilidade de lote; validade de prescrição. |
| Integração | Spring + PostgreSQL + migrações | Concorrência de stock/camas/agendas; atomicidade; filtros de instituição. |
| Contrato API | OpenAPI e permissões | DTOs, erros, versões, idempotência, acesso negado e paginação. |
| UI ponta a ponta | Tarefa real por perfil | Recepção até consulta; pedido até resultado; prescrição até dispensa; caixa/fecho. |
| Acessibilidade automatizada (componente) | Regras axe-core seleccionadas na árvore DOM/ARIA | Scan jsdom dos ecrãs e diálogos da demonstração; contraste não é verificável neste ambiente. Completar com browser real, teclado, leitores de ecrã e utilizadores representativos antes de alegar conformidade. |
| Segurança | Abuso e isolamento | IDOR, enumeração de paciente, escalada de privilégios, CSRF, sessão, exportações e anexos. |
| Desempenho | Volume medido | Pesquisas comuns, concorrência em pico, relatórios e fila de integrações. |
| Operação | Ambiente e recuperação | WAN desligada, reinício, falha de disco, backup, restauro e contingência em papel. |
| Usabilidade | Eficácia/erro de tarefa | Tarefas observadas com utilizadores; campos, termos, atalhos, impressão e uso em ecrã pequeno. |
| Segurança clínica | Fluxos perigosos | Paciente errado, alergia, resultado crítico, dupla dispensa, urgência com saldo em dívida. |

Usar dados sintéticos em desenvolvimento e teste. Testes de carga devem usar ambiente representativo, sem dados reais.

## 5. Critérios de go-live (mínimos)

1. Donos funcionais, clínicos e operacionais aprovam âmbito e protocolos configurados.
2. Revisão jurídica/regulatória e de privacidade documenta obrigações, pendências e medidas.
3. Utilizadores têm contas individuais, perfis mínimos e formação concluída.
4. Testes de acesso por função, isolamento institucional e trilho de auditoria aprovados.
5. Backup automatizado, cópia protegida fora do servidor e restauro testado; objectivos RPO/RTO aprovados.
6. Sala/servidor, rede local, energia/UPS, impressoras e contingência foram exercitados.
7. Plano de suporte, escalonamento clínico, incidentes de segurança e suspensão/reversão está publicado.
8. Catálogos, preços, stock inicial, protocolos e referências foram validados pelos donos.
9. Migração reconciliada e autorizada; dados não migrados têm destino e acesso definidos.
10. Indicadores para avaliar o piloto e data de revisão estão definidos.

## 6. Riscos e respostas

| Risco | Efeito | Mitigação / sinal de alerta |
|---|---|---|
| Desenho baseado apenas em pressupostos | Sistema não encaixa no trabalho e é contornado | Descoberta e protótipos observados; volume alto de passos fora do sistema é sinal de revisão. |
| Falha de energia/LAN/servidor | Atendimento interrompido ou registo perdido | UPS, capacidade local, backup, plano em papel, restauro e simulações. |
| Duplicados ou paciente errado | Risco clínico e perda de continuidade | Pesquisa antes de criar, confirmação de identidade, fila de revisão; nenhuma fusão automática. |
| Autorização excessiva | Exposição de dados de saúde | RBAC/escopo, testes negativos, revisão de acessos e break-glass detectável. |
| Erro de stock/preços/caixa | Perda financeira, falta/dispensa errada | Movimentos imutáveis, aprovação, inventário reconciliado, segregação de funções. |
| Conflito de sincronização | História inconsistente entre locais | Adiar sync; contratos idempotentes; nunca resolver conflito clínico silenciosamente. |
| Integração externa indisponível | Fila presa ou operação bloqueada | Integrações assíncronas e opcionais; nenhuma dependência externa no atendimento local. |
| Mudança de requisitos legais | Re-trabalho ou operação não conforme | Revisão local antes do piloto; registar data/versão das regras e consulta jurídica. |
| Dependência de fornecedor | Custos e suporte difíceis | Preferir padrões documentados, exportação testada e plano de actualização. |
| Formação insuficiente | Contornos, dados errados e rejeição | Formação por função, supervisores locais, suporte e observação pós-go-live. |

## 7. Aprovações e controlo de alterações

Manter uma lista de aprovações por fase: pessoa/função, artefacto/revisão, data, condições e pendências. Alterações de escopo devem indicar problema, risco, impacto em segurança/privacidade/clinica, custo/ordem e critério de aceitação. Este registo de Git acompanha as alterações documentais, mas não substitui aprovação institucional.
