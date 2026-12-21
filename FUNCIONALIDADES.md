# Funcionalidades do SentinelOps

## 1. Avaliação automatizada de riscos

O sistema calcula uma pontuação de risco com base em fatores configurados, como:
- Ambiente de produção.
- Criticidade do impacto no negócio.
- Criticidade da mudança.
- Ausência de plano de rollback.
- Riscos associados às dependências.

O resultado é classificado em quatro níveis:
- Low
- Medium
- High
- Critical

## 2. Gerenciamento de fatores de risco

Os fatores são armazenados em uma tabela própria, permitindo configurar:
- Nome e descrição.
- Categoria.
- Pontuação atribuída.
- Condições de aplicação.
- Indicador de fator crítico.
- Status ativo ou inativo.

## 3. Análise de dependências

O Dependency Analyzer identifica dependências relacionadas à mudança e considera sua criticidade e situação operacional no cálculo de risco.

## 4. Validação de rollback

O Rollback Guardian verifica a existência de um plano de rollback informado na solicitação de mudança.

## 5. Detecção de conflitos de agendamento

O Collision Detector compara os períodos planejados das mudanças e identifica possíveis sobreposições.

## 6. Quality Gate

O Quality Gate consolida as validações realizadas e determina o resultado da avaliação:
- Passed: todas as validações foram aprovadas.
- Blocked: pelo menos uma condição impediu a aprovação.

## 7. Histórico de avaliações

Cada execução do motor registra informações como:
- Número da avaliação.
- Solicitação de mudança relacionada.
- Pontuação calculada.
- Pontuação anterior.
- Nível de risco.
- Responsável pela avaliação.
- Data da avaliação.

## 8. Dashboard

O dashboard apresenta indicadores visuais para acompanhar:
- Solicitações por nível de risco.
- Distribuição dos resultados do Quality Gate.
- Situação das dependências.
- Criticidade das dependências.
