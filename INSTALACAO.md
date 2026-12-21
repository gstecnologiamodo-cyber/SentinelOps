# Instalação e Estrutura — SentinelOps

## 1. Visão geral

O SentinelOps foi desenvolvido como uma aplicação customizada dentro da plataforma ServiceNow.

Sua execução depende de uma instância ServiceNow com os recursos necessários para desenvolvimento e testes.

## 2. Tecnologias utilizadas

- ServiceNow Platform
- JavaScript
- Script Includes
- Flow Designer
- Automated Test Framework (ATF)
- ServiceNow Tables
- ServiceNow Dashboards

## 3. Estrutura da aplicação

A aplicação utiliza o seguinte prefixo:

`x_1803798_sentin_0`

Principais tabelas:

- `sentinelops_change_request`
- `sentinelops_risk_assessment`
- `sentinelops_risk_factor`
- `sentinelops_change_dependency`

Principais componentes:

- SentinelOpsRiskEngine
- SentinelOpsDependencyAnalyzer
- SentinelOpsRollbackGuardian
- SentinelOpsCollisionDetector

## 4. Requisitos

Para reproduzir o projeto, é necessário:

- Acesso a uma instância ServiceNow.
- Permissão para desenvolver aplicações customizadas.
- Acesso ao Flow Designer.
- ATF habilitado para execução de testes.

## 5. Observação sobre implantação

Este repositório documenta a implementação e a arquitetura do SentinelOps.

A reprodução completa em outra instância exige a disponibilização dos componentes da aplicação, incluindo tabelas, campos, scripts, configurações e fluxos.

A documentação não representa, por si só, um pacote instalável.
