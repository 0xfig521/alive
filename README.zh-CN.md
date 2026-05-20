# Alive - 生命对象协议

Sui 原生协议，链上对象可以进化、变异、建立关系。React 前端 + Sui Move 智能合约。

Alive 展示了链上对象作为生命实体：它们会老化、改变情绪、变异、发出 AI 风格的思想，并建立关系边。此 MVP 在演示模式下运行，使用确定性的本地状态，因此评委无需部署后端或 Move 包即可理解产品理念。

## 快速开始

```bash
vp install
vp dev --host 127.0.0.1
```

开发服务器默认地址：`http://127.0.0.1:5173/`。

## Sui 测试网

Alive Move 包已部署到 Sui 测试网：

```text
Package ID: 0xb05bd36d66d31216d696d4eb0770c9338f19af32de5c24952c339ca55c162cd0
ProtocolCap: 0x83ea73fec3023703ef3f210abcb04c8a4c4430abcd85747fcc5b13fea2cc1195
Publish digest: AT1dSPQimawwm7Hfuqcmfmq8RLbyw4VfQUecL7cQxz9h
Publisher: 0x366c943c11a541396fe586f8179a6fd1c237064b9bfd44cb7efd7255dad91314
```

前端测试网配置位于 `.env.local`：

```bash
VITE_SUI_NETWORK=testnet
VITE_ALIVE_PACKAGE_ID=0xb05bd36d66d31216d696d4eb0770c9338f19af32de5c24952c339ca55c162cd0
```

本地构建 Move 包：

```bash
cd move
sui move build
```

如需发布新包：

```bash
SSL_CERT_FILE=/opt/homebrew/etc/ca-certificates/cert.pem sui client publish move --gas-budget 100000000
```

## 国际化

项目支持中英文切换。语言切换按钮位于顶部导航栏。

翻译文件位于：

- `src/locales/en/common.json` - 英文翻译
- `src/locales/zh/common.json` - 中文翻译

## 验证

```bash
vp check
vp build
vp test
```

`vp test` 当前报告无测试文件。在后端 API 契约或生命周期 reducer 从演示模式升级为生产逻辑后添加测试。

## 已实现的 MVP 功能

- 生命对象世界画布，带有脉动的可变对象
- 通过 Zustand store 实现实时生命周期模拟
- 对象检查器，显示能量、声望、年龄、情绪、阶段、DNA、思想和 Sui 对象 ID
- 可选择激活状态的对象网格
- 实时生态系统动态
- 变异事件动态
- React Flow 关系图谱
- 对象、世界、关系、变异和对象详情页面路由
- 响应式桌面和移动布局
- Sui dApp Kit React 钱包连接（测试网）
- 钱包签名 PTB，通过 `alive::protocol::create_object` 铸造选中的演示对象
- Sui Move 包，包含 `LivingObject`、`Relationship`、`MutationEvent`、生命周期事件和权限门控的中继函数

## 生产集成要点

- 将 `src/data/alive.ts` 替换为 Bun + Hono 服务的 API 数据
- 将生命周期 tick 逻辑从 `src/stores/world.store.ts` 移至 `/api/events/stream` SSE 更新
- 使用中继后端的 `ProtocolCap` 调用 `update_lifecycle`、`create_relationship` 和 `create_mutation_event`
- 用测试网事件查询的对象 ID 替换演示 Sui ID

## 架构

```
src/
├── App.tsx              # 所有路由、页面和 UI 组件（单文件）
├── main.tsx             # React 根组件，包含 DAppKitProvider、QueryClientProvider、BrowserRouter
├── lib/sui.ts           # Sui 客户端设置、dAppKit 配置、铸造 PTB 构建器
├── lib/i18n.ts          # 国际化配置
├── stores/world.store.ts # Zustand store，包含 3 秒生命周期 tick 模拟
├── hooks/use-lifecycle.ts # 驱动生命周期 tick 的间隔 hook
├── data/alive.ts        # 演示数据（对象、关系、变异）
├── types.ts             # LivingObject、Relationship、MutationEvent、WorldEvent 类型
├── locales/             # 国际化翻译文件
│   ├── en/common.json
│   └── zh/common.json
└── components/
    ├── wallet/          # 钱包连接按钮和铸造交易 UI
    └── LanguageSwitcher.tsx # 语言切换组件

move/
├── sources/protocol.move # LivingObject、Relationship、MutationEvent 结构体 + 权限门控函数
├── Move.toml             # 包配置（edition 2024，无依赖）
└── Published.toml        # 测试网部署元数据
```
