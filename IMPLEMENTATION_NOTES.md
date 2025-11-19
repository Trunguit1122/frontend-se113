# Hướng dẫn Tích hợp API SignIn/SignUp

## Tổng quan
Đã hoàn thành việc kết nối API signin và signup giữa frontend và backend LingoLab.

## Những thay đổi đã thực hiện

### 1. Tạo API Client (`src/lib/api.ts`)
- Tạo axios client với base URL cấu hình được thông qua biến môi trường
- Implement các functions:
  - `signUp()` - Đăng ký người dùng mới
  - `signIn()` - Đăng nhập người dùng
  - `getAllUsers()` - Lấy danh sách người dùng
  - `getUserById()` - Lấy thông tin người dùng theo ID

### 2. Cập nhật Form Components
- **SignupForm** (`src/components/signup-form.tsx`)
  - Thêm logic gọi API `signUp()` khi submit form
  - Hiển thị toast notification khi thành công/thất bại
  - Tự động chuyển hướng đến trang signin sau khi đăng ký thành công
  - Thêm loading state cho button

- **SigninForm** (`src/components/signin-form.tsx`)
  - Thêm logic gọi API `signIn()` khi submit form
  - Hiển thị toast notification khi thành công/thất bại
  - Tự động chuyển hướng đến trang chính sau khi đăng nhập thành công
  - Thêm loading state cho button

### 3. Type Definitions (`src/vite-env.d.ts`)
- Thêm type definitions cho Vite environment variables
- Hỗ trợ `VITE_API_BASE_URL` config

## Lưu ý quan trọng

### ⚠️ Hạn chế của Backend hiện tại
Backend chưa có authentication đầy đủ:
- User entity không có trường `password`, `username`, `firstname`, `lastname`
- Không có endpoint signin riêng biệt
- Không có password verification

### 🔧 Giải pháp tạm thời đã áp dụng
1. **SignUp**: Map dữ liệu frontend sang backend format:
   - `firstname + lastname` → `name`
   - `username` → lưu vào `bio`
   - `password` → không được lưu (backend không hỗ trợ)

2. **SignIn**: Chỉ kiểm tra email có tồn tại hay không
   - Không verify password
   - Tìm user qua email trong danh sách users

### 📝 TODO cho tương lai
Khi backend được cập nhật với authentication đầy đủ:
1. Update User entity với các trường: `password`, `username`, `firstname`, `lastname`
2. Thêm endpoint `POST /api/auth/signin` với password hashing
3. Thêm endpoint `POST /api/auth/signup` với password hashing
4. Implement JWT tokens cho authentication
5. Update frontend API client để sử dụng các endpoints mới

## Cách sử dụng

### 1. Cấu hình API URL (Optional)
Tạo file `.env` trong thư mục `LingoLab-FE`:
```env
VITE_API_BASE_URL=http://localhost:3000/api
```

Nếu không tạo file `.env`, mặc định sẽ sử dụng `http://localhost:3000/api`

### 2. Chạy Backend
```bash
cd lingolab-backend
npm install
docker-compose up -d  # Start PostgreSQL
npm run swagger       # Generate API docs
npm run dev          # Start backend server
```

Backend sẽ chạy tại: `http://localhost:3000`

### 3. Chạy Frontend
```bash
cd LingoLab-FE
npm install
npm run dev
```

Frontend sẽ chạy tại: `http://localhost:5173` (hoặc port khác do Vite chọn)

### 4. Test Flow
1. Truy cập `http://localhost:5173/signup`
2. Điền thông tin đăng ký:
   - Họ, Tên
   - Username
   - Email
   - Password (tối thiểu 8 ký tự)
3. Nhấn "Tạo tài khoản"
4. Sau khi thành công, bạn sẽ được chuyển đến trang signin
5. Đăng nhập bằng email đã đăng ký
6. Sau khi đăng nhập thành công, bạn sẽ được chuyển đến trang chính

## Kiến trúc Code

```
LingoLab-FE/
├── src/
│   ├── lib/
│   │   ├── api.ts           # API client và functions
│   │   └── utils.ts         # Utility functions
│   ├── components/
│   │   ├── signin-form.tsx  # Form đăng nhập
│   │   └── signup-form.tsx  # Form đăng ký
│   ├── pages/
│   │   ├── SignInPage.tsx   # Trang đăng nhập
│   │   ├── SignUpPage.tsx   # Trang đăng ký
│   │   └── MainPage.tsx     # Trang chính (sau khi đăng nhập)
│   └── vite-env.d.ts        # Type definitions
```

## Dependencies sử dụng
- `axios`: HTTP client
- `react-hook-form`: Form handling
- `zod`: Schema validation
- `sonner`: Toast notifications
- `react-router`: Navigation

## Lỗi thường gặp

### Backend không kết nối được
- Kiểm tra backend đã chạy chưa: `http://localhost:3000/health`
- Kiểm tra PostgreSQL đã chạy: `docker ps`
- Kiểm tra CORS settings ở backend

### Email đã tồn tại
- Backend validation sẽ báo lỗi nếu email đã được sử dụng
- Thử email khác hoặc xóa user trong database

### Lỗi TypeScript
- Chạy `npm install` để cài đặt tất cả dependencies
- Chạy `npx tsc --noEmit` để kiểm tra type errors

## Contact
Nếu có vấn đề, liên hệ team để được hỗ trợ.

