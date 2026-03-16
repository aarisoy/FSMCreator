const {
  parseComponents,
  buildComponentHeader,
  buildComponentSource,
  generateComponentArtifacts
} = require('../js/component_codegen');

describe('component codegen', () => {
  test('parseComponents parses rows', () => {
    const comps = parseComponents('UILayer|Collect events|IUser\nCore|Run logic|ICore');
    expect(comps).toHaveLength(2);
    expect(comps[0].name).toBe('UILayer');
  });

  test('header includes class declarations', () => {
    const hdr = buildComponentHeader('MySystem', [{ name: 'UILayer', responsibility: 'UI', interface: 'IUser' }]);
    expect(hdr).toContain('#ifndef MYSYSTEM_H');
    expect(hdr).toContain('class UILayer');
  });

  test('source includes implementation stubs', () => {
    const src = buildComponentSource('MySystem', [{ name: 'UILayer', responsibility: 'UI', interface: 'IUser' }]);
    expect(src).toContain('#include "MySystem.h"');
    expect(src).toContain('void UILayer::execute()');
  });

  test('generateComponentArtifacts contains json/header/source', () => {
    const out = generateComponentArtifacts('MySystem', 'UILayer|UI|IUser');
    expect(out.json).toContain('"system": "MySystem"');
    expect(out.header).toContain('class UILayer');
    expect(out.source).toContain('Responsibility: UI');
  });
});
