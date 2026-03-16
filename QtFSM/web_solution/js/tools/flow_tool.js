function initFlowTool() {
    initSelectableNodes({
        nodeSelector: '.flow-node',
        selectionLabelId: 'flow-selected-name',
        propertyMap: {
            name: 'flow-prop-name',
            type: 'flow-prop-type',
            description: 'flow-prop-description',
            next: 'flow-prop-next'
        },
        onNodeUpdate: function(node) {
            var label = node.querySelector('.node-label');
            if (label) { label.textContent = node.dataset.name || 'Node'; }
        }
    });
}

document.addEventListener('DOMContentLoaded', function() {
    initFlowTool();
    flowGenerateAndRender();
});
