# H5出货单按需打印系统

这是一个完整的H5出货单页面按需打印解决方案，支持单个订单打印、批量打印、打印预览等功能。

## 功能特性

### 🖨️ 核心打印功能
- **单个订单打印**: 支持打印当前显示的出货单
- **批量打印**: 支持选择多个订单进行批量打印
- **打印预览**: 打印前可预览打印效果
- **打印状态监控**: 实时显示打印状态和进度

### 🎛️ 打印控制
- **打印份数控制**: 可设置打印份数（1-10份）
- **自动打印**: 支持自动打印模式
- **打印取消**: 可随时取消正在进行的打印任务
- **打印机状态检查**: 检查打印机是否就绪

### 📱 响应式设计
- **移动端适配**: 完美支持手机、平板等移动设备
- **触摸友好**: 优化的触摸交互体验
- **自适应布局**: 根据屏幕尺寸自动调整布局

## 文件结构

```
├── components/
│   └── DeliveryOrder.jsx          # 出货单主组件
├── hooks/
│   └── usePrintControl.js         # 打印控制Hook
├── styles/
│   └── DeliveryOrder.css          # 样式文件
├── utils/
│   └── printerUtils.js            # 打印机工具类
├── pages/
│   └── delivery-order.js          # 页面入口
└── README.md                      # 说明文档
```

## 使用方法

### 1. 基本使用

```jsx
import DeliveryOrder from './components/DeliveryOrder';

const orderData = {
  id: 'ORD-2024-001',
  orderNumber: 'SO-2024-001',
  date: '2024-01-15',
  customer: '客户名称',
  items: [
    {
      name: '商品名称',
      specification: '规格',
      quantity: 1,
      price: 100.00,
      total: 100.00
    }
  ],
  subtotal: 100.00,
  shipping: 10.00,
  total: 110.00
};

function App() {
  return <DeliveryOrder orderData={orderData} />;
}
```

### 2. 使用打印控制Hook

```jsx
import { usePrintControl } from './hooks/usePrintControl';

function MyComponent() {
  const { 
    isPrinting, 
    printOrder, 
    printMultipleOrders,
    cancelPrint 
  } = usePrintControl();

  const handlePrint = async () => {
    try {
      await printOrder(printElementRef.current);
      console.log('打印成功');
    } catch (error) {
      console.error('打印失败:', error);
    }
  };

  return (
    <div>
      <button onClick={handlePrint} disabled={isPrinting}>
        {isPrinting ? '打印中...' : '打印'}
      </button>
    </div>
  );
}
```

### 3. 批量打印管理

```jsx
import { batchPrintManager } from './utils/printerUtils';

// 添加订单到打印队列
batchPrintManager.addToQueue(orderData);

// 处理打印队列
const results = await batchPrintManager.processQueue({
  copies: 2,
  autoClose: true
});

// 检查打印结果
results.forEach(result => {
  if (result.success) {
    console.log(`订单 ${result.order.orderNumber} 打印成功`);
  } else {
    console.error(`订单 ${result.order.orderNumber} 打印失败:`, result.error);
  }
});
```

## API 参考

### usePrintControl Hook

| 方法 | 参数 | 返回值 | 说明 |
|------|------|--------|------|
| `printOrder` | `(element, options)` | `Promise<void>` | 打印单个订单 |
| `printMultipleOrders` | `(orders, options)` | `Promise<void>` | 批量打印订单 |
| `cancelPrint` | - | `void` | 取消当前打印任务 |
| `checkPrinterStatus` | - | `Promise<Object>` | 检查打印机状态 |
| `getPrinterList` | - | `Promise<Array>` | 获取打印机列表 |

### 打印选项 (options)

```javascript
{
  copies: 1,           // 打印份数
  orderId: 'string',   // 订单ID
  batchId: 'string',   // 批次ID
  autoClose: true      // 是否自动关闭打印窗口
}
```

### 订单数据结构

```javascript
{
  id: 'string',                    // 订单唯一标识
  orderNumber: 'string',           // 订单号
  date: 'string',                  // 日期
  customer: 'string',              // 客户名称
  items: [                         // 商品列表
    {
      name: 'string',              // 商品名称
      specification: 'string',     // 规格
      quantity: number,            // 数量
      price: number,               // 单价
      total: number                // 小计
    }
  ],
  subtotal: number,                // 小计
  shipping: number,                // 运费
  total: number,                   // 总计
  relatedOrders: [                 // 相关订单（用于批量打印）
    {
      id: 'string',
      orderNumber: 'string',
      customer: 'string',
      date: 'string'
    }
  ]
}
```

## 样式定制

### CSS 变量

```css
:root {
  --primary-color: #1890ff;        /* 主色调 */
  --success-color: #52c41a;        /* 成功色 */
  --error-color: #ff4d4f;          /* 错误色 */
  --warning-color: #faad14;        /* 警告色 */
  --text-color: #333;              /* 文字颜色 */
  --border-color: #d9d9d9;         /* 边框颜色 */
  --background-color: #f5f5f5;     /* 背景颜色 */
}
```

### 打印样式

打印样式已针对A4纸张进行优化，包括：
- 210mm 最大宽度
- 20mm 边距
- 优化的字体大小和行高
- 清晰的边框和分隔线

## 浏览器兼容性

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ 移动端浏览器

## 注意事项

1. **弹窗权限**: 打印功能需要浏览器允许弹窗，请确保网站有弹窗权限
2. **打印机设置**: 建议在打印前检查默认打印机设置
3. **网络环境**: 批量打印时建议在稳定的网络环境下使用
4. **移动端**: 移动端打印功能依赖于浏览器的打印支持

## 故障排除

### 常见问题

**Q: 点击打印按钮没有反应？**
A: 检查浏览器是否阻止了弹窗，需要在浏览器设置中允许该网站的弹窗。

**Q: 打印出来的格式不正确？**
A: 检查打印机的纸张设置，建议使用A4纸张，并确保打印缩放设置为100%。

**Q: 批量打印时部分订单失败？**
A: 可能是打印机队列过载，建议减少批量打印的数量或增加打印间隔。

**Q: 移动端无法打印？**
A: 移动端打印功能依赖于浏览器支持，建议使用Chrome或Safari浏览器。

## 更新日志

### v1.0.0 (2024-01-15)
- ✨ 初始版本发布
- 🖨️ 支持单个订单打印
- 📦 支持批量打印
- 👀 支持打印预览
- 📱 响应式设计
- 🎨 完整的样式系统