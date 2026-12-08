# Segurança, privacidade e governação dos dados

**Aviso:** documento de arquitectura, não parecer jurídico nem certificação de conformidade. O proponente indicou a Lei n.º 22/11, de 17 de Junho, o artigo 14.º, o PDN/OMS, a Lei de Bases n.º 2/26, de 30-10-2026, e o Decreto Presidencial n.º 71/25/AGT. Estas referências ainda não foram verificadas nesta documentação; confirmar texto oficial, publicação, vigência, interpretação, requisitos de consentimento/autorização, excepções, notificações à APD, retenção, fiscalidade e demais obrigações com assessoria jurídica angolana e entidades competentes antes de tratar dados reais.

## 1. Objectivo de segurança

Proteger confidencialidade, integridade, disponibilidade e rastreabilidade de dados pessoais e de saúde durante o ciclo de vida, incluindo suporte, exportação, cópias, sincronização, falhas e mudança de fornecedor. Segurança não é apenas login: envolve pessoas, processos, instalação, redes, dispositivos e procedimentos clínicos.

## 2. Classificação e minimização

| Classe | Exemplos | Controlo proposto |
|---|---|---|
| Pública | Material de ajuda aprovado, descrição genérica de serviço | Publicação autorizada; sem dados de paciente ou configuração secreta. |
| Interna | Catálogos, configurações e métricas sem identificação | Acesso interno, cópia controlada e minimização. |
| Pessoal | Nome, contacto, número de processo, documento, data de nascimento | Finalidade definida, acesso por função, busca limitada, cifragem/backup protegido. |
| Saúde sensível | Diagnóstico, alergia, triagem, nota, resultado, prescrição, internamento | Necessidade de tratamento, escopo clínico, auditoria reforçada, transporte/repouso protegido e controlo de exportação. |
| Segredo de segurança | Credenciais, chaves, tokens, certificados, configuração de backup | Cofre de segredos, rotação, acesso operacional mínimo; nunca em logs ou Git. |

Recolher apenas campos necessários a uma finalidade. Não tornar obrigatórios BI, fotografia ou endereço completo por conveniência técnica sem regra aprovada. Os ecrãs de fila, listas, recibos, QR e mensagens não devem mostrar diagnóstico ou dados além do estritamente necessário.

## 3. Modelo de ameaças (primeira versão)

| Ameaça | Exemplo | Defesa a validar |
|---|---|---|
| Acesso interno indevido | Funcionário pesquisa paciente conhecido sem relação de cuidado | Escopo por função/departamento, necessidade de tratamento, auditoria de leitura, alertas e revisão. |
| Conta partilhada/roubada | Operador utiliza palavra-passe de colega | Identidade individual, MFA para perfis privilegiados, encerramento de sessão, revogação e formação. |
| IDOR/enumeração | Alterar `/patients/{id}` ou percorrer números | Autorização por objecto no servidor; IDs opacos; limitação de tentativas; testes automatizados. |
| Fuga por browser/log/exportação | PHI no `localStorage`, analytics, URL, screenshot ou CSV | Sem cache PHI; logging redigido; exportação autorizada/auditada; timeout e ecrã protegido. |
| Falha de isolamento | Query ou relatório omite `institution_id` | Escopo no serviço/repositório, testes negativos e revisão de consultas; avaliar RLS para SaaS. |
| Ransomware/furto de servidor | Disco/backup removido ou cópia comprometida | Cifragem de disco/backup, contas separadas, cópia offline, segmentação, actualizações e restauro testado. |
| Abuso de suporte | Técnico acede ao prontuário para resolver problema | Suporte sem acesso por defeito; acesso temporário com aprovação, finalidade, escopo e auditoria. |
| Adulteração de registo | Apagar nota, alterar factura ou stock | Registos imutáveis por fluxo comum; adenda/estorno; acesso a auditoria segregado. |
| Perda/duplicação durante repetição | Utilizador clica novamente após timeout | Idempotency keys, versionamento, estado explícito e reconciliação. |
| Malware em anexo | Ficheiro executável carregado como exame | Whitelist de formatos/tamanho, quarentena e antivírus, storage fora do webroot, download autorizado. |
| Indisponibilidade local | Falha de energia, switch, servidor ou disco | UPS, monitorização, procedimentos em papel, redundância adequada e plano de recuperação. |
| Sincronização incorrecta | Conflito de autoria/horário entre unidades | Não activar sem modelo; eventos ordenados/idempotentes; conflitos clínicos em fila humana. |

Fazer threat model por release e revisão conforme ameaças reais; testar pelo menos os cenários de OWASP aplicáveis a aplicações web e APIs.

## 4. Autenticação, sessão e ciclo da conta

