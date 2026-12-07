# Plano de demonstração — CubaMedi

**Estado:** proposta de preparação; a apresentação ainda não aconteceu.
**Origem da indicação:** o proponente informa que a CubaMedi é uma clínica e pretende apresentar-lhe o SIG-Hospitalar quando houver uma versão demonstrável.
**Relação institucional:** não confirmada. Este registo não significa parceria, autorização, validação de requisitos, contratação nem selecção da CubaMedi como piloto.

## 1. Finalidade

Preparar uma demonstração do produto para uma clínica, usando o perfil sintético **P-B — ambulatório/clínica** da [matriz de capacidades](12-matriz-de-capacidades-por-perfil.md). O objectivo é explicar a visão, mostrar percursos configuráveis e recolher perguntas/feedback, não afirmar que o sistema já corresponde ao fluxo da CubaMedi.

Até receber informação autorizada da clínica, não se presume que tenha laboratório, imagiologia, internamento, farmácia, caixa, seguros, protocolos, sistemas ou conectividade específicos. A única descrição institucional registada é a fornecida pelo proponente: “é uma clínica”.

## 2. Limites e salvaguardas

- A demonstração não é implantação, piloto clínico, prova de conformidade legal, certificação fiscal, nem confirmação de adequação ao fluxo da clínica.
- Usar ambiente isolado de demonstração e apenas dados integralmente sintéticos. Não pedir, importar, fotografar, projectar ou guardar dados reais de pacientes, documentos de identificação, receitas, contactos, relatórios ou credenciais da CubaMedi.
- Identificar a aplicação e todos os impressos/ecrãs como **DEMONSTRAÇÃO — DADOS FICTÍCIOS**. Usar nomes, números, resultados, prescrições, preços e lotes inventados; confirmar que não correspondem a pessoas reais antes da apresentação.
- Não usar logótipo, fotografias, lista de funcionários, cores de marca ou capturas do sistema da CubaMedi sem autorização expressa. Não apresentar a clínica como cliente/parceiro.
- Não ligar a demonstração a sistemas reais, redes internas, equipamentos, gateways de pagamento, AGT, DHIS2, LIS/PACS ou contas externas. Não criar utilizadores da instituição.
- Recibos, facturas, resultados, triagens e prescrições do cenário são mock/sintéticos. Não os apresentar como documento fiscal, resultado clínico ou orientação médica válida.
- Demonstrar triagem apenas como fluxo configurável e explicitamente fictício; não recomendar prioridade, diagnóstico, terapêutica, limiar ou protocolo para uso real.
- Não recolher áudio/vídeo nem dados pessoais dos participantes sem autorização separada. Feedback pode ser anotado sem nomes e confirmado pelos participantes.
- Não afirmar conformidade com legislação angolana, APD, AGT ou normas do sector. As fontes e os requisitos permanecem sujeitos a validação oficial e assessoria local.

## 3. Escopo sugerido da apresentação

### Percurso principal — núcleo ambulatório

1. Login de demonstração e selecção de contexto fictício.
2. Pesquisa de paciente fictício antes de criar novo processo; mostrar ID interno e candidato a duplicado sem fusão automática.
3. Marcação ou chegada espontânea; criação de episódio e fila com dados mínimos.
4. Triagem somente num cenário fictício, com aviso de que o protocolo não está aprovado para a CubaMedi.
5. Consulta de demonstração com história sintética, rascunho de nota, diagnóstico fictício, plano e finalização/adenda simulada.
6. Pedido de exame e encaminhamento com estado; resultado sintético separado entre rascunho e validado.
7. Prescrição fictícia e dispensa de um lote demo, se o módulo estiver implementado e testado; demonstrar que o lote e movimento são rastreáveis.
8. Registo de pagamento simulado/caixa em modo demo, se o módulo estiver implementado; indicar que nenhum documento fiscal é emitido.
9. Mostrar auditoria de alterações e consulta de registos sem expor conteúdo além do necessário.

### Módulos opcionais

Mostrar laboratório, farmácia, caixa ou internamento apenas se a fatia correspondente estiver realmente implementada e aprovada para demonstração. Caso contrário, apresentar um mockup/protótipo rotulado como tal, sem sugerir que já funciona. A apresentação não precisa cobrir todos os módulos do SIG-Hospitalar numa única sessão.

## 4. Roteiro de reunião (45–60 minutos)

