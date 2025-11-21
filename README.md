# 潮间志 · 最小骨架（React + C++ drogon + MySQL）

本仓库包含：
- backend：C++ drogon 后端（REST API，占位内存实现）
- frontend：React + Vite + TypeScript 前端（含首次启动离线预取）
- database：MySQL 建表脚本（初版 schema.sql）

功能覆盖（MVP 骨架）：
- S1 浏览图鉴：列表/详情/搜索
- S2 二维码扫描：前端解析，后端查询映射
- S3 拍照识别：后端返回候选占位结果；反馈上报占位
- S4 收藏：收藏/取消收藏、收藏列表（内存占位）
- S5 登录鉴权：账号密码登录返回 JWT（内存校验占位）
- 扩展1 管理员审核图鉴：通过/驳回占位接口
- 扩展2 首次启动离线下载：前端调用 /api/offline/bundle 并写入 Cache Storage

## 目录结构

backend/
  CMakeLists.txt
  drogon.json
  src/
    main.cc
    controllers/*.h/.cc
    models/*.h
    utils/*.h

frontend/
  package.json
  vite.config.ts
  tsconfig.json
  index.html
  src/
    main.tsx, App.tsx
    api/*.ts
    pages/*.tsx
    components/*.tsx
    hooks/useOfflinePrefetch.ts
    store/*.ts

database/
  schema.sql

## 运行（Windows PowerShell）

后端（需已安装 CMake、vcpkg 或本地 drogon 依赖；本工程仅提供骨架与占位实现）
1. 创建构建目录并生成
   - cmake -S backend -B build/backend
   - cmake --build build/backend --config Release
2. 运行（可执行文件路径以本地编译结果为准）
   - build/backend/Release/chaointertidal.exe（示例）

前端
1. cd frontend
2. npm install 或 pnpm install
3. npm run dev

注意：
- 当前后端接口返回的是内存假数据，方便前端联调；接入 MySQL 后替换 Repository 实现即可。
- 离线下载为前端 Cache Storage 预取示例，生产可引入 Workbox 做更完整的离线策略。
