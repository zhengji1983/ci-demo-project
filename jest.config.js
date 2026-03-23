// Jest 配置文件
module.exports = {
  // 测试环境
  testEnvironment: 'node',
  
  // 测试文件匹配模式
  testMatch: [
    '**/__tests__/**/*.test.js'
  ],
  
  // 覆盖率收集目录
  collectCoverageFrom: [
    'src/**/*.js',
    '!src/index.js'  // 排除入口文件
  ],
  
  // 覆盖率报告输出目录
  coverageDirectory: 'coverage',
  
  // 覆盖率报告格式
  coverageReporters: [
    'text',
    'text-summary',
    'lcov',
    'html'
  ],
  
  // 覆盖率门槛配置 - 这是关键！
  // 如果任何指标低于此值，测试将失败
  coverageThreshold: {
    global: {
      branches: 80,    // 分支覆盖率 >= 80%
      functions: 80,   // 函数覆盖率 >= 80%
      lines: 80,       // 行覆盖率 >= 80%
      statements: 80   // 语句覆盖率 >= 80%
    }
  },
  
  // 详细的测试报告
  verbose: true
};
