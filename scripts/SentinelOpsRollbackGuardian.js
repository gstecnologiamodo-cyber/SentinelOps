
var SentinelOpsRollbackGuardian = Class.create();

SentinelOpsRollbackGuardian.prototype = {

    initialize: function() {
    },

    validateRollback: function(changeRequestId) {

        var result = {
            valid: false,
            status: 'blocked',
            details: ''
        };

        // 1. Busca a Change Request
        var change = new GlideRecord(
            'x_1803798_sentin_0_sentinelops_change_request'
        );

        if (!change.get(changeRequestId)) {
            return {
                error: 'Change Request not found'
            };
        }

        // 2. Verifica o plano de rollback
        var rollbackPlan = change.getValue('rollback_plan');

        if (rollbackPlan == '1' || rollbackPlan == 'true') {

            result.valid = true;
            result.status = 'passed';
            result.details =
                'Rollback plan is available. Change can proceed with this validation.';

        } else {

            result.valid = false;
            result.status = 'blocked';
            result.details =
                'Rollback plan is missing. Change execution must be blocked.';
        }

        return result;
    },

    type: 'SentinelOpsRollbackGuardian'
};
