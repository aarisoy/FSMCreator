const {
  parseFlowSteps,
  buildFlowPseudoCode,
  buildFlowCpp,
  generateFlowArtifacts
} = require('../js/flow_codegen');

describe('flow codegen', () => {
  test('parseFlowSteps parses pipe syntax', () => {
    const steps = parseFlowSteps('Start|process|S2\nCheck|decision|S3');
    expect(steps).toHaveLength(2);
    expect(steps[1].type).toBe('decision');
    expect(steps[0].id).toBe('S1');
  });

  test('buildFlowPseudoCode includes BEGIN/END', () => {
    const txt = buildFlowPseudoCode('Demo', [{ id: 'S1', type: 'process', title: 'Start', next: 'END' }]);
    expect(txt).toContain('FLOW Demo');
    expect(txt).toContain('BEGIN');
    expect(txt).toContain('END');
  });

  test('buildFlowCpp emits class and run method', () => {
    const cpp = buildFlowCpp('DemoRunner', [{ id: 'S1', type: 'process', title: 'Start', next: 'END' }]);
    expect(cpp).toContain('class DemoRunner');
    expect(cpp).toContain('bool run');
  });

  test('generateFlowArtifacts returns output formats', () => {
    const out = generateFlowArtifacts('Demo', 'Start|process|END');
    expect(out.pseudo).toContain('FLOW Demo');
    expect(out.cpp).toContain('Auto-generated from Flowchart Creator');
  });
});
