# SentinelOps — IT Change Risk & Operations Intelligence

![ServiceNow](https://img.shields.io/badge/Platform-ServiceNow-293E40?style=for-the-badge&logo=servicenow)
![JavaScript](https://img.shields.io/badge/Language-JavaScript-yellow?style=for-the-badge&logo=javascript)
![Flow Designer](https://img.shields.io/badge/Automation-Flow%20Designer-0066CC?style=for-the-badge)
![ATF](https://img.shields.io/badge/Testing-Automated%20Test%20Framework-5B8C5A?style=for-the-badge)

**SentinelOps** é uma aplicação desenvolvida na plataforma ServiceNow para análise automatizada de riscos em mudanças de TI (*Change Management*).

O projeto centraliza informações de mudanças, avalia fatores de risco, identifica conflitos de agendamento, analisa dependências e aplica um Quality Gate para apoiar decisões operacionais.

O objetivo é demonstrar, na prática, o desenvolvimento de aplicações customizadas utilizando JavaScript, Script Includes, Flow Designer, tabelas customizadas e Automated Test Framework (ATF).

---

## Objetivos do projeto

- Automatizar a avaliação de riscos de mudanças.
- Identificar fatores que podem comprometer uma implantação.
- Validar a existência de planos de rollback.
- Detectar conflitos de agendamento.
- Avaliar dependências relacionadas às mudanças.
- Registrar o histórico das avaliações.
- Aplicar critérios de aprovação por meio de Quality Gate.

## Funcionalidades

### 1. Risk Engine

Motor central de análise de riscos que processa as informações da mudança e calcula uma pontuação de risco.

Classificação utilizada:

| Pontuação | Nível |
|---|---|
| 0–29 | Low |
| 30–59 | Medium |
| 60–79 | High |
| 80–100 | Critical |

A pontuação considera fatores configuráveis e riscos relacionados às dependências.

### 2. Rollback Guardian

Valida a existência do plano de rollback da mudança e informa se a condição foi atendida.

### 3. Collision Detector

Analisa os períodos planejados das mudanças e identifica possíveis sobreposições de agendamento.

### 4. Dependency Analyzer

Analisa as dependências relacionadas à mudança, considerando criticidade e situação operacional.

### 5. Quality Gate

Consolida as validações realizadas pelo mecanismo de risco.

O resultado pode indicar:

- **Passed:** validações atendidas.
- **Blocked:** existem condições que impedem a aprovação.
- **Review Required:** situação que exige análise adicional.

### 6. Assessment History

Registra o histórico das avaliações, incluindo pontuação atual, pontuação anterior, classificação e identificação da avaliação.

### 7. Flow Designer Integration

Integra o mecanismo de risco ao Flow Designer, permitindo executar automaticamente a avaliação quando um novo Change Request é criado.

---

## Arquitetura técnica

O projeto utiliza componentes customizados dentro de uma aplicação com escopo próprio na plataforma ServiceNow.

| Componente | Responsabilidade |
|---|---|
| SentinelOpsRiskEngine | Cálculo e consolidação dos riscos |
| SentinelOpsRollbackGuardian | Validação do plano de rollback |
| SentinelOpsCollisionDetector | Detecção de conflitos de agendamento |
| SentinelOpsDependencyAnalyzer | Análise de dependências |
| Flow Designer | Automação da execução |
| Automated Test Framework | Validação automatizada |

### Estrutura do repositório

```text
SentinelOps/
│
├── scripts/
│   ├── SentinelOpsRiskEngine.js
│   ├── SentinelOpsDependencyAnalyzer.js
│   ├── SentinelOpsRollbackGuardian.js
│   ├── SentinelOpsCollisionDetector.js
│   └── SentinelOpsFlowAction.js
│
├── tests/
│   ├── ATF_RiskEngineValidation.js
│   ├── ATF_RollbackGuardianValidation.js
│   ├── ATF_CollisionDetectorValidation.js
│   ├── ATF_DependencyAnalyzerValidation.js
│   └── ATF_QualityGateIntegrationValidation.js
│
├── ARQUITETURA.md
├── FUNCIONALIDADES.md
├── INSTALACAO.md
├── TESTES.md
└── README.md
```

## Testes automatizados — ATF

O projeto possui uma suíte com cinco testes automatizados:

1. Risk Engine Validation
2. Rollback Guardian Validation
3. Collision Detector Validation
4. Dependency Analyzer Validation
5. Quality Gate Integration Validation

Os testes foram executados por meio do Automated Test Framework (ATF), com resultados satisfatórios na suíte.

Os scripts disponibilizados neste repositório servem como referência técnica. Identificadores de registros da instância devem ser configurados no ambiente de destino.

## Dashboard

O SentinelOps possui um dashboard com visualizações para acompanhamento de:

- Mudanças por nível de risco.
- Distribuição dos resultados do Quality Gate.
- Situação das dependências.
- Criticidade das dependências.

## Tecnologias e conhecimentos aplicados

- ServiceNow Platform
- JavaScript
- Script Includes
- Custom Tables
- Flow Designer
- Automated Test Framework (ATF)
- Change Management
- Risk Assessment
- Quality Gate
- Dashboard e relatórios
- Testes e validação de regras de negócio

## Documentação

Consulte os documentos para conhecer os detalhes do projeto:

- [Arquitetura](ARQUITETURA.md)
- [Funcionalidades](FUNCIONALIDADES.md)
- [Instalação](INSTALACAO.md)
- [Testes](TESTES.md)

## Objetivo profissional

Este projeto foi desenvolvido como parte do meu aprendizado prático e evolução na plataforma ServiceNow, com foco em desenvolvimento de aplicações, automação de processos, lógica de negócio e testes automatizados.

O SentinelOps representa a aplicação prática dos conhecimentos adquiridos em ServiceNow, JavaScript, Flow Designer e ATF.

---

**Desenvolvido por Gabriel Souza**

[GitHub — gstecnologiamodo-cyber](https://github.com/gstecnologiamodo-cyber)
