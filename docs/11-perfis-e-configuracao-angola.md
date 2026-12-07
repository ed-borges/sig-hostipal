# Perfis institucionais e configuração para Angola

**Estado:** proposta de produto/configuração v0.1.
**Decisão de contexto:** não há uma clínica ou hospital específico seleccionado. O SIG-Hospitalar deve ser concebido como produto reutilizável e configurável, não como implementação hard-coded para uma unidade.
**Limite importante:** os perfis abaixo são arquétipos de desenho e teste, não uma classificação oficial das instituições angolanas nem prova de que os seus fluxos foram validados.

## 1. Objectivo

Acomodar variação entre postos/centros de saúde, clínicas, hospitais gerais e hospitais de referência ou especializados, e entre instituições públicas, privadas e outras, sem criar um produto diferente para cada uma. O núcleo mantém regras de segurança e integridade comuns; menus, módulos, catálogos, fluxos e parâmetros institucionais são activados por configuração aprovada.

A expressão “adaptado a Angola” deve significar que o produto considera contextos de conectividade, energia, organização, recursos humanos, documentação, moeda, idiomas, operação e integração locais — **não** que uma única configuração, protocolo, lei ou processo seja presumido igual para todas as instituições.

## 2. Dimensões de configuração (independentes entre si)

Não codificar um único organograma rígido nem inferir serviço a partir de propriedade pública/privada. Cada instalação pode ser descrita por dimensões que se combinam:

| Dimensão | Valores/exemplos a configurar | Nota de desenho |
|---|---|---|
| Tipo de operador | Público, privado, filantrópico/confessional, empresarial ou outro valor aprovado | É dimensão administrativa, não define automaticamente nível de cuidado ou protocolo clínico. |
| Perfil de serviços | Cuidados primários, consulta externa, urgência, hospital geral, referência/especialidade, maternidade, vacinação e outros | Rótulos são arquétipos funcionais; confirmar nomenclatura oficial com a entidade competente. |
| Instalações | Hospital, clínica, centro, posto, edifício, anexo, unidade móvel | Hierarquia e relações podem variar; suportar local físico e unidade funcional separadamente. |
| Capacidade e volume | Camas, salas, profissionais, pacientes/dia, turnos, picos e serviços disponíveis | Dimensionamento e SLO baseiam-se em medidas, não em nome do perfil. |
| Maturidade digital | Papel, aplicações independentes, sistemas integrados, equipamentos ligados | Permite implantação gradual, migração e coexistência; não pressupõe que tudo esteja digitalizado. |
| Conectividade/energia | Internet estável/intermitente/ausente, LAN, servidor local, UPS/gerador e períodos de corte | Descrever WAN, LAN, energia e disponibilidade do servidor separadamente. |
| Modelo financeiro | Particular, seguro/acordo, pagamento público, isenções e outras regras autorizadas | Preços, impostos e documentos fiscais exigem validação jurídica/fiscal específica. |
| Complexidade organizacional | Equipa pequena com funções acumuladas até direcções, departamentos e múltiplas especialidades | Papéis e controlos compensatórios são configuráveis sem enfraquecer mínimos de segurança. |
| Idioma e apresentação | Português como base; termos locais aprovados, idiomas adicionais quando demonstrados | Localização de interface não altera significado clínico nem base legal. |
| Integrações | LIS, RIS/PACS, facturação, identidade, pagamentos, DHIS2 e outras | Só habilitar com contrato, autorização, versão e plano de falha/reconciliação. |

## 3. Arquétipos de referência para desenho e testes

Os arquétipos servem para perguntar “o mesmo núcleo funciona em contextos diferentes?”. Não são clientes reais, estatística do sector nem definição legal de categorias hospitalares. Nomes e fronteiras devem ser revistos com profissionais e documentação institucional.

### A. Unidade de cuidados primários / pequena unidade

Configuração de referência possível: posto/centro de saúde, unidade materno-infantil ou clínica de pequeno porte. Pode ter recepção simples, consulta, enfermagem, vacinação ou farmácia básica; laboratório, internamento e imagiologia podem não existir. Pode haver poucos utilizadores, funções acumuladas, equipamento limitado, papel e conectividade externa fraca.

