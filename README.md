# SIG-Hospitalar

Sistema Integrado de Gestão Hospitalar pensado para a realidade operacional de Angola: desde uma clínica pequena até uma instituição com várias unidades, especialidades e serviços.

> **Estado:** fase de descoberta e desenho (documentação inicial v0.2; validação de campo pendente). Ainda não existe aplicação funcional. O objectivo desta etapa é validar necessidades, fluxos, regras clínicas, legais e operacionais antes de iniciar o desenvolvimento.

## Direcção técnica proposta

- **Backend:** Java + Spring Boot, organizado como monólito modular por domínios.
- **Frontend:** Angular, aplicação web responsiva organizada por funcionalidades.
- **Persistência transaccional:** PostgreSQL.
- **Identidade:** OpenID Connect (proposta inicial: Keycloak instalado junto da instituição; validar na fase de arquitectura).
- **Operação:** aplicação disponível na rede local da unidade, sem depender da Internet pública para o atendimento diário. Sincronização entre locais desconectados é uma fase posterior e não é presumida como simples replicação de base de dados.

As versões exactas das tecnologias, a topologia de produção e as opções legais/de interoperabilidade só devem ser fixadas após validar requisitos, capacidade da equipa e ambiente de cada instituição.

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

## Princípio de produto

O sistema deve apoiar o trabalho dos profissionais — não substituir o julgamento clínico. Um atendimento de urgência não pode ficar bloqueado por facturação. Dados clínicos devem ser acedidos segundo necessidade de tratamento, função e instituição; cada acesso ou alteração relevante deve ser rastreável.

## Próximo passo

Concluir a **Fase 0 — descoberta e validação** com profissionais de recepção, enfermagem, medicina, laboratório, farmácia, caixa, administração e tecnologia de unidades de diferentes dimensões. A documentação actual é uma proposta para essa conversa, não uma especificação aprovada nem uma declaração de conformidade legal.
