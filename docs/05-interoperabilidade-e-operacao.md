# Interoperabilidade, implantação e operação

O sistema tem de tolerar Internet intermitente sem prometer replicação clínica automática. Disponibilidade local, sincronização de dados entre locais e funcionamento de um posto sem ligação à LAN são três problemas diferentes e devem ter soluções e aprovações distintas.

## 1. Três modos de conectividade

| Situação | Comportamento pretendido | Âmbito proposto |
|---|---|---|
| Internet pública indisponível; LAN e servidor local disponíveis | Login e atendimento local continuam; integrações externas ficam pendentes e são retomadas de forma segura. | Requisito inicial de P2/P5, a testar. |
| Ligação entre unidades indisponível | Cada unidade que tenha implantação local continua a operar; não há promessa de consulta imediata do prontuário de outra unidade. | Multiunidade/sincronização posterior, com política de identidade e conflitos. |
| LAN/servidor do próprio local indisponível | Aplicação web deixa de responder; unidade executa contingência clínica/administrativa e reconcilia depois. | Procedimento, UPS/redundância e RTO aprovados pela unidade. Não é coberto por cache Angular no MVP. |

## 2. Estratégia inicial de sincronização

### O que não fazer

- Não assumir replicação bidireccional de PostgreSQL em dois locais como solução de negócio.
- Não aceitar “last write wins” para notas, alergias, resultados, identidade, prescrições, pagamentos ou movimentos de stock.
- Não enviar todo o prontuário para um servidor central por conveniência, nem colocar PHI em e-mail, URL ou logs de sincronização.
- Não marcar uma operação como sincronizada quando apenas foi colocada numa fila local.

### Modelo futuro a investigar

Cada implantação mantém uma origem local. Uma camada de integração exporta apenas factos autorizados pelo dono do dado. Envelope candidato:

```json
{
  "eventId": "uuid",
  "originInstitutionId": "uuid",
  "originFacilityId": "uuid",
  "aggregateType": "Encounter",
  "aggregateId": "uuid",
  "aggregateVersion": 7,
  "eventType": "EncounterClosed",
  "occurredAt": "ISO-8601 UTC",
  "schemaVersion": 1,
  "classification": "restricted",
  "data": { "minimal": "approved payload" }
}
```

Campos e payload são ilustrativos. Antes de implementar, definir identidade global/local, consentimento/fundamento, finalidade, origem autoritativa, ordenação, autorização de réplica, apagamento/retirada, cifragem, chave, largura de banda, janela, interrupção, sincronização inicial, conflitos e suporte.

### Regras de execução

- Outbox transaccional por unidade; IDs de evento globalmente únicos; envelope com origem, versão do esquema, versão do agregado, instante efectivo e finalidade.
- Transporte TLS mútuo ou mecanismo autenticado equivalente, filas cifradas quando suportado, lotes limitados e compressão apenas após avaliar exposição/custo.
- `Inbox` deduplica eventos; tentativa/retry com espera crescente e limite; quarentena com causa legível e operador responsável.
- Eventos de uma mesma entidade mantêm sequência/versão. Lacunas ou ordem inesperada são detectadas, não aplicadas silenciosamente.
- Reconciliação mostra estado local, enviado, recebido, rejeitado, em conflito e pendente; operador pode pedir reprocessamento com trilho.
- Duplicados de paciente entre locais vão para índice/curadoria com evidências. A fusão de identidade requer pessoa autorizada, razão, mapeamento dos IDs e procedimento de reversão.
- Notas e resultados são aditivos, com origem/autoria/tempo preservados. Conflito clínico nunca é resolvido por sobrescrita automática.
- Stock, pagamento e reservas têm origem única ou regras de partilha explícitas. Movimento financeiro já enviado exige compensação, não substituição.
- Segredos, cookies, dados de autenticação e anexos integrais não são sincronizados por defeito.

## 3. Padrões e integrações

