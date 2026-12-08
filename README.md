# SIG-Hospitalar

Sistema Integrado de Gestão Hospitalar pensado para a realidade operacional de Angola: desde uma clínica pequena até uma instituição com várias unidades, especialidades e serviços.

> **Estado:** descoberta, desenho e primeira fatia de desenvolvimento. O protótipo Angular inclui recepção/fila, cadastro sintético, captura manual de observações de triagem e rascunhos de consulta, sempre em memória e rotulados para cenários inventados. Os campos livres não bloqueiam tecnicamente valores reais. A triagem não carrega protocolo, não classifica prioridade nem recomenda conduta; Consultas não tem modelo aprovado/configurado e não permite diagnóstico, plano terapêutico, prescrição, assinatura ou finalização. Nenhuma destas áreas deve ser usada com pacientes. A API Spring Boot limita-se a saúde técnica. Não há fluxo clínico operacional, persistência clínica, dados reais nem hospital-piloto. Foram registadas sete entrevistas presenciais semiestruturadas, uma por função, com consentimento verbal para uso anónimo no desenho e sem dados de pacientes; a confiança é baixa por função e continuam lacunas de cobertura. A CubaMedi foi indicada como possível destino de uma demonstração futura, não como parceira ou piloto. Os arquétipos são hipóteses de desenho, não classificação oficial nem afirmação de conformidade.

## Direcção técnica proposta

- **Backend:** Java + Spring Boot, organizado como monólito modular por domínios.
- **Frontend:** Angular, aplicação web responsiva organizada por funcionalidades.
- **Persistência transaccional:** PostgreSQL.
- **Identidade:** OpenID Connect (proposta inicial: Keycloak instalado junto da instituição; validar na fase de arquitectura).
- **Operação:** aplicação disponível na rede local da unidade, sem depender da Internet pública para o atendimento diário. Sincronização entre locais desconectados é uma fase posterior e não é presumida como simples replicação de base de dados.

Baseline provisório de desenvolvimento (não aprovado para produção): Java 21/Spring Boot 4.2.0 e Angular 22.3.2/Node 22.22.3, com dependências fixadas nos manifestos. A build/verificação do esqueleto backend passou em CI na PR #18; compatibilidade operacional, revisão de suporte e topologia de produção continuam por validar.

## Documentação

1. [Registo e estado do projecto](docs/00-registo-do-projecto.md)
2. [Visão, âmbito e requisitos](docs/01-visao-e-requisitos.md)
3. [Arquitectura técnica](docs/02-arquitectura-tecnica.md)
4. [Domínios, dados e fluxos clínico-operacionais](docs/03-dominios-fluxos-e-dados.md)
5. [Segurança, privacidade e governação](docs/04-seguranca-privacidade-e-governacao.md)
6. [Interoperabilidade, instalação e operação](docs/05-interoperabilidade-e-operacao.md)
7. [Plano de fases, validação e aceitação](docs/06-plano-de-fases-e-aceitacao.md)
8. [Registo de decisões de arquitectura](docs/07-decisoes-de-arquitectura.md)
9. [Plano de descoberta no terreno e workshops](docs/08-plano-de-descoberta-e-workshops.md)
10. [Matriz de descoberta e validação](docs/09-matriz-de-descoberta-e-validacao.md)
11. [Respostas propostas à matriz P0](docs/10-respostas-propostas-p0.md)
12. [Perfis institucionais e configuração para Angola](docs/11-perfis-e-configuracao-angola.md)
13. [Matriz de capacidades por perfil institucional](docs/12-matriz-de-capacidades-por-perfil.md)
14. [Plano de demonstração — CubaMedi](docs/13-plano-de-demonstracao-cubamedi.md)
15. [Perfis funcionais e fluxos propostos](docs/14-perfis-funcionais-e-fluxos-propostos.md)

## Código — primeira fatia

- `frontend/`: protótipo Angular de painel/fila, cadastro sintético, captura de observações de triagem e rascunhos de consulta para cenários fictícios; sem protocolo carregado, classificação clínica, modelo aprovado de nota ou persistência. Os campos livres não bloqueiam tecnicamente valores reais. Veja [instruções de execução](frontend/README.md).
- `backend/`: esqueleto Spring Boot; só permite endpoints de saúde técnica e nega as restantes rotas. Veja [instruções do backend](backend/README.md).
- CI executa build/testes Angular, auditoria npm de vulnerabilidades moderadas ou superiores e verificação Spring Boot.
- Não existe ainda autenticação OIDC, persistência, migração de dados, fluxo clínico operacional, módulo financeiro ou integração externa. Não usar em atendimento real.

## Princípio de produto

O sistema deve apoiar o trabalho dos profissionais — não substituir o julgamento clínico. Um atendimento de urgência não pode ficar bloqueado por facturação. Dados clínicos devem ser acedidos segundo necessidade de tratamento, função e instituição; cada acesso ou alteração relevante deve ser rastreável.

## Próximo passo

Validar o protótipo sintético com representantes quando houver acesso autorizado; em paralelo, completar a cobertura de cuidados primários rurais e unidades de referência/especialidade e observar a divergência sobre fila/cadastro. A amostra actual é pequena; manter requisitos como candidatos e a **Fase 0 — descoberta e validação** aberta. Uma instituição voluntária continua necessária mais tarde para qualquer piloto real.
