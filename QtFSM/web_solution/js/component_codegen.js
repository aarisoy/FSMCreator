// component_codegen.js — code generation for component decomposition tool

function parseComponents(raw) {
    if (typeof raw !== 'string') { return []; }
    return raw.split('\n').map(function(line) { return line.trim(); })
        .filter(function(line) { return line.length > 0; })
        .map(function(line) {
            var parts = line.split('|').map(function(p) { return p.trim(); });
            return {
                name: parts[0] || 'Component',
                responsibility: parts[1] || 'N/A',
                interface: parts[2] || ''
            };
        });
}

function sanitize(v) {
    var x = (v || '').replace(/[^a-zA-Z0-9_]/g, '_');
    return x || 'Component';
}

function buildComponentJson(systemName, components) {
    return JSON.stringify({
        system: systemName || 'SystemDesign',
        generatedAt: new Date().toISOString(),
        components: components
    }, null, 2);
}

function buildComponentHeader(systemName, components) {
    var guard = sanitize(systemName || 'SystemDesign').toUpperCase() + '_H';
    var lines = ['// Auto-generated from Component Decomposition', '#ifndef ' + guard, '#define ' + guard, ''];
    components.forEach(function(c) {
        var cls = sanitize(c.name);
        lines.push('class ' + cls + ' {');
        lines.push('public:');
        lines.push('    void initialize();');
        lines.push('    void execute();');
        lines.push('    void shutdown();');
        lines.push('};');
        lines.push('');
    });
    lines.push('#endif // ' + guard);
    return lines.join('\n');
}

function buildComponentSource(systemName, components) {
    var headerName = sanitize(systemName || 'SystemDesign') + '.h';
    var lines = ['// Auto-generated from Component Decomposition', '#include "' + headerName + '"', ''];
    components.forEach(function(c) {
        var cls = sanitize(c.name);
        lines.push('void ' + cls + '::initialize() {');
        lines.push('    // Responsibility: ' + c.responsibility);
        if (c.interface) { lines.push('    // Interface: ' + c.interface); }
        lines.push('}');
        lines.push('');
        lines.push('void ' + cls + '::execute() {');
        lines.push('    // TODO: implement execution logic');
        lines.push('}');
        lines.push('');
        lines.push('void ' + cls + '::shutdown() {');
        lines.push('    // TODO: release resources');
        lines.push('}');
        lines.push('');
    });
    return lines.join('\n');
}

function generateComponentArtifacts(systemName, raw) {
    var components = parseComponents(raw);
    return {
        components: components,
        json: buildComponentJson(systemName, components),
        header: buildComponentHeader(systemName, components),
        source: buildComponentSource(systemName, components)
    };
}

function componentGenerateAndRender() {
    var name = document.getElementById('comp-system-name').value.trim() || 'SystemDesign';
    var raw = document.getElementById('comp-list').value;
    var type = document.getElementById('comp-output-type').value;
    var out = generateComponentArtifacts(name, raw);
    var display = type === 'source' ? out.source : (type === 'header' ? out.header : out.json);
    var target = document.getElementById('comp-code-output');
    target.textContent = display;
    target.dataset.content = display;
}

function copyComponentCode() {
    var target = document.getElementById('comp-code-output');
    var content = target.dataset.content || target.textContent || '';
    if (!content) { return; }
    navigator.clipboard.writeText(content);
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        parseComponents: parseComponents,
        buildComponentJson: buildComponentJson,
        buildComponentHeader: buildComponentHeader,
        buildComponentSource: buildComponentSource,
        generateComponentArtifacts: generateComponentArtifacts
    };
}
