(function(outputs, steps, params, stepResult, assertEqual) {

    // Substitua pelo Sys ID de uma Change Request preparada para este teste.
    var changeRequestId = 'YOUR_CHANGE_REQUEST_SYS_ID';

    var engine = new SentinelOpsRiskEngine();
    var result = engine.calculateRisk(changeRequestId);

    assertEqual({
        name: 'Risk Score must be 100',
        shouldbe: 100,
        value: result.score
    });

    assertEqual({
        name: 'Risk Level must be critical',
        shouldbe: 'critical',
        value: result.level
    });

    assertEqual({
        name: 'Quality Gate must be blocked',
        shouldbe: 'blocked',
        value: result.qualityGate
    });

    assertEqual({
        name: 'Dependency Risk Points must be 90',
        shouldbe: 90,
        value: result.dependencyRiskPoints
    });

    assertEqual({
        name: 'Total Dependencies must be 3',
        shouldbe: 3,
        value: result.totalDependencies
    });

    stepResult.setOutputMessage(
        'SentinelOps Risk Engine validated successfully. ' +
        'Score: ' + result.score +
        ' | Level: ' + result.level +
        ' | Quality Gate: ' + result.qualityGate
    );

    return true;

})(outputs, steps, params, stepResult, assertEqual);