Padrões tornam-se úteis quando existe parceiro, contrato e semântica acordada. A camada de adaptação pode avaliar:

- **FHIR (por exemplo, R4)** para mapear recursos de paciente, encontro, observação, condição, pedido, resultado e medicamento. É uma fronteira de integração; não obriga a replicar o modelo FHIR em todas as tabelas internas. Confirmar versão e perfis exigidos pelo parceiro.
- **HL7 v2** ou interfaces proprietárias para equipamento/laboratório existente, se houver contrato de interface, terminologia e teste local.
- **DHIS2** para indicadores/relatórios agregados conforme conjunto de dados, período e regras nacionais. Evitar exportar identificadores pessoais sem fundamento e autorização.
- **DICOM/PACS** para imagens, com storage e ciclo de vida próprios; relatório e referência ficam no SIG. Não guardar séries de imagem volumosas na base transaccional.
- **Seguradoras, empresas, bancos/Multicaixa e sistemas fiscais** através de adaptadores e credenciais emitidas oficialmente; estados de pagamento devem reconciliar com o operador e não guardar dados de cartão sensíveis.
- **Catálogos/codificações**: validar versões, licença e idioma de códigos (por exemplo, diagnósticos/procedimentos) com clínica e entidades responsáveis; não inventar mapeamento automático.

Toda integração necessita de ficha: proprietário do sistema, finalidade, base legal, dados, direcção, frequência, disponibilidade, autenticação, versão, erro/retry, reconciliação, SLA, ambiente de teste e contacto de suporte.

## 4. Relatórios e indicadores

- Definir camada de leitura controlada separada de edição de prontuários; preferir agregação no banco inicial e projecções/materialização apenas quando desempenho exigir.
- Filtros por instituição, unidade, serviço, período, estado e tipo; servidor aplica escopo mesmo que filtro venha do Angular.
- Relatório clínico identificável exige finalidade e permissão específicas; indicadores administrativos usam agregação e minimização.
- Definir fonte, expressão, população, exclusões, unidade, data/hora, versão e dono de cada indicador; comparar totais com os registos de origem.
- Exportação (CSV/XLSX/PDF) é acção sensível: autenticar, autorizar, limitar colunas/linhas, registar actor/motivo/volume, controlar download e expiração; impedir fórmulas perigosas em CSV.
- Relatórios longos correm em background com estado visível e ficheiro temporário protegido. Não incluir PHI em nome do ficheiro/URL.

## 5. Topologia de implantação proposta

### Piloto local numa unidade

- Servidor/VM dedicado na instituição ou centro de dados aprovado, com sistema operativo mantido e capacidade medida.
- Proxy reverso HTTPS (Nginx/Caddy ou solução institucional equivalente) serve ficheiros Angular e encaminha `/api` para Spring Boot na mesma origem.
- Spring Boot e fornecedor OIDC acessíveis apenas nas redes necessárias; PostgreSQL sem acesso directo de estações de trabalho.
- Volumes de dados/backups separados, cifrados e com permissões de serviço; anexos num object store/local protegido, se usados.
- UPS para servidor e rede crítica; inventário de switch, pontos, impressora, leitor de código de barras e fornecedor de suporte.
- DNS interno/nome de serviço e certificados adequados à LAN; sem certificado/segredo de teste em produção.
- Acesso remoto de suporte, se aprovado, através de VPN/gateway com MFA e autorização temporária.

### Desenvolvimento e produção

- Docker Compose pode simplificar desenvolvimento local e demonstração, sem ser automaticamente a topologia de produção.
- Produção pequena pode ser VM dedicada/containers supervisionados com backup, monitorização e plano de actualização; Kubernetes só se equipa, HA, patching e suporte justificarem.
- Separar redes/contas para aplicação, base, gestão, backup e utilizadores. Restringir portas e serviços expostos.
- Pin de imagem/versão, configuração externalizada, health/readiness checks, logs rotacionados e procedimento de rollback.
- Alta disponibilidade pode ser desejável em hospital, mas exige desenho de storage, base, rede, IdP, failover e teste; não se obtém apenas com dois containers.