- Contas individuais; identificação de actor em cada operação. Contas de serviço são distintas de utilizadores e têm permissões mínimas.
- OIDC é a proposta de login; avaliar servidor local Keycloak para operação sem Internet. A disponibilidade do IdP local, sincronização de relógio e recuperação de administrador são dependências críticas.
- MFA para administradores, auditoria, suporte remoto e acesso privilegiado; avaliar expansão por risco e capacidade dos utilizadores.
- Política de credenciais, bloqueio/limite de tentativas, recuperação segura, revogação de sessão, inactividade e desactivação de funcionários em mudança de função.
- Cookies de sessão: `HttpOnly`, `Secure`, `SameSite`, duração e renovação controladas; protecção CSRF; HTTPS obrigatório. Desactivar credenciais padrão e contas de instalação depois do setup.
- Ecrã partilhado deve permitir bloqueio rápido; terminar sessão ao fim de inactividade definido sem interromper de forma perigosa uma tarefa de cuidado não gravada.
- Acesso remoto não é exposto directamente à Internet; usar VPN/gateway aprovado, MFA e registo. A LAN não é presumida confiável.

## 5. Autorização (RBAC + contexto)

Permissão é concedida a uma acção sobre um recurso dentro de escopo e finalidade, não apenas a um menu. Política base: negar por omissão. No backend, verificar sujeito activo, função vigente, instituição, unidade/departamento, relação operacional e restrição de sensibilidade em cada comando/consulta.

| Função | Cadastro/agenda | Triagem | Nota clínica | Resultado | Prescrição/dispensa | Caixa | Administração/auditoria |
|---|---|---|---|---|---|---|---|
| Recepção | Criar/actualizar dados administrativos mínimos; agendar/chegada | Não | Não | Estado de serviço mínimo; sem detalhe clínico | Não | Pode encaminhar, não cobrar salvo função adicional | Não |
| Enfermagem | Ver dados necessários ao cuidado | Registar/reavaliar | Cuidados de enfermagem permitidos | Ver conforme tarefa | Administrar/registar apenas se autorizado; sem alterar prescrição | Não | Não |
| Médico | Ver histórico autorizado | Consultar | Criar/assinar/adendar próprio âmbito; consultar história | Pedir/consultar conforme caso | Prescrever; não alterar movimento da farmácia | Não | Não |
| Laboratório/imagiologia | Dados mínimos para identificação | Não | Não | Executar/validar segundo qualificação | Não | Não | Catálogo técnico restrito |
| Farmacêutico | Confirmar identidade mínima | Não | Prescrição necessária; não notas completas por defeito | Não | Dispensar, devolver e gerir catálogo/stock conforme função | Não | Não |
| Caixa | Identidade e serviço facturável mínimos | Não | Não | Não | Não | Facturar, receber, recibo e fecho segundo segregação | Não |
| Director clínico | Indicadores e acesso clínico conforme responsabilidade/finalidade | Rever protocolo | Acesso definido; leitura/validação, edição só se prevista | Supervisão autorizada | Supervisão conforme política | Não | Relatórios clínicos autorizados |
| Director administrativo | Indicadores agregados | Não | Não | Não | Indicadores de stock sem dado clínico desnecessário | Supervisão administrativa | Configuração administrativa aprovada |
| Administrador | Configuração organizacional e utilizadores | Não por defeito | Não | Não | Não | Não | Administração de acesso; logs técnicos sem PHI |
| Auditor | Leitura de trilhos com escopo e motivo | Conforme mandato | Não é acesso clínico automático | Conforme mandato | Conforme mandato | Conforme mandato | Só leitura, auditada |
| Suporte técnico | Metadados técnicos | Não | Não | Não | Não | Não | Sem PHI por defeito; break-glass técnico temporário se aprovado |

A matriz é um exemplo inicial. Uma pessoa pode ter mais de uma função se autorizado; operações incompatíveis (por exemplo, criar e aprovar o mesmo ajuste financeiro) devem ser separadas quando viável. Permissões devem expirar/ser revistas em transferências e cessação de emprego.

### Acesso de emergência (“break-glass”)

- Não é papel permanente nem bypass invisível.
- Exigir motivo estruturado e texto curto, paciente/escopo, duração, actor e confirmação.
- Conceder apenas acesso necessário ao cuidado imediato, com notificação/alerta e evento imutável.
- Rever em prazo definido por supervisor autorizado; documentar decisão e resposta a abuso.
- Se houver uma ameaça imediata e falha do mecanismo, aplicar procedimento institucional de contingência e posterior reconciliação.

## 6. Fundamento, aviso e consentimento

Modelar a base/finalidade do tratamento sem assumir que consentimento é a única base ou que pode ser inferido de um checkbox. Após parecer jurídico, definir por caso: assistência/diagnóstico, emergência, gestão, investigação, comunicação, representante de menor/incapaz e outras finalidades aplicáveis. Guardar versão do aviso, finalidade, base indicada, pessoa que informou, representante, data, estado e forma de retirada quando aplicável. Uma emergência precisa de fundamento/razão e trilho próprio, não de uma promessa genérica de consentimento.

Rever com assessoria local: Lei n.º 22/11 e alterações/legislação complementar vigentes; papel da instituição como responsável pelo tratamento e fornecedores como subcontratantes; necessidade de notificação/autorização/avaliação perante APD; transferências para fora de Angola; direitos dos titulares; dados de menores; retenção/eliminação; pesquisa/estatística; incidente e prazos de comunicação; requisitos sectoriais e de arquivo. Não afirmar conformidade apenas porque existe registo de consentimento.

