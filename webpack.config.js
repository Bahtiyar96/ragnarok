const HtmlWebpackPlugin = require('html-webpack-plugin');
const path = require('path');

module.exports = {
   entry: {
      app: "./src/assets/js/index.js"
   },
   output: {
      clean: true,
      filename: "[name].bundle.js",
      path: path.resolve(__dirname, 'docs')
   },
   mode: 'development',
   devServer: {
      static: "./src",
      compress: true,
      port: 9000,
      hot: true
   },
   module: {
      rules: [
         {
            test: /\.(s[ac]ss|css)$/i,
            use: ["style-loader", "css-loader", "sass-loader"]
         },
         {
            test: /\.(png|svg|jpg|jpeg|gif)$/i,
            type: "asset/resource",
         },
         {
            test: /\.mjs$/,
            include: /node_modules/,
            type: 'javascript/auto',
         },
      ]
   },
   plugins: [
      new HtmlWebpackPlugin({
         title: "God Of War",
         template: 'src/index.html'
      }),
   ]
}