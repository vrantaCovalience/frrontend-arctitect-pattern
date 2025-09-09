import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { Order } from '@/types';

interface OrderHistoryProps {
  orders: Order[];
}

export function OrderHistory({ orders }: OrderHistoryProps) {
  const getStatusBadge = (status: Order['status']) => {
    const statusStyles = {
      pending: 'bg-yellow-100 text-yellow-800',
      completed: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusStyles[status]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  if (orders.length === 0) {
    return (
      <Card>
        <CardHeader>
          <h2 className="text-xl font-semibold text-gray-900">Order History</h2>
        </CardHeader>
        <CardContent>
          <p className="text-gray-500 text-center py-8">No orders found.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <h2 className="text-xl font-semibold text-gray-900">Order History</h2>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-gray-900">{order.productName}</h3>
                  <p className="text-sm text-gray-500">Order #{order.id}</p>
                </div>
                {getStatusBadge(order.status)}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">Order Date:</span>
                  <p className="font-medium">
                    {new Date(order.orderDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </p>
                </div>
                
                <div>
                  <span className="text-gray-500">Quantity:</span>
                  <p className="font-medium">{order.quantity}</p>
                </div>
                
                <div>
                  <span className="text-gray-500">Total Price:</span>
                  <p className="font-medium text-blue-600">${order.totalPrice.toFixed(2)}</p>
                </div>
                
                <div>
                  <span className="text-gray-500">Status:</span>
                  <p className="font-medium">{order.status}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}