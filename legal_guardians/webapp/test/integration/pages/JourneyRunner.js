sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"legalguardians/test/integration/pages/LegalGuardiansSetMain"
], function (JourneyRunner, LegalGuardiansSetMain) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('legalguardians') + '/index.html',
        pages: {
			onTheLegalGuardiansSetMain: LegalGuardiansSetMain
        },
        async: true
    });

    return runner;
});

