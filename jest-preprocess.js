const babelOptions = {
  presets: [['@babel/preset-env', {targets: {node: 'current'}, modules: 'commonjs'}], 'babel-preset-gatsby'],
}

module.exports = require('babel-jest').default.createTransformer(babelOptions)
