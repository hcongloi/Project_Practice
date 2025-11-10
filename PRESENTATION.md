# Hệ Thống Quản Lý Người Dùng - Thuyết Trình Dự Án

## 1. Tổng Quan Dự Án

### 1.1 Giải Quyết Vấn Đề Gì?

- Quản lý xác thực và phân quyền người dùng
- Xử lý quy trình gửi email tự động
- Cung cấp quyền kiểm soát của admin đối với người dùng và mẫu email
- Tập trung hóa các thao tác quản lý người dùng

### 1.2 Công Nghệ Chính

- **Backend**: FastAPI + PostgreSQL
- **Frontend**: React + Tailwind CSS
- **Hạ Tầng**: Docker + Nginx

## 2. Tính Năng Chính & Cách Thực Hiện

### 2.1 Hệ Thống Xác Thực

**Chi Tiết Triển Khai:**

- Vị trí: `user-backend/app/auth.py`
- Sử dụng JWT token để xác thực an toàn
- Mã hóa mật khẩu theo tiêu chuẩn ngành
- Quản lý phiên và cơ chế làm mới token

**Quy Trình:**

1. Người dùng đăng ký → Gửi email xác thực
2. Xác thực email → Kích hoạt tài khoản
3. Đăng nhập → Nhận JWT token
4. Sử dụng token cho các yêu cầu tiếp theo

### 2.2 Hệ Thống Quản Lý Email

**Chi Tiết Triển Khai:**

- Vị trí: Các file `user-backend/app/email_*.py`
- Hệ thống email dựa trên template
- Tích hợp SMTP để gửi mail đáng tin cậy
- Ghi log và theo dõi email

**Tính Năng:**

1. Tạo template tùy chỉnh
2. Thay thế biến động trong template
3. Hỗ trợ email dạng HTML
4. Chức năng gửi email test

### 2.3 Phân Quyền Người Dùng

**Chi Tiết Triển Khai:**

- Vị trí: `user-backend/app/models.py` và `auth.py`
- Định nghĩa vai trò: Admin/User
- Kiểm soát quyền truy cập
- Bảo vệ các route an toàn

**Cấp Độ Truy Cập:**

- Admin: Toàn quyền hệ thống
- Người dùng: Giới hạn trong thông tin cá nhân
- Chưa xác thực: Chỉ truy cập route công khai

### 2.4 Kiến Trúc Frontend

**Chi Tiết Triển Khai:**

- Vị trí: `user-frontend/src/*`
- Cấu trúc dựa trên components
- Hệ thống route được bảo vệ
- Quản lý state

**Components Chính:**

1. Form xác thực
2. Bảng điều khiển admin
3. Trình soạn thảo template email
4. Giao diện quản lý người dùng

## 3. Chi Tiết Kỹ Thuật

### 3.1 Cấu Trúc Cơ Sở Dữ Liệu

**Vị trí:** `init/init.sql`

```sql
Các Bảng Chính:
- users (người dùng)
- email_templates (mẫu email)
- email_logs (lịch sử email)
```

### 3.2 Kiến Trúc API

**Vị trí:** `user-backend/app/routes/*`

- Thiết kế RESTful
- Tài liệu OpenAPI
- Giới hạn tốc độ truy cập
- Xử lý lỗi

### 3.3 Biện Pháp Bảo Mật

1. Bảo Mật Mật Khẩu:

   - Mã hóa Bcrypt
   - Tạo salt ngẫu nhiên
   - Thực thi chính sách mật khẩu

2. Bảo Vệ Dữ Liệu:

   - Xác thực đầu vào
   - Phòng chống SQL injection
   - Bảo vệ khỏi XSS

3. Bảo Mật API:
   - Xác thực JWT
   - Giới hạn tốc độ truy cập
   - Cấu hình CORS

## 4. Quy Trình Phát Triển

### 4.1 Phát Triển Cục Bộ

1. Thiết lập môi trường Docker
2. Di chuyển cơ sở dữ liệu
3. Phát triển API
4. Tích hợp Frontend

### 4.2 Chiến Lược Kiểm Thử

**Vị trí:** `user-backend/test/*`

- Kiểm thử đơn vị
- Kiểm thử tích hợp
- Kiểm thử đầu-cuối
- Báo cáo độ bao phủ

### 4.3 Quy Trình Triển Khai

1. Xây dựng Docker image
2. Điều phối container
3. Cấu hình môi trường
4. Giám sát hoạt động

## 5. Điểm Nhấn Cấu Trúc Mã Nguồn

### 5.1 Cấu Trúc Backend

```
user-backend/
├── app/
│   ├── main.py           # Điểm vào ứng dụng
│   ├── auth.py           # Logic xác thực
│   ├── models.py         # Mô hình dữ liệu
│   ├── email_*.py        # Xử lý email
│   └── routes/           # Các endpoint API
```

### 5.2 Cấu Trúc Frontend

```
user-frontend/
├── src/
│   ├── components/       # Components UI tái sử dụng
│   ├── pages/           # Components trang
│   ├── api/             # Tích hợp API
│   └── utils/           # Hàm tiện ích
```

## 6. Thách Thức & Giải Pháp Triển Khai

### 6.1 Hệ Thống Email

**Thách thức:** Quản lý template và xử lý biến động
**Giải pháp:** Xây dựng engine template tùy chỉnh với chức năng xem trước

### 6.2 Xác Thực

**Thách thức:** Quản lý token an toàn
**Giải pháp:** JWT với cơ chế xoay vòng refresh token

### 6.3 Hiệu Suất

**Thách thức:** Tối ưu hóa truy vấn cơ sở dữ liệu
**Giải pháp:** Đánh index hiệu quả và cache truy vấn

## 7. Kế Hoạch Phát Triển

### 7.1 Cải Tiến Kỹ Thuật

- Lớp cache API
- Thông báo qua WebSocket
- Nâng cao hệ thống ghi log

### 7.2 Bổ Sung Tính Năng

- Xác thực hai yếu tố
- Tích hợp OAuth
- Thao tác hàng loạt người dùng
- Phân tích email nâng cao

## 8. Những Điểm Học Được

### 8.1 Kỹ Năng Kỹ Thuật

- Phát triển backend với FastAPI
- Kiến trúc frontend với React
- Container hóa với Docker
- Thiết kế cơ sở dữ liệu PostgreSQL

### 8.2 Quy Tắc Thực Hành Tốt

- Triển khai bảo mật API
- Kiến trúc mã nguồn sạch
- Phương pháp kiểm thử
- Chuẩn tài liệu hóa

## 9. Thống Kê Dự Án

### 9.1 Mã Nguồn

- Backend: ~2000 dòng Python
- Frontend: ~3000 dòng React
- Độ bao phủ kiểm thử: >80%
- Số lượng Endpoint API: ~20

### 9.2 Chỉ Số Hiệu Suất

- Thời gian phản hồi API: <100ms
- Truy vấn cơ sở dữ liệu: Đã tối ưu
- Thời gian tải Frontend: <2s