**Teste de adaptabilidade:** activar só os módulos necessários; permitir cadastro/consulta/triagem conforme protocolo aprovado; não obrigar gestão de cama, LIS, imagens ou caixa fiscal quando a unidade não os tem. O fluxo local deve continuar disponível se a WAN falhar, desde que LAN/servidor/IdP locais estejam operacionais.

### B. Clínica ou centro médico ambulatório

Configuração possível, pública ou privada, com agenda, várias especialidades, enfermagem, caixa e farmácia; laboratório/imagiologia podem ser internos ou contratados externamente. Pode ter acordos/seguros, mas esses não são presumidos.

**Teste de adaptabilidade:** agenda por profissional/sala, encaixes e consulta; pedidos externos com estado rastreável; políticas de preços e pagamentos parametrizadas e não misturadas com estados clínicos.

### C. Hospital geral / municipal / provincial (rótulos a confirmar)

Configuração de referência com urgência, consultas externas, várias especialidades, laboratório, imagiologia, farmácia, internamento e várias equipas/turnos; alguns serviços podem ser próprios ou externos.

**Teste de adaptabilidade:** múltiplas unidades e departamentos; fila e triagem; cama/admissão/transferência; pedidos com validação; funções distribuídas; relatórios por serviço; contingência local. A configuração real não é deduzida apenas pelo nome “hospital geral”.

### D. Hospital de referência ou unidade especializada

Configuração possível com alto volume, serviços especializados, encaminhamentos, equipas multidisciplinares e maior diversidade de sistemas/equipamentos; pode exigir bloco, cuidados intensivos, banco de sangue, maternidade, PACS/RIS ou integrações específicas.

**Teste de adaptabilidade:** expansão por módulos e recursos; integração por adaptadores; escalabilidade medida; workflows especializados aprovados separadamente. Não activar módulos de alto risco só porque estão disponíveis no produto.

## 4. Perfis como pacotes de configuração, não forks de código

Cada perfil pode ser uma **base de configuração** aplicada a uma instalação e refinada pela instituição. Não cria um binário, tabela clínica ou código separado por cliente.

### Herança proposta

```text
Base do produto (limites de segurança e tipos de dados)
  └── Perfil de referência (valores sugeridos, nenhum protocolo/legal hard-coded)
       └── Configuração da instituição
            └── Configuração da instalação
                 └── Configuração do serviço/departamento (quando aplicável)
```

A herança exacta e os níveis de override precisam de especificação técnica. Como regra, configuração específica não pode diminuir uma salvaguarda obrigatória, remover trilho, apagar autoria ou conceder acesso fora da instituição. Uma alteração local tem dono, âmbito, motivo, aprovador, versão, vigência e histórico. Configuração clínica/financeira não é alterada por administrador técnico sem aprovação do responsável competente.

### Categorias configuráveis

- Organização, instalações, departamentos/serviços, especialidades, recursos, camas, turnos e centros de custo.
- Utilizadores, funções, permissões, escopos, substituições temporárias e segregação de funções.
- Módulos disponíveis por instituição/instalação/serviço; desligar a UI não apaga dados, tarefas ou obrigações abertas.
- Protocolos clínicos, formulários por especialidade, categorias de triagem, sinais/unidades, regras de reavaliação e escalada, sempre versionados e aprovados.
- Catálogos de diagnóstico, procedimentos, serviços, exames, amostras, medicamentos, lotes e unidades de medida, com terminologia/origem/versão.
- Agendas, duração, disponibilidade, salas/equipamento, regras de encaixe, lista de espera e cancelamento.
- Preços, pagadores, meios de pagamento, isenções, números de documentos e integração fiscal, apenas após validação local.
- Impressos, cartões, etiquetas, códigos e modelos de recibo/documento, sem PHI desnecessária e com versão institucional.
- Idioma, termos aprovados, fuso horário (base `Africa/Luanda`, ajustável por instituição se necessário), moeda/formatação e endereço.
- Retenção, aviso/finalidade, fundamento legal, exportação e regras de acesso conforme parecer aprovado.
- Perfil de operação: local, conectividade a sistemas externos, janelas de sincronização, limites de anexos, impressão e comportamento durante falhas.
- Relatórios e mapeamentos de indicadores autorizados, sem assumir um dicionário nacional único até obter especificação oficial.

