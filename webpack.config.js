const path = require("path");
const {EsbuildPlugin} = require("esbuild-loader");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const CopyPlugin = require("copy-webpack-plugin");
const ZipPlugin = require("zip-webpack-plugin");

module.exports = (env, argv) => {
    const production = argv.mode === "production";
    return {
        mode: argv.mode || "development",
        devtool: production ? false : "inline-source-map",
        entry: path.resolve(__dirname, "src/index.ts"),
        output: {
            filename: production ? "dist/index.js" : "index.js",
            path: path.resolve(__dirname),
            libraryTarget: "commonjs2",
            clean: false,
        },
        externals: {
            siyuan: "siyuan",
        },
        optimization: {
            minimize: production,
            minimizer: [new EsbuildPlugin()],
        },
        resolve: {
            extensions: [".ts", ".scss", ".js"],
        },
        module: {
            rules: [
                {
                    test: /\.ts$/,
                    include: [path.resolve(__dirname, "src")],
                    use: [{loader: "esbuild-loader", options: {target: "es2021"}}],
                },
                {
                    test: /\.scss$/,
                    include: [path.resolve(__dirname, "src")],
                    use: [MiniCssExtractPlugin.loader, "css-loader", "sass-loader"],
                },
            ],
        },
        plugins: [
            new MiniCssExtractPlugin({filename: production ? "dist/index.css" : "index.css"}),
            ...(production ? [
                new CopyPlugin({
                    patterns: [
                        {from: "plugin.json", to: "dist/"},
                        {from: "README*.md", to: "dist/"},
                        {from: "LICENSE", to: "dist/"},
                    ],
                }),
                new ZipPlugin({
                    filename: "package.zip",
                    algorithm: "gzip",
                    include: [/dist/],
                    path: __dirname,
                    pathMapper: assetPath => assetPath.replace(/^dist\//, ""),
                }),
            ] : []),
        ],
    };
};
