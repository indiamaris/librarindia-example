const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'librarindia-ui.js',
    library: 'LibrarindiaUI',
    libraryTarget: 'umd',
    globalObject: 'this'
  },
  module: {
    rules: [
      {
        test: /\.css$/,
        use: [
          'style-loader',
          'css-loader'
        ]
      }
    ]
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './src/demo.html',
      filename: 'index.html'
    })
  ],
  devServer: {
    static: './dist',
    hot: true,
    port: 3000,
    open: true
  },
  mode: 'development'
};
