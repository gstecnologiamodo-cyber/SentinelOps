
var SentinelOpsDependencyAnalyzer = Class.create();

SentinelOpsDependencyAnalyzer.prototype = {
    initialize: function() {},

    analyzeDependencies: function(changeRequestId) {

        var result = {
            success: false,
            totalDependencies: 0,
            activeDependencies: 0,
            inactiveDependencies: 0,
            maintenanceDependencies: 0,
            criticalDependencies: 0,
            highDependencies: 0,
            riskPoints: 0,
            qualityStatus: 'passed',
            dependencies: [],
            details: ''
        };

        if (!changeRequestId) {
            result.details = 'Change Request Sys ID is required.';
            return result;
        }

        var dependency = new GlideRecord(
            'x_1803798_sentin_0_sentinelops_change_dependency'
        );

        dependency.addQuery('change_request', changeRequestId);
        dependency.query();

        while (dependency.next()) {

            result.totalDependencies++;

            var name = dependency.getValue('dependency_name');
            var type = dependency.getValue('dependency_type');
            var criticality = dependency.getValue('dependency_criticality');
            var status = dependency.getValue('dependency_status');

            var item = {
                name: name,
                type: type,
                criticality: criticality,
                status: status
            };

            result.dependencies.push(item);

            if (status == 'active') {
                result.activeDependencies++;
            } else if (status == 'inactive') {
                result.inactiveDependencies++;
            } else if (status == 'under_maintenance') {
                result.maintenanceDependencies++;
            }

            if (criticality == 'critical') {
                result.criticalDependencies++;
                result.riskPoints += 30;
            } else if (criticality == 'high') {
                result.highDependencies++;
                result.riskPoints += 20;
            }

            if (status == 'inactive' && criticality == 'critical') {
                result.riskPoints += 30;
            }

            if (status == 'under_maintenance' &&
                (criticality == 'critical' || criticality == 'high')) {
                result.riskPoints += 20;
            }
        }

        if (result.totalDependencies === 0) {
            result.details = 'No dependencies found for this Change Request.';
            result.success = true;
            return result;
        }

        if (result.inactiveDependencies > 0 ||
            result.maintenanceDependencies > 0) {

            result.qualityStatus = 'review_required';
        }

        if (result.inactiveDependencies > 0 &&
            result.criticalDependencies > 0) {

            result.qualityStatus = 'blocked';
        }

        result.success = true;

        result.details =
            'Dependencies analyzed: ' + result.totalDependencies +
            '. Critical: ' + result.criticalDependencies +
            '. High: ' + result.highDependencies +
            '. Under maintenance: ' + result.maintenanceDependencies +
            '. Inactive: ' + result.inactiveDependencies +
            '. Dependency risk points: ' + result.riskPoints + '.';

        return result;
    },

    type: 'SentinelOpsDependencyAnalyzer'
};
