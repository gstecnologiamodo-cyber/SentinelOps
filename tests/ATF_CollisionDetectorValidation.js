(function(outputs, steps, params, stepResult, assertEqual) {

    var table = 'x_1803798_sentin_0_sentinelops_change_request';

    var firstId = '';
    var secondId = '';

    try {

        // Criar primeira mudança
        var first = new GlideRecord(table);
        first.initialize();
        first.setValue('change_title', 'ATF Collision Test A');
        first.setValue('planned_start', '2099-01-01 10:00:00');
        first.setValue('planned_end', '2099-01-01 11:00:00');

        firstId = first.insert();

        if (!firstId) {
            throw 'Could not create first test record.';
        }

        // Criar segunda mudança com horário sobreposto
        var second = new GlideRecord(table);
        second.initialize();
        second.setValue('change_title', 'ATF Collision Test B');
        second.setValue('planned_start', '2099-01-01 10:30:00');
        second.setValue('planned_end', '2099-01-01 11:30:00');

        secondId = second.insert();

        if (!secondId) {
            throw 'Could not create second test record.';
        }

        var detector = new SentinelOpsCollisionDetector();

        // Cenário 1: conflito esperado
        var conflictResult = detector.detectCollisions(firstId);

        assertEqual({
            name: 'Overlapping schedules must detect collision',
            shouldbe: 1,
            value: conflictResult.collisions.length
        });

        var firstCheck = new GlideRecord(table);
        firstCheck.get(firstId);

        assertEqual({
            name: 'Collision field must be true',
            shouldbe: true,
            value: firstCheck.getValue('collision_detected') == '1'
        });

        // Alterar segunda mudança para horário sem sobreposição
        second = new GlideRecord(table);
        second.get(secondId);
        second.setValue('planned_start', '2099-01-01 12:00:00');
        second.setValue('planned_end', '2099-01-01 13:00:00');
        second.update();

        // Cenário 2: nenhum conflito esperado
        var noConflictResult = detector.detectCollisions(firstId);

        assertEqual({
            name: 'Non-overlapping schedules must not detect collision',
            shouldbe: 0,
            value: noConflictResult.collisions.length
        });

        var finalCheck = new GlideRecord(table);
        finalCheck.get(firstId);

        assertEqual({
            name: 'Collision field must be false',
            shouldbe: false,
            value: finalCheck.getValue('collision_detected') == '1'
        });

        stepResult.setOutputMessage(
            'Collision Detector validated successfully. ' +
            'Overlapping schedules detected. ' +
            'Non-overlapping schedules cleared.'
        );

        return true;

    } finally {

        // Limpar registros temporários
        if (firstId) {
            var deleteFirst = new GlideRecord(table);
            if (deleteFirst.get(firstId)) {
                deleteFirst.deleteRecord();
            }
        }

        if (secondId) {
            var deleteSecond = new GlideRecord(table);
            if (deleteSecond.get(secondId)) {
                deleteSecond.deleteRecord();
            }
        }
    }

})(outputs, steps, params, stepResult, assertEqual);
