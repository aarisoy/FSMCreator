// design_tool_ui.js — shared panel and property interaction for non-FSM tools

function collapsePanel(side) {
    var panel = document.getElementById(side === 'l' ? 'left-panel' : 'right-panel');
    if (!panel) { return; }
    panel.classList.add('collapsed');
    var btn = document.getElementById(side === 'l' ? 'elb' : 'erb');
    if (btn) { btn.classList.add('show'); }
}

function expandPanel(side) {
    var panel = document.getElementById(side === 'l' ? 'left-panel' : 'right-panel');
    if (!panel) { return; }
    panel.classList.remove('collapsed');
    var btn = document.getElementById(side === 'l' ? 'elb' : 'erb');
    if (btn) { btn.classList.remove('show'); }
}

function toggleHelpPanel(panelId) {
    var panel = document.getElementById(panelId);
    if (!panel) { return; }
    panel.classList.toggle('open');
}

function initSelectableNodes(options) {
    var nodeSelector = options.nodeSelector || '.tool-node';
    var nodes = Array.prototype.slice.call(document.querySelectorAll(nodeSelector));
    var currentId = null;

    function setProps(node) {
        if (!node) { return; }
        var map = options.propertyMap || {};
        Object.keys(map).forEach(function(key) {
            var input = document.getElementById(map[key]);
            if (input) { input.value = node.dataset[key] || ''; }
        });
        var titleEl = document.getElementById(options.selectionLabelId || 'selected-node-name');
        if (titleEl) { titleEl.textContent = node.dataset.name || node.id || 'Selected Item'; }
    }

    function updateCanvasLabel(node) {
        if (!node) { return; }
        if (options.onNodeUpdate) { options.onNodeUpdate(node); }
    }

    nodes.forEach(function(node) {
        node.addEventListener('click', function() {
            nodes.forEach(function(n) { n.classList.remove('selected'); });
            node.classList.add('selected');
            currentId = node.id;
            setProps(node);
        });
    });

    var reverseMap = options.propertyMap || {};
    Object.keys(reverseMap).forEach(function(dataKey) {
        var input = document.getElementById(reverseMap[dataKey]);
        if (!input) { return; }
        input.addEventListener('input', function() {
            if (!currentId) { return; }
            var node = document.getElementById(currentId);
            if (!node) { return; }
            node.dataset[dataKey] = input.value;
            updateCanvasLabel(node);
        });
    });

    if (nodes.length > 0) {
        nodes[0].click();
    }
}