| Tempo | Actividade | Resultado desejado |
|---|---|---|
| 0–5 min | Apresentação, objectivo e limites | Confirmar que é demonstração conceptual com dados fictícios, sem compromisso ou validação clínica. |
| 5–10 min | Contexto do produto e perfis configuráveis | Explicar que clínica, hospital geral e unidade pequena podem ter módulos diferentes; a configuração da CubaMedi ainda não é conhecida. |
| 10–25 min | Percurso recepção → chegada/fila → consulta | Recolher observações sobre tarefas, campos, excepções e permissões, sem pedir dados de pacientes. |
| 25–35 min | Triagem/pedidos/resultado ou módulo disponível | Mostrar apenas fluxos seguros e implementados; perguntar que partes não correspondem à prática da clínica. |
| 35–42 min | Farmácia/caixa ou alternativa de protótipo | Clarificar que lotes, preços, impostos e documentos são fictícios e exigem configuração/validação local. |
| 42–55 min | Feedback por função | Identificar necessidades, riscos, serviços existentes, prioridades e responsáveis para validação posterior. |
| 55–60 min | Próximos passos e encerramento | Pedir autorização separada se houver interesse em entrevistas, protótipo dedicado ou futuro piloto; nenhuma decisão fica implícita. |

Reduzir ou adaptar a agenda conforme disponibilidade dos profissionais. Não interromper atendimento para completar o roteiro; atendimento clínico tem prioridade.

## 5. Perguntas de feedback para a CubaMedi

Perguntar sobre o processo sem solicitar dados identificáveis:

- Que serviços existem na clínica e quais são próprios, externos ou não oferecidos?
- Como decorre uma consulta comum, desde a chegada até ao seguimento? E como difere uma urgência?
- Como se identifica um paciente que não tem documento ou cujo cadastro não é encontrado?
- Que informação é recolhida na recepção, triagem e consulta? O que não deve ser visto por cada função?
- Como funcionam agenda, encaixes, filas, cancelamentos e faltas?
- Que exames, laboratório, imagiologia, farmácia e stock existem? Que sistemas ou livros são usados?
- Como são registados pagamentos, seguros/acordos, isenções, recibos e fecho de caixa? Há software fiscal existente que deve permanecer como sistema oficial?
- Qual é a conectividade Internet/LAN e o que acontece com falhas de energia ou equipamentos?
- Que relatórios e indicadores a gestão necessita, quem os recebe e que dados identificáveis são realmente indispensáveis?
- Quais são os três problemas operacionais mais prioritários? Como se mediria uma melhoria?
- Que tarefa da demonstração não corresponde ao trabalho real ou pode introduzir risco?
- Que dados/políticas/protocolos podem ser partilhados anonimizados para uma validação posterior, se a clínica autorizar?

Não transformar uma opinião de uma pessoa em regra institucional. Perguntar quem aprova fluxos clínicos, financeiros, de segurança e TI e se há outros perfis a consultar.

## 6. Registo pós-demonstração

Cada observação recebe estado separado:

- `COMENTÁRIO DE DEMONSTRAÇÃO` — reacção ao protótipo, não validação do processo.
- `HIPÓTESE` — ideia a pesquisar com outros utilizadores/fontes.
- `OBSERVADO/CONFIRMADO PELA CUBAMEDI` — apenas quando alguém autorizado confirma um processo e a evidência/escopo ficam registados.
- `DECISÃO INSTITUCIONAL` — aprovação formal do responsável competente, com data e escopo.
- `PENDENTE` — informação necessária não disponível.

Ficha por observação (sem dados de paciente): `ID`, função do participante (código sem nome), tarefa, contexto, comentário, evidência permitida, risco, frequência estimada, responsável por validar, decisão/pendência e data. Guardar notas apenas em local autorizado e evitar registar informação comercial/confidencial não necessária.

## 7. Checklist antes de demonstrar

- [ ] Versão de demonstração estável, com fluxos conhecidos e limitações listadas.
- [ ] Ambiente isolado; sem ligação a produção, internet externa desnecessária ou sistemas da clínica.
- [ ] Dados fictícios em todo o ambiente, incluindo base de dados, ficheiros, logs, exports e impressos.
- [ ] Utilizadores demo individuais e privilégios mínimos; palavras-passe/contas não reutilizadas em produção.
- [ ] Rótulo DEMONSTRAÇÃO visível; valores, protocolos e documentos identificados como fictícios.
- [ ] Sem afirmações de conformidade, aprovação clínica/fiscal, integração ou utilização por clientes.
- [ ] Apresentador tem roteiro, consentimento para anotações e canal de feedback; gravação não é presumida.
- [ ] Plano para perguntas fora do escopo: registar como pendência, não prometer entrega ou integração.
- [ ] Exportações/recolha de feedback não contêm dados identificáveis nem informação da clínica sem autorização.

## 8. Como a apresentação se relaciona com o piloto

A CubaMedi é, por enquanto, **um destino de demonstração indicado pelo proponente**, não a unidade-piloto. Se a clínica demonstrar interesse, qualquer entrevista, recolha de requisitos, troca de documentos, instalação, acesso à rede ou uso de dados reais exige autorização própria e definição de responsáveis, escopo, privacidade, segurança, suporte e acordo aplicável. Uma eventual candidatura a piloto é uma decisão posterior, voluntária e separada.

**Próximo passo do projecto:** construir/ensaiar primeiro a experiência de perfil ambulatório com dados sintéticos; antes de marcar a visita, confirmar que o build está estável e alinhar com a CubaMedi o objectivo e duração da demonstração.
