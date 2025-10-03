import { useState, useCallback } from 'react';

export const usePrintControl = () => {
  const [isPrinting, setIsPrinting] = useState(false);
  const [printStatus, setPrintStatus] = useState(null);

  // 设置打印状态
  const setStatus = useCallback((type, message) => {
    setPrintStatus({ type, message });
    setTimeout(() => setPrintStatus(null), 3000);
  }, []);

  // 单个订单打印
  const printOrder = useCallback(async (printElement, options = {}) => {
    if (!printElement) {
      throw new Error('打印元素不存在');
    }

    setIsPrinting(true);
    setStatus('info', '准备打印...');

    try {
      // 创建打印窗口
      const printWindow = window.open('', '_blank', 'width=800,height=600');
      
      if (!printWindow) {
        throw new Error('无法打开打印窗口，请检查浏览器弹窗设置');
      }

      // 获取打印内容
      const printContent = printElement.innerHTML;
      
      // 构建打印页面HTML
      const printHTML = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <title>出货单打印 - ${options.orderId || 'Order'}</title>
          <style>
            ${getPrintStyles()}
          </style>
        </head>
        <body>
          <div class="print-container">
            ${printContent}
          </div>
          <script>
            // 打印完成后自动关闭窗口
            window.onload = function() {
              setTimeout(() => {
                window.print();
                setTimeout(() => {
                  window.close();
                }, 1000);
              }, 500);
            };
          </script>
        </body>
        </html>
      `;

      // 写入打印内容
      printWindow.document.write(printHTML);
      printWindow.document.close();

      setStatus('success', '打印任务已发送');
      
    } catch (error) {
      setStatus('error', `打印失败: ${error.message}`);
      throw error;
    } finally {
      setIsPrinting(false);
    }
  }, [setStatus]);

  // 批量打印多个订单
  const printMultipleOrders = useCallback(async (orders, options = {}) => {
    setIsPrinting(true);
    setStatus('info', `准备批量打印 ${orders.length} 个订单...`);

    try {
      const printWindow = window.open('', '_blank', 'width=800,height=600');
      
      if (!printWindow) {
        throw new Error('无法打开打印窗口');
      }

      // 构建批量打印内容
      let batchContent = '';
      orders.forEach((order, index) => {
        batchContent += `
          <div class="batch-order ${index > 0 ? 'page-break' : ''}">
            <div class="order-header">
              <h1>出货单 (${index + 1}/${orders.length})</h1>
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
        `;
      });

      const printHTML = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <title>批量出货单打印 - ${options.batchId}</title>
          <style>
            ${getPrintStyles()}
            .page-break {
              page-break-before: always;
            }
            .batch-order {
              margin-bottom: 20px;
            }
          </style>
        </head>
        <body>
          <div class="print-container">
            ${batchContent}
          </div>
          <script>
            window.onload = function() {
              setTimeout(() => {
                window.print();
                setTimeout(() => {
                  window.close();
                }, 1000);
              }, 500);
            };
          </script>
        </body>
        </html>
      `;

      printWindow.document.write(printHTML);
      printWindow.document.close();

      setStatus('success', `批量打印完成，共 ${orders.length} 个订单`);
      
    } catch (error) {
      setStatus('error', `批量打印失败: ${error.message}`);
      throw error;
    } finally {
      setIsPrinting(false);
    }
  }, [setStatus]);

  // 取消打印
  const cancelPrint = useCallback(() => {
    setIsPrinting(false);
    setStatus('info', '打印已取消');
  }, [setStatus]);

  // 检查打印机状态
  const checkPrinterStatus = useCallback(() => {
    return new Promise((resolve) => {
      // 这里可以集成实际的打印机状态检查API
      // 目前返回模拟状态
      setTimeout(() => {
        resolve({
          available: true,
          status: 'ready',
          message: '打印机就绪'
        });
      }, 1000);
    });
  }, []);

  // 获取打印机列表
  const getPrinterList = useCallback(() => {
    return new Promise((resolve) => {
      // 这里可以集成实际的打印机列表API
      setTimeout(() => {
        resolve([
          { id: 'default', name: '默认打印机', status: 'ready' },
          { id: 'printer1', name: '办公室打印机', status: 'ready' },
          { id: 'printer2', name: '仓库打印机', status: 'busy' }
        ]);
      }, 500);
    });
  }, []);

  return {
    isPrinting,
    printStatus,
    printOrder,
    printMultipleOrders,
    cancelPrint,
    checkPrinterStatus,
    getPrinterList
  };
};

// 打印样式
const getPrintStyles = () => {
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
      
      .page-break {
        page-break-before: always;
      }
    }
  `;
};