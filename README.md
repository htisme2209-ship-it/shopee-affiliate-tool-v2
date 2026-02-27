# 🔗 Shopee Affiliate Link Generator

Công cụ tự động thêm mã tracking affiliate vào link Shopee - Đơn giản, nhanh chóng!

## 🎯 Cách hoạt động

1. Người dùng truy cập trang web của bạn
2. Họ nhập link Shopee gốc
3. Hệ thống tự động thêm **Affiliate ID của BẠN** (ẩn)
4. Họ chia sẻ link → Có người mua → **BẠN nhận hoa hồng**

## ⚙️ Cài đặt

### Bước 1: Cấu hình Affiliate ID

Mở file `script.js` và thay đổi dòng 2:

```javascript
const MY_AFFILIATE_ID = '17359670459'; // Thay bằng ID thực của bạn
```

### Bước 2: Cấu hình Facebook Link (Optional)

Mở file `index.html` và tìm dòng:

```html
<a href="https://facebook.com/YOUR_FACEBOOK_USERNAME" target="_blank" class="social-link">
```

Thay `YOUR_FACEBOOK_USERNAME` bằng username Facebook của bạn.

### Bước 3: Deploy

Deploy miễn phí trên:

- **GitHub Pages**: Push code lên GitHub và bật GitHub Pages
- **Netlify**: Kéo thả folder vào Netlify (https://netlify.com)
- **Vercel**: Deploy trực tiếp từ GitHub (https://vercel.com)
- **Hosting bất kỳ**: Upload 3 files (index.html, style.css, script.js)

## 📁 Cấu trúc file

```
├── index.html    # Giao diện chính
├── style.css     # Styling (Glassmorphism design)
├── script.js     # Logic xử lý (chứa Affiliate ID)
└── README.md     # Hướng dẫn
```

## 🚀 Sử dụng

1. Mở `index.html` trong trình duyệt
2. Nhập link Shopee bất kỳ
3. Nhấn "Tạo Link Affiliate" hoặc Enter
4. Copy và chia sẻ!

## 💡 Ưu điểm

✅ Đơn giản, chỉ cần 3 files HTML/CSS/JS  
✅ Affiliate ID được ẩn hoàn toàn  
✅ Người dùng không biết đây là link affiliate  
✅ Giao diện hiện đại với Glassmorphism  
✅ Miễn phí 100%, không cần backend  
✅ Responsive hoàn toàn trên mobile  

## 🎨 Tính năng giao diện

- **Glassmorphism Design**: Card trong suốt với backdrop blur
- **Animated Blobs**: Background động với hiệu ứng blob
- **Font Awesome Icons**: Icon đẹp mắt
- **Inter Font**: Typography hiện đại
- **Smooth Animations**: Chuyển động mượt mà
- **Toast Notifications**: Thông báo khi copy thành công

## 📈 Tối ưu hóa để tăng traffic

1. **SEO**: Tối ưu với từ khóa "tạo link shopee affiliate", "shopee tracking"
2. **Social Media**: Chia sẻ trên Facebook Groups, Zalo, Telegram
3. **Landing Page**: Tạo hướng dẫn chi tiết cách dùng
4. **Ads**: Chạy quảng cáo Facebook/Google (nếu có budget)
5. **Viral**: Khuyến khích người dùng chia sẻ tool

## 🔒 Bảo mật

- Affiliate ID nằm trong JavaScript (client-side)
- Phù hợp cho mục đích chia sẻ công khai
- Nếu cần bảo mật cao hơn → dùng backend API

## 🛠️ Tùy chỉnh

Bạn có thể thay đổi:
- Màu sắc trong `style.css` (biến CSS `:root`)
- Thông điệp trong `index.html`
- Tham số tracking trong `script.js`

## ❓ FAQ

**Q: Link có bị dài không?**  
A: Có thêm khoảng 60-80 ký tự cho tracking parameters.

**Q: Affiliate tracking có hoạt động không?**  
A: Có! Link chứa đầy đủ parameters: `af_siteid`, `pid`, `af_click_lookback`.

**Q: Có cần backend không?**  
A: Không! Chỉ cần 3 files HTML/CSS/JS, deploy lên hosting tĩnh là xong.

**Q: Có thể tùy chỉnh giao diện không?**  
A: Có! Sửa biến CSS trong `:root` để đổi màu sắc.

---

**Chúc bạn kiếm được nhiều hoa hồng! 💰**

## 📊 Ví dụ

**Link gốc:**
```
https://shopee.vn/product-i.123456789.987654321
```

**Link sau khi thêm affiliate:**
```
https://shopee.vn/product-i.123456789.987654321?af_siteid=17359670459&pid=affiliates&af_click_lookback=7d
```

Đơn giản và hiệu quả! 🎉
