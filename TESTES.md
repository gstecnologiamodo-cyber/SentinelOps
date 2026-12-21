# Testes Automatizados — SentinelOps

## 1. Visão geral

O SentinelOps utiliza o Automated Test Framework (ATF) do ServiceNow para validar seus principais componentes e garantir o funcionamento das regras de negócio.

Foi criada uma suíte de testes automatizados para executar as validações em conjunto.

## 2. Testes implementados

A suíte contém cinco testes:

### 1. SentinelOps - Risk Engine Validation
Valida o funcionamento do motor central de cálculo de riscos.

### 2. SentinelOps - Rollback Guardian Validation
Valida a identificação da existência ou ausência de um plano de rollback.

### 3. SentinelOps - Collision Detector Validation
Verifica a identificação de conflitos entre períodos de mudanças programadas.

### 4. SentinelOps - Dependency Analyzer Validation
Valida a análise e a pontuação de riscos relacionados às dependências.

### 5. SentinelOps - Quality Gate Integration Validation
Valida a integração das regras de risco com o resultado final do Quality Gate.

## 3. Suíte de testes

**Nome:** SentinelOps Automated Test Suite

A suíte reúne os cinco testes automatizados, permitindo executar as validações de forma centralizada.

## 4. Resultado da execução

A execução completa da suíte foi realizada com sucesso.

- Testes executados: 5
- Testes aprovados: 5
- Testes com falha: 0

**Resultado: 100% de aprovação.**

## 5. Objetivo da validação

Os testes permitem verificar o comportamento dos componentes individualmente e também a integração entre as funcionalidades do SentinelOps.
