import path from "node:path";
import { fileURLToPath } from "node:url";
import HtmlWebpackPlugin from "html-webpack-plugin";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default {
	mode: "development",
	entry: {
		main: "./src/index.js",
	},
	output: {
		path: path.resolve(__dirname, "dist"),
		filename: "[name][contenthash].js",
		cssFilename: "styles[contenthash].css",
		clean: true,
		assetModuleFilename: "asset/[name][contenthash][ext]",
	},
	devtool: false, // "source-map" or false, for production change it to false
	devServer: {
		static: {
			directory: path.resolve(__dirname, "dist"),
		},
		watchFiles: ["./src/template.html"],
		port: 3300,
		open: true,
		hot: true,
		compress: true,
		historyApiFallback: true,
	},
	module: {
		rules: [
			{
				test: /\.html$/i, // Detects and resolved the images linked in template.html file.
				use: ["html-loader"],
			},
			{
				test: /\.(png|svg|jpg|jpeg|gif)$/i,
				type: "asset/resource",
			},
		],
	},
	plugins: [
		new HtmlWebpackPlugin({
			title: "webpack App",
			filename: "index.html",
			template: "src/template.html",
		}),
	],
};
