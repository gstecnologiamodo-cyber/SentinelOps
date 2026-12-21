(function(outputs, steps, params, stepResult, assertEqual) {

    // Substitua pelo Sys ID da Change Request preparada para o teste.
    var changeRequestId = 'YOUR_CHANGE_REQUEST_SYS_ID';

    var analyzer = new SentinelOpsDependencyAnalyzer();

    var result = analyzer.analyzeDependencies(changeRequestId);

    assertEqual({
        name: 'Dependency analysis must succeed',
        shouldbe: true,
        value: result.success
    });

    assertEqual({
        name: 'Total dependencies must be 3',
        shouldbe: 3,
        value: result.totalDependencies
    });

    assertEqual({
        name: 'Critical dependencies must be 1',
        shouldbe: 1,
        value: result.criticalDependencies
    });

    assertEqual({
        name: 'High dependencies must be 2',
        shouldbe: 2,
        value: result.highDependencies
    });

    assertEqual({
        name: 'Maintenance dependencies must be 1',
        shouldbe: 1,
        value: result.maintenanceDependencies
    });

    assertEqual({
        name: 'Dependency risk points must be 90',
        shouldbe: 90,
        value: result.riskPoints
    });

    assertEqual({
        name: 'Dependency quality status must be review_required',
        shouldbe: 'review_required',
        value: result.qualityStatus
    });

    stepResult.setOutputMessage(
        'Dependency Analyzer validated successfully. ' +
        'Total: ' + result.totalDependencies +
        ' | Critical: ' + result.criticalDependencies +
        ' | High: ' + result.highDependencies +
        ' | Maintenance: ' + result.maintenanceDependencies +
        ' | Risk Points: ' + result.riskPoints
    );

    return true;

})(outputs, steps, params, stepResult, assertEqual);
