
var SentinelOpsCollisionDetector = Class.create();

SentinelOpsCollisionDetector.prototype = {

    initialize: function() {
    },

    detectCollisions: function(changeRequestId) {

        var result = {
            collisionDetected: false,
            collisions: [],
            details: ''
        };

        // Busca a mudança principal
        var currentChange = new GlideRecord(
            'x_1803798_sentin_0_sentinelops_change_request'
        );

        if (!currentChange.get(changeRequestId)) {
            return {
                error: 'Change Request not found'
            };
        }

        var plannedStart = currentChange.getValue('planned_start');
        var plannedEnd = currentChange.getValue('planned_end');

        if (!plannedStart || !plannedEnd) {
            return {
                error: 'Planned Start and Planned End are required'
            };
        }

        if (plannedStart >= plannedEnd) {
            return {
                error: 'Planned End must be after Planned Start'
            };
        }

        // Busca mudanças com horários sobrepostos
        var otherChange = new GlideRecord(
            'x_1803798_sentin_0_sentinelops_change_request'
        );

        otherChange.addQuery('sys_id', '!=', changeRequestId);
        otherChange.addQuery('planned_start', '<', plannedEnd);
        otherChange.addQuery('planned_end', '>', plannedStart);
        otherChange.query();

        while (otherChange.next()) {

            result.collisionDetected = true;

            result.collisions.push({
                sys_id: otherChange.getUniqueValue(),
                title: otherChange.getValue('change_title'),
                planned_start: otherChange.getValue('planned_start'),
                planned_end: otherChange.getValue('planned_end')
            });
        }

        // Monta os detalhes
        if (result.collisionDetected) {

            result.details =
                result.collisions.length +
                ' scheduling conflict(s) detected. ';

            for (var i = 0; i < result.collisions.length; i++) {

                result.details +=
                    'Conflict with: ' +
                    result.collisions[i].title + '. ';
            }

        } else {

            result.details =
                'No scheduling conflicts detected.';
        }

        // Atualiza a Change Request
        currentChange.setValue(
            'collision_detected',
            result.collisionDetected
        );

        currentChange.setValue(
            'collision_details',
            result.details
        );

        currentChange.update();

        return result;
    },

    type: 'SentinelOpsCollisionDetector'
};
