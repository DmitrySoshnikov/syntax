/**
 * The MIT License (MIT)
 * Copyright (c) 2015-present Dmitry Soshnikov <dmitry.soshnikov@gmail.com>
 */

const pkg = require('../../../package.json');

describe('syntax-cli', () => {
  it('prints the version with -v', () => {
    const argv = process.argv;
    const info = jest.spyOn(console, 'info').mockImplementation(() => {});

    try {
      process.argv = ['node', 'syntax', '-v'];
      jest.isolateModules(() => {
        require('../syntax')();
      });
      expect(info).toHaveBeenCalledWith(`v${pkg.version}`);
    } finally {
      process.argv = argv;
      info.mockRestore();
    }
  });
});
