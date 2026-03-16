// flow_codegen.js — code generation for flowchart tool

function parseFlowSteps(raw) {
    if (typeof raw !== 'string') { return []; }
    return raw.split('\n').map(function(line) { return line.trim(); })
        .filter(function(line) { return line.length > 0; })
        .map(function(line, idx) {
            var parts = line.split('|').map(function(p) { return p.trim(); });
            return {
                id: 'S' + (idx + 1),
                title: parts[0] || ('Step' + (idx + 1)),
                type: (parts[1] || 'process').toLowerCase(),
                next: parts[2] || ''
            };
        });
}

function buildFlowPseudoCode(name, steps) {
    var lines = [];
    lines.push('FLOW ' + (name || 'FlowDesign'));
    lines.push('BEGIN');
    steps.forEach(function(step) {
        lines.push('  [' + step.id + '] ' + step.type.toUpperCase() + ' ' + step.title);
        if (step.next) { lines.push('     -> ' + step.next); }
    });
    lines.push('END');
    return lines.join('\n');
}

function sanitizeIdentifier(v) {
    return (v || '').replace(/[^a-zA-Z0-9_]/g, '_');
}

function buildFlowCpp(name, steps) {
    var className = sanitizeIdentifier(name || 'FlowRunner');
    if (!className) { className = 'FlowRunner'; }
    var lines = [];
    lines.push('// Auto-generated from Flowchart Creator');
    lines.push('#pragma once');
    lines.push('#include <string>');
    lines.push('');
    lines.push('class ' + className + ' {');
    lines.push('public:');
    lines.push('  bool run(const std::string& input) {');
    lines.push('    std::string state = "' + (steps[0] ? sanitizeIdentifier(steps[0].id) : 'S1') + '";');
    lines.push('    while (true) {');
    steps.forEach(function(step, idx) {
        var key = sanitizeIdentifier(step.id);
        lines.push((idx === 0 ? '      if' : '      else if') + ' (state == "' + key + '") { // ' + step.title);
        if (step.type === 'decision') {
            lines.push('        // TODO: replace with domain condition for ' + step.title);
            lines.push('        bool decision = !input.empty();');
            lines.push('        state = decision ? "' + sanitizeIdentifier(step.next || step.id) + '" : "END";');
        } else {
            lines.push('        // TODO: execute step logic for ' + step.title);
            lines.push('        state = "' + sanitizeIdentifier(step.next || 'END') + '";');
        }
        lines.push('      }');
    });
    lines.push('      else { return state == "END"; }');
    lines.push('    }');
    lines.push('  }');
    lines.push('};');
    return lines.join('\n');
}

function generateFlowArtifacts(name, stepsRaw) {
    var steps = parseFlowSteps(stepsRaw);
    return {
        steps: steps,
        pseudo: buildFlowPseudoCode(name, steps),
        cpp: buildFlowCpp(name, steps)
    };
}

function flowGenerateAndRender() {
    var name = document.getElementById('flow-name').value.trim() || 'FlowDesign';
    var raw = document.getElementById('flow-steps').value;
    var tab = document.getElementById('flow-output-type').value;
    var out = generateFlowArtifacts(name, raw);
    var display = tab === 'cpp' ? out.cpp : out.pseudo;
    var target = document.getElementById('flow-code-output');
    target.textContent = display;
    target.dataset.content = display;
}

function copyFlowCode() {
    var target = document.getElementById('flow-code-output');
    var content = target.dataset.content || target.textContent || '';
    if (!content) { return; }
    navigator.clipboard.writeText(content);
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        parseFlowSteps: parseFlowSteps,
        buildFlowPseudoCode: buildFlowPseudoCode,
        buildFlowCpp: buildFlowCpp,
        generateFlowArtifacts: generateFlowArtifacts
    };
}
