import React, { useState, useRef } from 'react';
import { usePrintControl } from '../hooks/usePrintControl';

const DeliveryOrder = ({ orderData }) => {
  const printRef = useRef(null);
  const { 
    isPrinting, 
    printOrder, 
    printMultipleOrders, 
    cancelPrint,
    printStatus 
  } = usePrintControl();

  const [selectedOrders, setSelectedOrders] = useState([]);
  const [printSettings, setPrintSettings] = useState({
    copies: 1,
    printType: 'single', // single, multiple, batch
    autoPrint: false
  });

  // 处理单个订单打印
  const handleSinglePrint = async () => {
    try {
      await printOrder(printRef.current, {
        copies: printSettings.copies,
        orderId: orderData.id
      });
    } catch (error) {
      console.error('打印失败:', error);
    }
  };

  // 处理批量打印
  const handleBatchPrint = async () => {
    if (selectedOrders.length === 0) {
      alert('请选择要打印的订单');
      return;
    }
    
    try {
      await printMultipleOrders(selectedOrders, {
        copies: printSettings.copies,
        batchId: `batch_${Date.now()}`
      });
    } catch (error) {
      console.error('批量打印失败:', error);
    }
  };

  // 处理订单选择
  const handleOrderSelect = (orderId) => {
    setSelectedOrders(prev => 
      prev.includes(orderId) 
        ? prev.filter(id => id !== orderId)
        : [...prev, orderId]
    );
  };

  return (
    <div className="delivery-order-container">
      {/* 打印控制面板 */}
      <div className="print-control-panel">
        <h3>打印控制</h3>
        
        <div className="print-settings">
          <label>
            打印份数:
            <input 
              type="number" 
              min="1" 
              max="10"
              value={printSettings.copies}
              onChange={(e) => setPrintSettings(prev => ({
                ...prev,
                copies: parseInt(e.target.value) || 1
              }))}
            />
          </label>
          
          <label>
            <input 
              type="checkbox"
              checked={printSettings.autoPrint}
              onChange={(e) => setPrintSettings(prev => ({
                ...prev,
                autoPrint: e.target.checked
              }))}
            />
            自动打印
          </label>
        </div>

        <div className="print-actions">
          <button 
            onClick={handleSinglePrint}
            disabled={isPrinting}
            className="print-btn primary"
          >
            {isPrinting ? '打印中...' : '打印当前订单'}
          </button>
          
          <button 
            onClick={handleBatchPrint}
            disabled={isPrinting || selectedOrders.length === 0}
            className="print-btn secondary"
          >
            批量打印 ({selectedOrders.length})
          </button>
          
          {isPrinting && (
            <button 
              onClick={cancelPrint}
              className="print-btn cancel"
            >
              取消打印
            </button>
          )}
        </div>

        {printStatus && (
          <div className={`print-status ${printStatus.type}`}>
            {printStatus.message}
          </div>
        )}
      </div>

      {/* 出货单内容 */}
      <div ref={printRef} className="delivery-order-content print-content">
        <div className="order-header">
          <h1>出货单</h1>
          <div className="order-info">
            <p>订单号: {orderData.orderNumber}</p>
            <p>日期: {orderData.date}</p>
            <p>客户: {orderData.customer}</p>
          </div>
        </div>

        <div className="order-details">
          <table className="order-table">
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
              {orderData.items.map((item, index) => (
                <tr key={index}>
                  <td>{item.name}</td>
                  <td>{item.specification}</td>
                  <td>{item.quantity}</td>
                  <td>¥{item.price}</td>
                  <td>¥{item.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="order-summary">
          <div className="summary-row">
            <span>小计:</span>
            <span>¥{orderData.subtotal}</span>
          </div>
          <div className="summary-row">
            <span>运费:</span>
            <span>¥{orderData.shipping}</span>
          </div>
          <div className="summary-row total">
            <span>总计:</span>
            <span>¥{orderData.total}</span>
          </div>
        </div>

        <div className="order-footer">
          <div className="signature-section">
            <div className="signature-box">
              <p>发货人签名: _______________</p>
              <p>日期: _______________</p>
            </div>
            <div className="signature-box">
              <p>收货人签名: _______________</p>
              <p>日期: _______________</p>
            </div>
          </div>
        </div>
      </div>

      {/* 批量选择区域 */}
      <div className="batch-selection">
        <h3>批量打印选择</h3>
        <div className="order-list">
          {orderData.relatedOrders?.map(order => (
            <div key={order.id} className="order-item">
              <label>
                <input 
                  type="checkbox"
                  checked={selectedOrders.includes(order.id)}
                  onChange={() => handleOrderSelect(order.id)}
                />
                <span>{order.orderNumber} - {order.customer}</span>
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DeliveryOrder;