// webpack.common.js
import path from "node:path";
import HtmlWebpackPlugin from "html-webpack-plugin";

export default {
  entry: "./src/js/index.js",
  output: {
    filename: "js/[name].[contenthash].js",
    path: path.resolve(import.meta.dirname, "dist"),
    clean: true,
  },

  plugins: [
    new HtmlWebpackPlugin({
      template: "./src/template.html",
    }),
  ],
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader"],
      },
      {
        test: /\.html$/i,
        use: ["html-loader"],
      },
      {
        test: /\.(png|svg|jpg|jpeg|gif|webp|avif|ico)$/i,
          type: "asset/resource",
	  generator:{
	      filename:"images/[name].[contenthash][ext]",
	  },
      },
	{
	    test:/\.(woff|woff2|ttf|otf)$/i,
	    type:"asset/resource",
	    generator:{
		filename:"fonts/[name].[contenthash].[ext]",
	    },
  }
    ],
  },
};
