import React from 'react';
import DeliveryOrder from '../components/DeliveryOrder';
import '../styles/DeliveryOrder.css';

// 示例订单数据
const sampleOrderData = {
  id: 'ORD-2024-001',
  orderNumber: 'SO-2024-001',
  date: '2024-01-15',
  customer: '北京科技有限公司',
  items: [
    {
      name: '笔记本电脑',
      specification: 'ThinkPad X1 Carbon',
      quantity: 2,
      price: 8999.00,
      total: 17998.00
    },
    {
      name: '无线鼠标',
      specification: 'Logitech MX Master 3',
      quantity: 5,
      price: 299.00,
      total: 1495.00
    },
    {
      name: '机械键盘',
      specification: 'Cherry MX Red',
      quantity: 3,
      price: 599.00,
      total: 1797.00
    }
  ],
  subtotal: 21290.00,
  shipping: 50.00,
  total: 21340.00,
  relatedOrders: [
    {
      id: 'ORD-2024-002',
      orderNumber: 'SO-2024-002',
      customer: '上海贸易公司',
      date: '2024-01-15'
    },
    {
      id: 'ORD-2024-003',
      orderNumber: 'SO-2024-003',
      customer: '广州电子科技',
      date: '2024-01-15'
    },
    {
      id: 'ORD-2024-004',
      orderNumber: 'SO-2024-004',
      customer: '深圳创新企业',
      date: '2024-01-15'
    }
  ]
};

const DeliveryOrderPage = () => {
  return (
    <div className="delivery-order-page">
      <DeliveryOrder orderData={sampleOrderData} />
    </div>
  );
};

export default DeliveryOrderPage;