## 7. Auditoria e responsabilização

Separar:

1. **Auditoria de segurança/acesso:** login/logout, falha de autenticação, pesquisa de paciente quando sensível, leitura/exportação de processo, break-glass, alteração de permissões e acesso de suporte.
2. **Auditoria de negócio:** criação/correcção de cadastro, assinatura/adenda clínica, resultado validado, pedido/dispensação/ajuste de stock, factura/pagamento/estorno, cama/alta, importação/exportação.
3. **Logs técnicos:** erros, desempenho e saúde, sem corpo clínico, tokens, palavras-passe, documentos de identidade ou payloads completos.

Evento de auditoria pode conter: `event_id`, instante UTC, actor/sujeito, função/escopo, instituição, acção, tipo/ID opaco do recurso, motivo/finalidade, resultado, origem de sessão, `correlation_id`, versão e campos alterados minimizados. Não duplicar a nota integral ou valores de identificação no log. A consulta do próprio log também é auditada.

- Não permitir edição/apagamento pelo utilizador da aplicação; restringir administradores técnicos; usar privilégios de DB separados para escrita/aplicação e manutenção.
- Avaliar armazenamento append-only, exportação para destino separado, sequência/hash encadeado ou assinatura/selagem como evidência adicional. Hash não impede sozinho adulteração e exige verificação, gestão de chave e cópias segregadas.
- Definir período de retenção e acesso aos eventos com parecer jurídico; logs não podem ser retidos indefinidamente por conveniência.
- Criar relatórios de revisão: acesso fora de serviço, volume anormal, break-glass, exportações, falhas repetidas e acesso de suporte.

## 8. Cifragem, dados e segredos

- TLS actualizado entre navegador/proxy, API/serviços e integrações; certificados e rotação controlados.
- Cifragem de volumes de servidor e cópias de segurança; avaliar cifragem a nível de campo para documentos/identificadores de risco elevado e respectivos efeitos em pesquisa/recuperação.
- Chaves de cifragem separadas dos dados, acesso mínimo, rotação e recuperação testada; não armazenar chave no mesmo backup sem protecção.
- Credenciais de DB, OIDC, email/integração e certificados num cofre ou gestor de segredos da implantação; injectar em runtime, limitar conta e rotacionar.
- Anexos fora de diretório público, nome opaco, checksum, validação de tipo e limite, antivírus, autorização em cada download, URL temporária quando necessário.
- Dados de teste sintéticos. Mascaramento irreversível antes de qualquer uso de cópia para teste; não mascarar apenas o nome se a combinação de campos reidentificar.
- Retenção, eliminação segura e propagação em réplicas/backups definidos por categoria. Documentar limites de eliminação em cópias imutáveis e prazo de expiração.

## 9. Segurança de aplicação e operação

- Revisão de código e dependências; SBOM e actualizações; análise estática/dinâmica; testes de autorização e isolamento; imagens base pequenas e actualizadas.
- Protecção contra XSS, CSRF, SQL injection, SSRF, upload malicioso, clickjacking e enumeração; cabeçalhos CSP/HSTS/anti-frame adequados à topologia.
- Limite de sessão e endpoint; validação no backend; autorização por recurso; encoding de saída; parametrização SQL; erro genérico ao cliente.
- Segregar rede de usuários, servidores, DB, gestão/backup e convidados quando possível; DB/IdP não expostos publicamente; portas mínimas.
- Acesso administrativo remoto por canal aprovado, MFA, janela/justificativa e auditoria. Não usar contas pessoais compartilhadas nem túnel improvisado.
- Registo de activos, versão de SO/runtime, janela de actualização, inventário de dependências e plano de resposta a vulnerabilidade.
- No esqueleto actual, só `GET /api/v1/platform/health` e `GET /actuator/health` são públicos; rotas não implementadas e endpoints Actuator não expostos são negados por omissão. Testes de integração de CI cobrem verbos/caminhos não permitidos. Isto é apenas uma baseline fechada: ainda não implementa identidade, autorização por função/objecto ou auditoria de negócio.
- Continuidade inclui quadro, rádio/telefone ou papel de contingência definido pela instituição e posterior reconciliação assinada.

## 10. Incidentes e governança

Documentar e ensaiar: responsável de incidente, contactos clínicos/administrativos/técnicos, classificação de gravidade, isolamento sem apagar evidência, suspensão de credenciais, preservação de logs, contenção, recuperação, comunicação às partes/autoridades conforme parecer, análise da causa e plano correctivo. Segurança deve preservar cuidado: decisão de desligar o sistema precisa de coordenação clínica.

**Checklist de aprovação antes do piloto:** análise de impacto de privacidade; matriz de acesso assinada; finalidade/base por fluxo; aviso ao paciente; retenção; subcontratantes/localização de dados; resposta a incidente; transferência de dados; política de backup; revisão de facturação; riscos de segurança clínica; aceitação pela instituição. A equipa deve registar o que ainda não está resolvido e não tratar o sistema como conforme por omissão.
