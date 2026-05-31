import HtmlWebpackPlugin from "html-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import path from "path";

export default {
  mode: "development",
  devtool: "source-map",
  // entry defaults to ./src/index.js
  plugins: [
    new HtmlWebpackPlugin({
      template: path.resolve("src/html/index.html"),
    }),
    new MiniCssExtractPlugin(),
  ],
  module: {
    rules: [
      {
        test: /\.s?css$/i,
        use: [
          MiniCssExtractPlugin.loader,
          "css-loader",
          {
            loader: "sass-loader",
            options: {
              sassOptions: {
                quietDeps: true, // silence warnings coming from node_modules (Bootstrap)
                silenceDeprecations: ["import"], // Bootstrap still uses @import
              },
            },
          },
        ],
      },
      {
        test: /\.(png|svg|jpe?g|gif|woff2?|eot|ttf|otf)$/i,
        type: "asset",
      },
    ],
  },
  devServer: {
    static: { directory: path.resolve("dist") },
    liveReload: true,
    open: true,
    port: 9000,
    client: {
      overlay: { errors: true, warnings: false },
    },
  },
  output: {
    clean: true,
  },
};
