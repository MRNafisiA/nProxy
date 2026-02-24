module.exports = {
    entry: './dist/index.js',
    mode: 'production',
    target: 'node',
    output: {
        path: `${__dirname}/build`,
        filename: 'index.js'
    },
    externals: ({ request }, callback) => {
        const externals = ['utf-8-validate', 'bufferutil'];
        if (externals.includes(request)) {
            return callback(null, 'commonjs ' + request);
        }
        callback();
    },
    optimization: {
        minimize: true,
        nodeEnv: 'production'
    }
};
