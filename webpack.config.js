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
          {
            loader: 'css-loader',
            options: {
              importLoaders: 1,
              sourceMap: true
            }
          }
        ]
      }
    ]
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './src/demo.html',
      filename: 'index.html',
      inject: 'head'
    })
  ],
  devServer: {
    static: './dist',
    hot: true,
    port: 3000,
    open: true
  },
  mode: 'development',
  devtool: 'source-map'
};
