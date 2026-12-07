# Backend — SIG-Hospitalar

Fundação técnica inicial em Java 21 e Spring Boot 4.2.0. A build/verificação do esqueleto passou em CI na PR #18; as versões continuam como baseline de desenvolvimento provisório, sujeito a ADR, revisão de suporte e aprovação antes de produção.

## Estado desta fatia

- A API só expõe estado técnico não sensível em `GET /api/v1/platform/health` e no health check do Actuator.
- O Spring Security permite apenas esses dois `GET`; todas as outras rotas permanecem negadas. Testes de integração verificam métodos não permitidos, rotas de negócio e endpoints Actuator não expostos.
- Esta é uma baseline fechada, não uma implementação de identidade, autorização por função/objecto ou auditoria de negócio.
- Ainda não há autenticação OIDC, base de dados, migrações, endpoints clínicos, financeiros ou dados de pacientes.
- Não ligar este serviço a uma rede institucional ou a dados reais.

## Executar localmente

Requisitos: JDK 21 e Maven 3.9 ou superior.

```sh
cd backend
mvn spring-boot:run
```

Verificar a API de estado:

```sh
curl http://localhost:8080/api/v1/platform/health
```

Executar os testes (a partir de `backend/`):

```sh
mvn test
```

A resposta de saúde não inclui versões de dependências, configuração, credenciais ou informação clínica. Os endpoints de negócio só devem ser introduzidos com contratos, autorização no servidor e testes negativos por função.
