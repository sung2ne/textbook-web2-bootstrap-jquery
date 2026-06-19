const webpack = require('webpack');
const path = require('path');
const dotenv = require('dotenv');

module.exports = (env, argv) => {
  // 모드에 따라 다른 환경 변수 로드
  const envFile = argv.mode === 'production' 
    ? '.env.production' 
    : '.env.development';
  
  const envVars = dotenv.config({ path: envFile }).parsed;
  
  return {
    entry: './src/js/main.js',
    output: {
      filename: 'bundle.js',
      path: path.resolve(__dirname, 'dist'),
      clean: true  // 빌드 전 dist 폴더 정리
    },
    plugins: [
      new webpack.DefinePlugin({
        'process.env': JSON.stringify(envVars)
      })
    ],
    optimization: {
      minimize: argv.mode === 'production'
    }
  };
};
