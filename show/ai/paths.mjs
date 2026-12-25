// The puppets are made of paths, which only a browser has. Reading a script needs their names, not their looks.
globalThis.Path2D ??= class { moveTo() {} lineTo() {} quadraticCurveTo() {} closePath() {} };
