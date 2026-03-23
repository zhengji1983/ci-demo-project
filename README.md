# CI Demo Project

演示如何在 GitHub 上配置 CI，实现提交时自动运行单元测试和覆盖率检查。

## 项目结构

```
ci-demo-project/
├── .github/
│   └── workflows/
│       └── ci.yml          # GitHub Actions 配置
├── __tests__/
│   ├── calculator.test.js  # 计算器测试
│   └── stringUtils.test.js # 字符串工具测试
├── src/
│   ├── calculator.js       # 计算器模块
│   ├── stringUtils.js      # 字符串工具模块
│   └── index.js            # 入口文件
├── jest.config.js          # Jest 配置（含覆盖率门槛）
└── package.json
```

## 快速开始

```bash
# 安装依赖
npm install

# 运行测试
npm test

# 运行测试并生成覆盖率报告
npm run test:coverage
```

## CI 工作原理

### 触发条件
- 向 `main` 分支发起 Pull Request
- 直接推送到 `main` 分支

### 检查流程
1. **单元测试**: 运行所有测试用例
2. **覆盖率检查**: 验证代码覆盖率是否达标

### 覆盖率门槛
- 分支覆盖率 (Branches): **≥ 80%**
- 函数覆盖率 (Functions): **≥ 80%**
- 行覆盖率 (Lines): **≥ 80%**
- 语句覆盖率 (Statements): **≥ 80%**

### 失败场景
- ❌ 任何单元测试失败 → PR 无法合并
- ❌ 覆盖率低于 80% → PR 无法合并

## 如何保护分支

1. 进入 GitHub 仓库 → Settings → Branches
2. 点击 "Add rule" 添加保护规则
3. 勾选以下选项：
   - ✅ "Require a pull request before merging"
   - ✅ "Require status checks to pass before merging"
   - ✅ 选择 "CI - Test & Coverage" 和 "Coverage Threshold Check"
   - ✅ "Require branches to be up to date before merging"

## 故意让测试失败

`calculator.js` 中的 `power` 函数**没有测试**，这会导致覆盖率低于 80%，CI 会失败。

添加以下测试到 `__tests__/calculator.test.js` 来修复：

```javascript
describe('power', () => {
  test('should calculate power', () => {
    expect(power(2, 3)).toBe(8);
  });
});
```
