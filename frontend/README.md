# SIG-Hospitalar — protótipo Angular

Interface demonstrativa de recepção/fila, com códigos e estados totalmente fictícios. O protótipo não recolhe nomes, documentos, contactos ou dados clínicos; as alterações só existem em memória e desaparecem ao actualizar a página. Não há ligação ao backend.

## Requisitos

- Node.js `22.22.3` (`.nvmrc`)
- npm `10.9.8`

## Desenvolvimento

```sh
cd frontend
npm ci
npm start -- --host 0.0.0.0
```

O servidor fica disponível em `http://localhost:4200`. Para build e testes:

```sh
npm run build
npm test
npm audit
```

As dependências exactas ficam registadas no `package-lock.json`; execute `npm ci` para reproduzir a instalação.

## Limites de produto

- Apenas o painel e as interacções sintéticas de chegada/fila estão implementados.
- Agenda, cadastro real, consulta, triagem, laboratório, farmácia, caixa, OIDC, auditoria persistente, PostgreSQL e integrações externas não estão implementados.
- O aviso de urgência representa um princípio de desenho; não é fluxo clínico nem protocolo de triagem.
- Não utilizar a demonstração para atendimento, diagnóstico, cobrança ou decisões institucionais.
