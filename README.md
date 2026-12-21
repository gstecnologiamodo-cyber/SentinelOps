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
├── docs/
│   └── images/
│       ├── sentinelops-dashboard.png
│       ├── sentinelops-atf-results.png
│       └── sentinelops-risk-assessment.png
│
├── ARQUITETURA.md
├── FUNCIONALIDADES.md
├── INSTALACAO.md
├── TESTES.md
└── README.md
```

---

## Evidências do projeto

### Dashboard SentinelOps

Dashboard com visualizações de mudanças por nível de risco, distribuição do Quality Gate e indicadores de dependências.

![Dashboard SentinelOps](docs/images/sentinelops-dashboard.png)

### Testes automatizados — ATF

Suíte composta por cinco testes automatizados, executados e validados com sucesso.

![Resultados dos testes ATF](docs/images/sentinelops-atf-results.png)

### Avaliação de risco

Exemplo de avaliação real com pontuação 45, classificação Medium e Quality Gate Passed.

![Risk Assessment](docs/images/sentinelops-risk-assessment.png)

---

## Testes automatizados — ATF

O projeto possui uma suíte com cinco testes automat