**Não configurar por simples tabela** lógica clínica arbitrária, código executável, política de segurança que enfraqueça o produto ou regra fiscal não confirmada. Mudanças de domínio significativas passam por ADR, revisão e testes.

## 5. Configuração segura e rastreável

Toda configuração tem, no mínimo:

- `config_key`, valor tipado/validado e escopo (produto, instituição, instalação, serviço);
- versão, estado (rascunho/aprovada/vigente/retirada), `effective_from/effective_to`;
- autor, aprovador, motivo, data/hora e referência documental;
- dependências e validações antes de publicar;
- diff legível entre versões, export/backup e mecanismo de rollback;
- teste em ambiente de formação antes da promoção a produção;
- auditoria de leitura/alteração de parâmetros sensíveis.

Mudança em protocolo ou preço não altera retroactivamente episódios/documentos antigos: cada registo guarda a versão que utilizou. Desactivar um serviço não apaga agenda, pedidos, pacientes, movimentos ou dados de auditoria históricos.

## 6. Fronteiras entre instituição, instalação e paciente

- O produto deve suportar configuração institucional ampla; os dados assistenciais permanecem isolados por instituição segundo a implantação aprovada.
- Instalação dedicada por instituição é a opção inicial mais simples. Uma implantação partilhada/SaaS multi-instituição exige `institution_id` invariável, autorização por recurso, testes de isolamento, estratégia de RLS/segregação de chaves e backups; não decorre automaticamente da existência de perfis configuráveis.
- Número interno de processo é único no escopo definido pela instituição; não se promete um número nacional de paciente nem pesquisa entre instituições.
- Partilha/identidade entre instalações da mesma instituição ou entre instituições só ocorre mediante acordo, finalidade/base legal, controlo de acesso e contrato de integração; fusão de pacientes continua sujeita a curadoria humana.
- Utilizadores com papéis de suporte/plataforma não obtêm acesso clínico por serem administradores técnicos.

## 7. Conectividade e implantação como perfil explícito

O produto não deve chamar todos os cenários “offline”. Configurar e testar separadamente:

1. **WAN sem acesso; LAN e servidores locais disponíveis:** aplicação e autenticação local continuam; integração externa fica pendente.
2. **LAN indisponível; servidor local activo:** posto não alcança serviço; seguir contingência da unidade, salvo rede alternativa aprovada.
3. **Energia/servidor indisponível:** sistema pode parar; UPS, redundância, papel, restauração e reconciliação precisam de plano.
4. **Vários locais sem ligação entre si:** cada local pode operar isoladamente se houver nó local aprovado; sincronização posterior não pode usar replicação automática sem tratamento de conflitos.

Criar testes sintéticos para cada perfil e demonstrar a condição exacta de continuidade. Cache Angular não é modo seguro de prontuário offline e não é plano de disaster recovery.

## 8. Validação sem hospital seleccionado

A inexistência de unidade-piloto **não impede** desenhar um produto configurável nem prototipar fluxos. Impede, contudo, afirmar que o produto foi validado no contexto real, adoptar um protocolo local, calcular dimensionamento final, migrar dados ou fazer go-live.

### Estratégia de descoberta

- Validar as dimensões de variação e os arquétipos com profissionais de diferentes perfis/tipos de unidade, através de entrevistas, revisão de formulários anonimizados e workshops, quando houver acesso e autorização.
- Se não houver acesso directo, usar as respostas fornecidas como hipóteses e indicar explicitamente lacunas; não as converter em “prática nacional”.
- Usar fixtures e dados sintéticos para exercícios de mesa: unidade pequena sem laboratório, clínica ambulatória com farmácia, hospital geral com urgência/internamento e unidade de referência com integrações.
- Fazer protótipos e testes de tarefa com representantes de cada perfil antes de fixar a navegação.
- Manter um registo de diferenças e regras comuns. Regra comum exige evidência em mais de um contexto ou aprovação competente; variação fica como configuração/decisão local quando apropriado.
- Escolher uma instituição real voluntária **mais tarde, na Fase P5**, para teste de instalação, operação paralela, segurança, suporte e recuperação antes de qualquer produção.

