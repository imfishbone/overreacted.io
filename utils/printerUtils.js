// 打印机工具类
export class PrinterUtils {
  // 检查浏览器打印支持
  static checkPrintSupport() {
    return typeof window !== 'undefined' && window.print;
  }

  // 获取打印机信息
  static async getPrinterInfo() {
    if (!this.checkPrintSupport()) {
      throw new Error('当前浏览器不支持打印功能');
    }

    return {
      supported: true,
      browser: this.getBrowserInfo(),
      platform: navigator.platform,
      userAgent: navigator.userAgent
    };
  }

  // 获取浏览器信息
  static getBrowserInfo() {
    const userAgent = navigator.userAgent;
    
    if (userAgent.includes('Chrome')) {
      return 'Chrome';
    } else if (userAgent.includes('Firefox')) {
      return 'Firefox';
    } else if (userAgent.includes('Safari')) {
      return 'Safari';
    } else if (userAgent.includes('Edge')) {
      return 'Edge';
    } else {
      return 'Unknown';
    }
  }

  // 创建打印预览
  static createPrintPreview(content, options = {}) {
    const previewWindow = window.open('', '_blank', 'width=800,height=600');
    
    if (!previewWindow) {
      throw new Error('无法打开预览窗口');
    }

    const previewHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>打印预览</title>
        <style>
          body {
            font-family: 'Microsoft YaHei', Arial, sans-serif;
            margin: 0;
            padding: 20px;
            background-color: #f5f5f5;
          }
          .preview-container {
            max-width: 210mm;
            margin: 0 auto;
            background: white;
            padding: 20mm;
            box-shadow: 0 0 10px rgba(0,0,0,0.1);
          }
          .preview-actions {
            text-align: center;
            margin-bottom: 20px;
          }
          .preview-btn {
            padding: 10px 20px;
            margin: 0 10px;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 14px;
          }
          .preview-btn.primary {
            background-color: #1890ff;
            color: white;
          }
          .preview-btn.secondary {
            background-color: #52c41a;
            color: white;
          }
          .preview-btn:hover {
            opacity: 0.8;
          }
        </style>
      </head>
      <body>
        <div class="preview-actions">
          <button class="preview-btn primary" onclick="window.print()">打印</button>
          <button class="preview-btn secondary" onclick="window.close()">关闭</button>
        </div>
        <div class="preview-container">
          ${content}
        </div>
      </body>
      </html>
    `;

    previewWindow.document.write(previewHTML);
    previewWindow.document.close();

    return previewWindow;
  }

  // 批量打印管理器
  static createBatchPrintManager() {
    return {
      queue: [],
      isProcessing: false,
      
      addToQueue(order) {
        this.queue.push({
          ...order,
          id: order.id || `order_${Date.now()}_${Math.random()}`,
          status: 'pending'
        });
      },
      
      removeFromQueue(orderId) {
        this.queue = this.queue.filter(order => order.id !== orderId);
      },
      
      clearQueue() {
        this.queue = [];
      },
      
      async processQueue(options = {}) {
        if (this.isProcessing) {
          throw new Error('打印队列正在处理中');
        }

        this.isProcessing = true;
        const results = [];

        try {
          for (let i = 0; i < this.queue.length; i++) {
            const order = this.queue[i];
            order.status = 'printing';
            
            try {
              await this.printSingleOrder(order, options);
              order.status = 'completed';
              results.push({ order, success: true });
            } catch (error) {
              order.status = 'failed';
              results.push({ order, success: false, error });
            }
            
            // 添加延迟避免打印机过载
            if (i < this.queue.length - 1) {
              await new Promise(resolve => setTimeout(resolve, 1000));
            }
          }
        } finally {
          this.isProcessing = false;
        }

        return results;
      },
      
      async printSingleOrder(order, options) {
        // 这里实现单个订单的打印逻辑
        return new Promise((resolve, reject) => {
          const printWindow = window.open('', '_blank');
          if (!printWindow) {
            reject(new Error('无法打开打印窗口'));
            return;
          }

          const printHTML = this.generateOrderPrintHTML(order, options);
          printWindow.document.write(printHTML);
          printWindow.document.close();

          printWindow.onload = () => {
            setTimeout(() => {
              printWindow.print();
              setTimeout(() => {
                printWindow.close();
                resolve();
              }, 1000);
            }, 500);
          };
        });
      },
      
      generateOrderPrintHTML(order, options) {
        return `
          <!DOCTYPE html>
          <html>
          <head>
            <meta charset="utf-8">
            <title>出货单 - ${order.orderNumber}</title>
            <style>
              ${this.getPrintStyles()}
            </style>
          </head>
          <body>
            <div class="print-container">
              <div class="order-header">
                <h1>出货单</h1>
                <div class="order-info">
                  <p>订单号: ${order.orderNumber}</p>
                  <p>日期: ${order.date}</p>
                  <p>客户: ${order.customer}</p>
                </div>
              </div>
              <div class="order-details">
                <table class="order-table">
                  <thead>
                    <tr>
                      <th>商品名称</th>
                      <th>规格</th>
                      <th>数量</th>
                      <th>单价</th>
                      <th>金额</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${order.items.map(item => `
                      <tr>
                        <td>${item.name}</td>
                        <td>${item.specification}</td>
                        <td>${item.quantity}</td>
                        <td>¥${item.price}</td>
                        <td>¥${item.total}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
              <div class="order-summary">
                <div class="summary-row total">
                  <span>总计:</span>
                  <span>¥${order.total}</span>
                </div>
              </div>
              <div class="order-footer">
                <div class="signature-section">
                  <div class="signature-box">
                    <p>发货人签名: _______________</p>
                    <p>日期: _______________</p>
                  </div>
                  <div class="signature-box">
                    <p>收货人签名: _______________</p>
                    <p>日期: _______________</p>
                  </div>
                </div>
              </div>
            </div>
          </body>
          </html>
        `;
      },
      
      getPrintStyles() {
        return `
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          
          body {
            font-family: 'Microsoft YaHei', Arial, sans-serif;
            font-size: 12px;
            line-height: 1.4;
            color: #333;
          }
          
          .print-container {
            max-width: 210mm;
            margin: 0 auto;
            padding: 20mm;
            background: white;
          }
          
          .order-header {
            text-align: center;
            margin-bottom: 20px;
            border-bottom: 2px solid #333;
            padding-bottom: 15px;
          }
          
          .order-header h1 {
            font-size: 24px;
            font-weight: bold;
            margin-bottom: 10px;
          }
          
          .order-info {
            display: flex;
            justify-content: space-between;
            font-size: 14px;
          }
          
          .order-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
          }
          
          .order-table th,
          .order-table td {
            border: 1px solid #333;
            padding: 8px;
            text-align: left;
          }
          
          .order-table th {
            background-color: #f5f5f5;
            font-weight: bold;
          }
          
          .order-summary {
            margin-bottom: 20px;
          }
          
          .summary-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 5px;
            font-size: 14px;
          }
          
          .summary-row.total {
            font-weight: bold;
            font-size: 16px;
            border-top: 1px solid #333;
            padding-top: 5px;
          }
          
          .signature-section {
            display: flex;
            justify-content: space-between;
            margin-top: 30px;
          }
          
          .signature-box {
            width: 45%;
          }
          
          .signature-box p {
            margin-bottom: 20px;
            font-size: 14px;
          }
          
          @media print {
            body {
              margin: 0;
              padding: 0;
            }
            
            .print-container {
              margin: 0;
              padding: 0;
              max-width: none;
            }
          }
        `;
      }
    };
  }

  // 打印状态监控
  static createPrintMonitor() {
    return {
      listeners: [],
      
      addListener(callback) {
        this.listeners.push(callback);
      },
      
      removeListener(callback) {
        this.listeners = this.listeners.filter(listener => listener !== callback);
      },
      
      notify(event, data) {
        this.listeners.forEach(listener => {
          try {
            listener(event, data);
          } catch (error) {
            console.error('Print monitor listener error:', error);
          }
        });
      },
      
      startMonitoring() {
        // 监听打印相关事件
        window.addEventListener('beforeprint', () => {
          this.notify('beforeprint', { timestamp: Date.now() });
        });
        
        window.addEventListener('afterprint', () => {
          this.notify('afterprint', { timestamp: Date.now() });
        });
      }
    };
  }
}

// 导出默认实例
export const printerUtils = new PrinterUtils();
export const batchPrintManager = PrinterUtils.createBatchPrintManager();
export const printMonitor = PrinterUtils.createPrintMonitor();