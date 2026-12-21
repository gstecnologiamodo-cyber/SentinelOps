(function(outputs, steps, params, stepResult, assertEqual) {

    var table = 'x_1803798_sentin_0_sentinelops_change_request';

    // Localiza uma mudança com rollback marcado
    var approved = new GlideRecord(table);
    approved.addQuery('rollback_plan', true);
    approved.setLimit(1);
    approved.query();

    if (!approved.next()) {
        stepResult.setOutputMessage(
            'No Change Request found with rollback enabled.'
        );
        return false;
    }

    // Localiza uma mudança sem rollback
    var blocked = new GlideRecord(table);
    blocked.addQuery('rollback_plan', false);
    blocked.setLimit(1);
    blocked.query();

    if (!blocked.next()) {
        stepResult.setOutputMessage(
            'No Change Request found with rollback disabled.'
        );
        return false;
    }

    var guardian = new SentinelOpsRollbackGuardian();

    var approvedResult = guardian.validateRollback(
        approved.getUniqueValue()
    );

    var blockedResult = guardian.validateRollback(
        blocked.getUniqueValue()
    );

    // Cenário 1: rollback aprovado
    assertEqual({
        name: 'Rollback enabled must be valid',
        shouldbe: true,
        value: approvedResult.valid
    });

    assertEqual({
        name: 'Rollback enabled status must be passed',
        shouldbe: 'passed',
        value: approvedResult.status
    });

    // Cenário 2: rollback bloqueado
    assertEqual({
        name: 'Rollback disabled must be invalid',
        shouldbe: false,
        value: blockedResult.valid
    });

    assertEqual({
        name: 'Rollback disabled status must be blocked',
        shouldbe: 'blocked',
        value: blockedResult.status
    });

    stepResult.setOutputMessage(
        'Rollback Guardian validated successfully. ' +
        'Enabled: passed. Disabled: blocked.'
    );

    return true;

})(outputs, steps, params, stepResult, assertEqual);
