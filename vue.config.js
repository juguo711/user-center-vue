const { defineConfig } = require("@vue/cli-service");
module.exports = defineConfig({
  transpileDependencies: true,
  lintOnSave: "warning",
});

// // vue.config.js
// module.exports = {
//   devServer: {
//     proxy: {
//       "/api": {
//         target: "http://localhost:8080", // 后端服务的真实域名+端口
//         changeOrigin: true,
//       },
//     },
//   },
// };
