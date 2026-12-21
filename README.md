# SentinelOps — IT Change Risk & Operations Intelligence

![ServiceNow](https://img.shields.io/badge/Platform-ServiceNow-81B5A1?logo=servicenow&logoColor=white)
![JavaScript](https://img.shields.io/badge/Language-JavaScript-yellow?logo=javascript)
![Flow Designer](https://img.shields.io/badge/Automation-Flow%20Designer-blue)
![ATF](https://img.shields.io/badge/Testing-Automated%20Test%20Framework-green)

## Sobre o projeto

O **SentinelOps** é uma aplicação desenvolvida na plataforma ServiceNow com o objetivo de automatizar a avaliação de riscos em mudanças de TI (*Change Management*).

A solução analisa informações de cada mudança, identifica possíveis fatores de risco, verifica a existência de planos de rollback, detecta conflitos de agendamento e considera dependências relacionadas à infraestrutura e aos serviços.

Com base nessas informações, o sistema calcula uma pontuação de risco e determina se a mudança atende aos critérios definidos pelo Quality Gate.

O projeto foi desenvolvido como uma iniciativa prática de aplicação de conhecimentos em desenvolvimento ServiceNow, JavaScript, automação de processos e testes automatizados.

## Como funciona

O processo começa quando um registro de mudança é criado na aplicação.

A partir desse evento, o Flow Designer executa automaticamente a Action responsável por acionar o mecanismo de avaliação de riscos.

O Risk Engine reúne os dados da mudança e utiliza os componentes da aplicação para realizar as validações necessárias. Ao final, atualiza o registro original e gera um histórico da avaliação realizada.

O resultado permite identificar o nível de risco da mudança e verificar se ela está apta a seguir pelo processo definido.

## Principais funcionalidades

- **Risk Assessment:** cálculo automatizado da pontuação e classificação de risco.
- **Risk Factors:** avaliação de fatores configuráveis que influenciam o resultado.
- **Rollback Guardian:** validação da existência de um plano de rollback.
- **Collision Detector:** identificação de conflitos entre períodos de mudanças.
- **Dependency Analyzer:** análise de dependências e seus níveis de criticidade.
- **Quality Gate:** validação das condições necessárias para aprovação da mudança.
- **Assessment History:** armazenamento do histórico de avaliações, incluindo pontuação anterior e atual.
- **Automated Execution:** integração com Flow Designer para execução automática do processo.

### Classificação de risco

O SentinelOps utiliza quatro níveis de classificação:

| Pontuação | Nível |
|---|---|
| 0–29 | Low |
| 30–59 | Medium |
| 60–79 | High |
| 80–100 | Critical |

O Quality Gate pode retornar os seguintes resultados:

- **Passed:** todas as validações foram atendidas.
- **Blocked:** existem condições que impedem a aprovação.
- **Review Required:** a mudança necessita de análise adicional.

## Arquitetura e tecnologias

A aplicação foi organizada em componentes independentes para facilitar a manutenção, reutilização e evolução das regras de negócio.

| Componente | Responsabilidade |
|---|---|
| SentinelOpsRiskEngine | Orquestra a avaliação de riscos |
| SentinelOpsRollbackGuardian | Valida o plano de rollback |
| SentinelOpsCollisionDetector | Identifica conflitos de agendamento |
| SentinelOpsDependencyAnalyzer | Analisa dependências |
| Flow Designer | Automatiza a execução do processo |
| Automated Test Framework | Executa os testes automatizados |

**Tecnologias utilizadas:**

- ServiceNow Platform
- JavaScript
- Script Includes
- Flow Designer
- Automated Test Framework (ATF)
- Custom Tables
- Business Rules e lógica de aplicação

## Dashboard e evidências

O projeto possui um dashboard para visualização dos indicadores relacionados às mudanças, distribuição dos níveis de risco, resultados do Quality Gate e informações sobre dependências.

### Dashboard

![SentinelOps Dashboard](docs/images/SentinelOps-Dashboard.png)

### Avaliação de risco

![SentinelOps Risk Assessment](docs/images/SentinelOps-Risk-Assessment.png)

### Resultados dos testes automatizados

![SentinelOps ATF Results](docs/images/SentinelOps%20-%20Atf%20-%20results.png)

## Testes automatizados

O SentinelOps conta com uma suíte de testes desenvolvida utilizando o Automated Test Framework (ATF).

Foram implementados cinco testes para validar os principais componentes da aplicação:

1. Risk Engine Validation
2. Rollback Guardian Validation
3. Collision Detector Validation
4. Dependency Analyzer Validation
5. Quality Gate Integration Validation

**Resultado:** os cinco testes foram executados com sucesso na suíte automatizada.

Essa estrutura permite validar regras de negócio e integrações entre componentes, contribuindo para a confiabilidade da aplicação.

## Estrutura do repositório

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
│   ├── images/
│   ├── ARQUITETURA.md
│   ├── FUNCIONALIDADES.md
│   ├── INSTALACAO.md
│   └── TESTES.md
│
└── README.md
```

## Documentação

A documentação técnica do projeto está disponível nos seguintes arquivos:

- [Arquitetura](docs/ARQUITETURA.md)
- [Funcionalidades](docs/FUNCIONALIDADES.md)
- [Instalação](docs/INSTALACAO.md)
- [Testes](docs/TESTES.md)

## Objetivo de desenvolvimento

O SentinelOps foi desenvolvido para consolidar conhecimentos práticos em desenvolvimento na plataforma ServiceNow, com foco em construção de aplicações, lógica de negócio, automação de processos, integração entre componentes e qualidade de software.

O projeto representa uma experiência prática de desenvolvimento e evolução contínua, com foco em soluções aplicáveis ao contexto de operações e gestão de mudanças de TI.

---

**Desenvolvido por Gabriel Souza**

ServiceNow Developer | CSA | CAD | JavaScript | Flow Designer | ITIL
