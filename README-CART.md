# Shopping Cart, Checkout và Order Implementation

## 1. Quản lý giỏ hàng với CartContext

Sử dụng React Context để quản lý state giỏ hàng xuyên suốt ứng dụng:

```jsx
// src/context/CartContext.jsx
const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    // Khôi phục giỏ hàng từ localStorage
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  // Lưu giỏ hàng vào localStorage khi có thay đổi
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Các functions để thao tác với giỏ hàng
  const addItem = (product, qty = 1) => {...}
  const removeItem = (id) => {...}
  const updateQty = (id, quantity) => {...}
  const clearCart = () => setCart([]);
  const total = cart.reduce((s, p) => s + p.price * p.quantity, 0);
}
```

## 2. Luồng Checkout và Đặt hàng

### Cart Page (`src/pages/Cart.jsx`)
- Hiển thị danh sách sản phẩm trong giỏ
- Cho phép điều chỉnh số lượng và xóa sản phẩm
- Tính tổng tiền
- Nút "Proceed to Checkout" chuyển sang trang checkout

### Checkout Page (`src/pages/Checkout.jsx`)
- Hiện order summary (danh sách sản phẩm đặt và tổng tiền)
- Form nhập thông tin khách hàng:
  - Họ tên (bắt buộc)
  - Email (bắt buộc)
  - Địa chỉ (tùy chọn)
- Xử lý đặt hàng và hiển thị kết quả (order ID)

## 3. Lưu trữ đơn hàng với Mock API

### API Server (`mock-api.js`)
```javascript
import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Lưu đơn hàng vào file JSON
app.post("/orders", (req, res) => {
  const order = req.body;
  const orders = readOrders();
  orders.push(order);
  writeOrders(orders);
  res.status(201).json({ success: true, orderId: order.id });
});
```

### Cấu trúc đơn hàng (`src/data/orders.json`)
```json
[
  {
    "id": 1234567890,
    "createdAt": "2025-11-01T04:39:33.017Z",
    "customer": {
      "name": "Customer Name",
      "email": "customer@email.com",
      "address": "Customer Address"
    },
    "items": [
      {
        "id": 1,
        "name": "Product Name",
        "price": 100,
        "quantity": 2
      }
    ],
    "total": 200
  }
]
```

## 4. Cách chạy và test

1. Khởi động mock API server:
```bash
npm run start:api
```

2. Khởi động frontend development server:
```bash
npm run dev
```

3. Luồng test:
- Thêm sản phẩm vào giỏ từ trang Products hoặc Product Detail
- Vào trang Cart xem và điều chỉnh giỏ hàng
- Click "Proceed to Checkout" để vào trang thanh toán
- Điền thông tin và đặt hàng
- Đơn hàng sẽ được lưu vào `src/data/orders.json`

## 5. Cấu trúc thư mục liên quan

```
src/
├── context/
│   └── CartContext.jsx      # Context quản lý giỏ hàng
├── pages/
│   ├── Cart.jsx            # Trang giỏ hàng
│   └── Checkout.jsx        # Trang checkout & đặt hàng
└── data/
    └── orders.json         # File lưu đơn hàng
mock-api.js                 # Server Express giả lập API
```

## 6. Chi tiết kỹ thuật

- **Lưu trữ giỏ hàng**: 
  - Sử dụng localStorage để giữ giỏ hàng khi refresh trang
  - CartContext tự động sync với localStorage

- **Xử lý đặt hàng**: 
  1. Validate thông tin khách hàng (name, email)
  2. Gọi API để lưu đơn hàng
  3. Clear giỏ hàng sau khi đặt thành công
  4. Hiển thị order ID cho khách hàng

- **Bảo mật và validation**:
  - Validate dữ liệu form trước khi gửi
  - Kiểm tra giỏ hàng không rỗng
  - Sanitize input trước khi lưu
  
- **Xử lý lỗi**: 
  - Hiển thị message khi có lỗi trong quá trình đặt hàng
  - Rollback giỏ hàng nếu API thất bại
  - Retry logic cho network errors

- **API Endpoints**:
  - POST /orders: Tạo đơn hàng mới
  - GET /orders: Lấy danh sách đơn hàng (cho admin page)

## 7. Cải tiến có thể thêm

1. Order Confirmation Page
   - Trang riêng hiển thị chi tiết đơn hàng sau khi đặt
   - Cho phép in hóa đơn

2. Admin Dashboard
   - Trang quản lý xem danh sách đơn hàng
   - Tìm kiếm và lọc đơn hàng

3. Validation nâng cao
   - Validate định dạng email
   - Validate số lượng tồn kho
   - Confirm trước khi xóa item