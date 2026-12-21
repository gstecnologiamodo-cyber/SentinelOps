
(function(outputs, steps, params, stepResult, assertEqual) {

    // Substitua pelo Sys ID de um Change Request preparado
    // com score 100, rollback ausente e 3 dependências.
    var changeRequestId = 'YOUR_CHANGE_REQUEST_SYS_ID';

    // Executar o Risk Engine
    var engine = new SentinelOpsRiskEngine();
    var result = engine.calculateRisk(changeRequestId);

    // Verificar retorno
    if (!result || result.error) {
        stepResult.setOutputMessage(
            'Risk Engine execution failed: ' +
            (result ? result.error : 'No result returned')
        );
        return false;
    }

    // Validar pontuação
    assertEqual({
        name: 'Risk score must be 100',
        shouldbe: 100,
        value: Number(result.score)
    });

    // Validar classificação
    assertEqual({
        name: 'Risk level must be critical',
        shouldbe: 'critical',
        value: result.level
    });

    // Validar Quality Gate
    assertEqual({
        name: 'Quality Gate must be blocked',
        shouldbe: 'blocked',
        value: result.qualityGate
    });

    // Validar Rollback
    assertEqual({
        name: 'Rollback must be invalid',
        shouldbe: false,
        value: result.rollbackValid
    });

    // Validar colisões
    assertEqual({
        name: 'Collision must not be detected',
        shouldbe: false,
        value: result.collisionDetected
    });

    // Validar dependências
    assertEqual({
        name: 'Dependency risk points must be 90',
        shouldbe: 90,
        value: Number(result.dependencyRiskPoints)
    });

    assertEqual({
        name: 'Total dependencies must be 3',
        shouldbe: 3,
        value: Number(result.totalDependencies)
    });

    stepResult.setOutputMessage(
        'Quality Gate Integration validated successfully. ' +
        'Risk Score: ' + result.score +
        ' | Risk Level: ' + result.level +
        ' | Quality Gate: ' + result.qualityGate +
        ' | Dependency Points: ' + result.dependencyRiskPoints
    );

    return true;

})(outputs, steps, params, stepResult, assertEqual);