## 6. Backup, recuperação e continuidade

**Alvos iniciais para validação:** RPO até 15 minutos para dados clínico-operacionais e RTO até 4 horas para restauro de serviço. Podem não ser alcançáveis em toda instalação; aprovação requer orçamento, hardware, conectividade e teste. A instituição decide objectivos finais por risco.

- Backup cifrado da base e anexos; política separada de configuração, chaves, certificados e auditoria.
- Cópia completa periódica e backups incrementais/WAL conforme capacidade; rotina e retenção aprovadas. Cópia secundária fora do mesmo servidor e, quando a ligação permitir, fora do local físico, respeitando residência/transferência legal de dados.
- Se Internet não estiver disponível, rotação de meio de backup físico cifrado com custódia, inventário, transporte controlado e confirmação de recepção.
- Contas de backup separadas; imutabilidade/offline quando possível; alerta sobre falha, tamanho inesperado, falta de espaço e chave expirada.
- Testar restauração total e parcial em ambiente isolado, integridade dos anexos, identidade, logs e tempo real. Backup sem restauro comprovado não é recuperação.
- Procedimento de disaster recovery: quem declara incidente, equipamento alternativo, ordem de recuperação, verificações clínicas e financeiras, cutover, reconciliação de papel e comunicação aos utilizadores.
- Exercitar falha de energia, falha de WAN, falha de LAN, disco cheio, perda de credencial administrativa e indisponibilidade OIDC.

## 7. Observabilidade e suporte

### Métricas e alertas sem dados pessoais

- Saúde e latência de API, taxas de erro, sessões activas, conexões DB, espaço de disco, saturação, idade da fila outbox, tentativas falhadas, uso de storage e sucesso/idade do backup.
- Alertar operação para base indisponível, cópia não realizada, disco quase cheio, relógio divergente, certificado a expirar, integração sem progresso e fila em quarentena.
- `correlation_id` e IDs opacos permitem suporte sem incluir paciente. PHI é redigida/omitida em logs e tracing; tracing de chamadas não deve registrar corpo HTTP.
- Painel operacional separado de relatórios de saúde/gestão; limitar acesso a logs e exportar eventos de segurança ao destino protegido se aprovado.

### Suporte

Definir níveis de severidade, horas de apoio, contacto clínico e escalonamento técnico; registar ticket sem dados de paciente ou com referência opaca e acesso controlado. Pedir evidência minimizada. Acesso de suporte à produção requer autorização e sessão auditada. Treinar utilizadores locais para primeira linha e procedimentos de indisponibilidade.

## 8. Dados existentes e migração

- Inventariar folhas, sistemas, formatos, qualidade, responsáveis, duplicados, fundamento e volume.
- Mapear campo a campo; documentar conversões, códigos não mapeados, datas incompletas e dados sem confiança.
- Migrar primeiro um lote de teste com dados sintéticos/anonimizados; reconciliar contagens e casos amostrados com responsável.
- Não usar importação em massa para disfarçar identidade incerta; encaminhar ambiguidades para curadoria.
- Definir snapshot, corte, janela, dupla operação, reconciliação, aprovação e rollback. Guardar proveniência da migração, não o documento original em local aberto.
- Arquivos em papel não precisam necessariamente de ser digitalizados/migrados todos; decidir com clínica, arquivo e assessoria jurídica.

## 9. Capacidade e dimensionamento

Não fixar número de utilizadores/CPU sem medidas. Na descoberta recolher pacientes/dia, encontros/dia, pico simultâneo, consultas por perfil, tamanho de anexos/imagens, impressões, volume de auditoria, crescimento anual, retenção e ligações. Em P2/P5 executar teste de carga representativo e definir limites documentados. O volume de imagens e anexos deve ser estimado separadamente do banco relacional.