### Matriz mínima de cobertura de testes

| Cenário sintético | Serviços habilitados | Limitação simulada | Resultado a demonstrar |
|---|---|---|---|
| Unidade pequena | Cadastro, consulta, enfermagem/triagem conforme protocolo, talvez farmácia | Poucos utilizadores, internet instável, equipa com funções acumuladas | Configuração simples, privilégio mínimo e fluxo assistencial sem módulos inexistentes. |
| Clínica ambulatória | Agenda, especialidades, caixa, farmácia; laboratório opcional | Pagamentos/acordos configurados localmente | Agenda sem conflitos, atendimento ponta a ponta e estados financeiros separados. |
| Hospital geral | Urgência, especialidades, laboratório, farmácia, internamento | Múltiplos departamentos, turnos e maior concorrência | Isolamento de filas, camas, resultados, prescrição e responsabilidades. |
| Referência/especializado | Serviços de alta complexidade e integrações seleccionadas | Alto volume, anexos/equipamentos e indisponibilidade externa | Adaptadores, escalabilidade medida, proveniência e falha externa sem perda local. |

Todos são dados e cenários inventados para teste; não representam organizações ou protocolos reais.

## 9. Riscos da abordagem genérica

| Risco | Resposta proposta |
|---|---|
| “Configuração para todos” torna-se produto complexo e pouco usável | Core comum pequeno; módulos opcionais; perfis de arranque; teste de tarefa por archetype; evitar configuração que não tenha dono. |
| Confundir perfil genérico com norma nacional | Rotular perfis como referência; fonte oficial e aprovação para qualquer taxonomia/regra. |
| Sem instituição, regras locais são inventadas | Manter hipóteses abertas; entrevistas multi-perfil; bloquear produção clínica/fiscal quando faltar validação. |
| Personalização por cliente cria forks difíceis de manter | Configuração versionada limitada; extensões passam por ADR e contrato; não permitir scripts arbitrários. |
| Configuração errada afecta cuidado/finanças | Aprovação funcional/clínica, ambiente de teste, diff, rollback, trilho e regra de vigência. |
| Adopção numa instituição exige migração/integração diferente | Adaptadores e ETL separados; diagnóstico local antes de activar. |
| Arquitectura multi-instituição expõe dados | Separação dedicada por defeito; RLS/tenant isolation e testes de fuga antes de SaaS partilhado. |

## 10. Critérios de sucesso da adaptabilidade

Antes de declarar o produto adaptável, demonstrar em testes com perfis sintéticos e utilizadores convidados:

- Activar/desactivar módulos por configuração sem alterar código nem apagar dados.
- Reconfigurar estrutura de serviços/recursos sem assumir uma árvore institucional universal.
- Manter o mesmo fluxo de paciente e invariantes de segurança nos perfis diferentes.
- Configurar protocolo/catálogos locais com versão, aprovador e vigência, sem usar regras clínicas padrão não aprovadas.
- Operar localmente sem WAN quando topologia local estiver operacional e pôr integrações externas em estado pendente/repetível.
- Provar isolamento entre instituições nos testes de API, relatórios, ficheiros e auditoria.
- Exportar configuração (sem dados clínicos/segredos) para revisão e reconstruir ambiente de teste de forma controlada.
- Distinguir claramente perfil de referência, configuração aprovada e requisito validado no terreno.

**Decisão pendente:** após receber validação suficiente de stakeholders e documentação oficial, aprovar o conjunto inicial de perfis de configuração e os serviços do MVP. Não seleccionar uma instituição por conveniência se ela não representa ou não autoriza o contexto necessário.

A primeira decomposição de capacidades por arquétipo está em [Matriz de capacidades por perfil institucional](12-matriz-de-capacidades-por-perfil.md); as duas peças devem ser revistas em conjunto.
