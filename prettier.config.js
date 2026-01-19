/** @type {import("prettier").Config} */
export default {
  // 基础格式化选项
  semi: true,                    // 使用分号
  singleQuote: true,            // 使用单引号
  quoteProps: 'as-needed',      // 仅在需要时为对象属性添加引号
  trailingComma: 'es5',         // 在ES5中有效的尾随逗号
  
  // 缩进和空格
  tabWidth: 2,                  // 缩进宽度为2个空格
  useTabs: false,               // 使用空格而不是制表符
  
  // 行长度
  printWidth: 80,               // 每行最大字符数
  
  // JSX 特定选项
  jsxSingleQuote: true,         // JSX中使用单引号
  bracketSameLine: false,       // JSX标签的>放在新行
  
  // 其他选项
  bracketSpacing: true,         // 对象字面量的括号间添加空格
  arrowParens: 'avoid',         // 箭头函数参数仅在必要时添加括号
  endOfLine: 'lf',              // 使用LF换行符
  
  // 文件覆盖配置
  overrides: [
    {
      files: '*.json',
      options: {
        printWidth: 120,        // JSON文件允许更长的行
      },
    },
    {
      files: '*.md',
      options: {
        printWidth: 100,        // Markdown文件允许稍长的行
        proseWrap: 'preserve',  // 保持Markdown的换行
      },
    },
  ],
};