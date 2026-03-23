# GitHub 分支保护规则配置指南

## 目标
确保只有通过 CI 检查的代码才能合并到 main 分支。

## 配置步骤

### 1. 推送代码到 GitHub

```bash
cd ci-demo-project
git init
git add .
git commit -m "Initial commit with CI setup"
git branch -M main

# 创建 GitHub 仓库（通过网页或 gh CLI）
gh repo create ci-demo-project --public --push --source=.
```

### 2. 配置分支保护规则

1. 打开 GitHub 仓库页面
2. 点击 **Settings** → **Branches**
3. 点击 **Add rule** 按钮
4. 在 "Branch name pattern" 输入：`main`
5. 勾选以下选项：

#### 基本保护
- ✅ **Require a pull request before merging**
  - ✅ Require approvals (建议至少 1 人)
  - ✅ Dismiss stale PR approvals when new commits are pushed

#### 状态检查（关键！）
- ✅ **Require status checks to pass before merging**
  - ✅ **Require branches to be up to date before merging**
  - 在搜索框中搜索并勾选：
    - `Run Tests & Check Coverage` (test 任务)
    - `Coverage Threshold Check` (coverage-check 任务)

#### 其他建议
- ✅ **Restrict pushes that create files larger than 100 MB**
- ✅ **Allow force pushes** → 建议不勾选（生产环境）
- ✅ **Allow deletions** → 建议不勾选

6. 点击 **Create** 保存规则

### 3. 测试保护规则

#### 场景 1：直接推送 main（应该失败）
```bash
git checkout main
echo "// test" >> src/calculator.js
git add . && git commit -m "Test direct push"
git push origin main  # ❌ 会被拒绝
```

#### 场景 2：PR 测试失败（无法合并）
```bash
git checkout -b feature/failing-test
# 修改测试使其失败
npm test  # 本地先验证测试失败
git push origin feature/failing-test
# 在 GitHub 创建 PR → CI 失败 → ❌ 无法合并
```

#### 场景 3：PR 覆盖率不足（无法合并）
```bash
git checkout -b feature/low-coverage
# 添加新函数但不写测试
git push origin feature/low-coverage
# 在 GitHub 创建 PR → 覆盖率 < 80% → ❌ 无法合并
```

#### 场景 4：PR 通过所有检查（可以合并）
```bash
git checkout -b feature/good-pr
# 添加新功能 + 完整测试
git push origin feature/good-pr
# 在 GitHub 创建 PR → CI 通过 → ✅ 可以合并
```

## 查看 CI 状态

在 PR 页面可以看到：
- 底部的检查列表
- 点击 "Details" 查看详细日志
- 覆盖率报告会在日志中显示

## 覆盖率报告解读

```
----------|---------|----------|---------|---------|-------------------
File      | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
----------|---------|----------|---------|---------|-------------------
All files |   85.71 |    75.00 |   80.00 |   85.71 |
```

- **% Stmts**: 语句覆盖率
- **% Branch**: 分支覆盖率（if/else, switch等）
- **% Funcs**: 函数覆盖率
- **% Lines**: 行覆盖率

## 调整覆盖率门槛

编辑 `jest.config.js`：

```javascript
coverageThreshold: {
  global: {
    branches: 90,    // 提高门槛到 90%
    functions: 90,
    lines: 90,
    statements: 90
  }
}
```

或针对特定文件：

```javascript
coverageThreshold: {
  global: {
    branches: 80,
    functions: 80,
    lines: 80,
    statements: 80
  },
  './src/calculator.js': {
    branches: 100,   // 核心模块要求 100%
    functions: 100,
    lines: 100,
    statements: 100
  }
}
```
