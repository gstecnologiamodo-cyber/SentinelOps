# Arquitetura do SentinelOps

## 1. Visão geral

O SentinelOps utiliza uma arquitetura modular, desenvolvida na plataforma ServiceNow, para realizar avaliações automatizadas de risco em solicitações de mudança.

Cada componente possui uma responsabilidade específica e trabalha em conjunto para produzir uma avaliação consolidada.

## 2. Componentes principais

### SentinelOpsRiskEngine
Motor central responsável por:
- Calcular a pontuação de risco.
- Consultar os fatores de risco configurados.
- Integrar as análises de dependências, rollback e conflitos.
- Determinar o nível de risco.
- Atualizar os dados da solicitação de mudança.
- Registrar o histórico das avaliações.

### SentinelOpsDependencyAnalyzer
Analisa as dependências associadas à mudança, considerando criticidade, tipo e situação operacional.

### SentinelOpsRollbackGuardian
Verifica se existe um plano de rollback informado para a mudança.

### SentinelOpsCollisionDetector
Identifica conflitos entre períodos de mudanças programadas.

### Flow Designer
Executa o motor de risco automaticamente quando uma nova solicitação de mudança é criada.

### Automated Test Framework (ATF)
Executa testes automatizados para validar os principais componentes e suas integrações.

## 3. Fluxo de processamento

1. Uma solicitação de mudança é criada.
2. O Flow Designer aciona a Action do SentinelOps.
3. A Action executa o SentinelOpsRiskEngine.
4. O motor consulta os fatores de risco configurados.
5. Os analisadores verificam dependências, rollback e conflitos.
6. O sistema calcula a pontuação e o nível de risco.
7. O Quality Gate determina se as validações foram aprovadas ou bloqueadas.
8. O resultado é atualizado na solicitação e registrado no histórico de avaliações.

## 4. Resultado

A arquitetura modular permite separar responsabilidades, facilitar a manutenção e validar os componentes individualmente por meio de testes automatizados.
