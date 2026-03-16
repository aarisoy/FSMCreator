function initComponentTool() {
    initSelectableNodes({
        nodeSelector: '.comp-node',
        selectionLabelId: 'comp-selected-name',
        propertyMap: {
            name: 'comp-prop-name',
            type: 'comp-prop-type',
            description: 'comp-prop-description',
            interface: 'comp-prop-interface'
        },
        onNodeUpdate: function(node) {
            var label = node.querySelector('.node-label');
            if (label) { label.textContent = node.dataset.name || 'Component'; }
        }
    });
}

document.addEventListener('DOMContentLoaded', function() {
    initComponentTool();
    componentGenerateAndRender();
});
