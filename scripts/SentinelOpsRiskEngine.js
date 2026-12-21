
var SentinelOpsRiskEngine = Class.create();

SentinelOpsRiskEngine.prototype = {

    initialize: function() {},

    calculateRisk: function(changeRequestId) {

        var change = new GlideRecord(
            'x_1803798_sentin_0_sentinelops_change_request'
        );

        if (!change.get(changeRequestId)) {
            return { error: 'Change Request not found' };
        }

        var baseScore = 0;
        var matchedFactors = [];

        var riskFactors = new GlideRecord(
            'x_1803798_sentin_0_sentinelops_risk_factor'
        );

        riskFactors.addQuery('active', true);
        riskFactors.query();

        while (riskFactors.next()) {

            var field = riskFactors.getValue('condition_field');
            var operator = riskFactors.getValue('condition_operator');
            var expected = riskFactors.getValue('condition_value');
            var actual = change.getValue(field);

            if (operator == 'is' && actual == expected) {
                baseScore += parseInt(
                    riskFactors.getValue('risk_points'), 10
                ) || 0;

                matchedFactors.push(
                    riskFactors.getValue('factor_name')
                );
            }
        }

        var dependencyAnalyzer = new SentinelOpsDependencyAnalyzer();
        var dependencyResult =
            dependencyAnalyzer.analyzeDependencies(changeRequestId);

        var dependencyPoints = dependencyResult.riskPoints || 0;
        var totalDependencies = dependencyResult.totalDependencies || 0;

        var score = Math.min(baseScore + dependencyPoints, 100);

        var level = 'low';

        if (score >= 80) {
            level = 'critical';
        } else if (score >= 60) {
            level = 'high';
        } else if (score >= 30) {
            level = 'medium';
        }

        var rollback = new SentinelOpsRollbackGuardian();
        var rollbackResult = rollback.validateRollback(changeRequestId);

        var collision = new SentinelOpsCollisionDetector();
        var collisionResult = collision.detectCollisions(changeRequestId);

        var qualityGate = 'passed';
        var qualityDetails = 'All validations passed.';

        if (!rollbackResult.valid) {
            qualityGate = 'blocked';
            qualityDetails =
                'Rollback plan is missing. Change execution blocked.';
        }

        if (collisionResult.collisionDetected) {
            qualityGate = 'blocked';
            qualityDetails +=
                ' Scheduling conflicts detected: ' +
                collisionResult.collisions.length;
        }

        if (score >= 60 && qualityGate != 'blocked') {
            qualityGate = 'review_required';
            qualityDetails = 'High risk score. Manual review required.';
        }

        change.setValue('risk_score', score);
        change.setValue('risk_level', level);

        change.setValue(
            'risk_analysis',
            matchedFactors.join(', ') +
            ' | Dependency Analysis: ' + dependencyPoints +
            ' points from ' + totalDependencies + ' dependencies'
        );

        change.setValue('risk_assessment_date', new GlideDateTime());
        change.setValue('quality_gate_status', qualityGate);
        change.setValue('quality_gate_details', qualityDetails);
        change.setValue('quality_gate_date', new GlideDateTime());

        change.update();

        var assessment = new GlideRecord(
            'x_1803798_sentin_0_sentinelops_risk_assessment'
        );

        assessment.initialize();

        // Recupera a avaliação anterior da mesma Change Request
        var previousAssessment = new GlideRecord(
            'x_1803798_sentin_0_sentinelops_risk_assessment'
        );

        previousAssessment.addQuery(
            'change_request',
            changeRequestId
        );

        previousAssessment.orderByDesc('assessed_on');
        previousAssessment.setLimit(1);
        previousAssessment.query();

        if (previousAssessment.next()) {
            assessment.setValue(
                'previous_risk_score',
                previousAssessment.getValue('calculated_risk_score')
            );
        }

        // Gera número único da avaliação
        var now = new GlideDateTime();

        var number = 'RA-' +
            now.getDate().getByFormat('yyyyMMdd') + '-' +
            now.getTime().getByFormat('HHmmss');

        assessment.setValue('assesment_number', number);
        assessment.setValue('change_request', changeRequestId);
        assessment.setValue('calculated_risk_score', score);
        assessment.setValue('risk_level', level);
        assessment.setValue('assessment_status', 'completed');

        assessment.setValue(
            'assessment_details',
            matchedFactors.join(', ') +
            ' | Base Score: ' + baseScore +
            ' | Dependency Risk Points: ' + dependencyPoints +
            ' | Total Dependencies: ' + totalDependencies +
            ' | Rollback: ' + rollbackResult.valid +
            ' | Collisions: ' +
            (collisionResult.collisions || []).length +
            ' | Quality Gate: ' + qualityGate +
            ' | ' + qualityDetails
        );

        assessment.setValue('assessed_on', new GlideDateTime());
        assessment.setValue('assessed_by', gs.getUserID());

        assessment.insert();

        return {
            score: score,
            level: level,
            qualityGate: qualityGate,
            qualityGateDetails: qualityDetails,
            dependencyRiskPoints: dependencyPoints,
            totalDependencies: totalDependencies,
            rollbackValid: rollbackResult.valid,
            collisionDetected: collisionResult.collisionDetected
        };
    },

    type: 'SentinelOpsRiskEngine'
};
