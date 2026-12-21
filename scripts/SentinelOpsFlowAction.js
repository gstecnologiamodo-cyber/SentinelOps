(function execute(inputs, outputs) {

    var engine = new SentinelOpsRiskEngine();

    var result = engine.calculateRisk(
        inputs.change_request_id
    );

    gs.info(
        '[SentinelOps] Risk Engine executed. ' +
        'Score: ' + result.score +
        ' | Level: ' + result.level +
        ' | Quality Gate: ' + result.qualityGate
    );

})(inputs, outputs);
