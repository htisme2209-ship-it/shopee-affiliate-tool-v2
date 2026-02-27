# 🚀 Hướng Dẫn Hosting Miễn Phí

Dưới đây là các phương án hosting **MIỄN PHÍ 100%** phù hợp nhất cho tool của bạn.

## 🏆 Top 3 Khuyến Nghị (Miễn Phí)

### 1. GitHub Pages (⭐ Khuyến nghị nhất)

**Ưu điểm:**
- ✅ Miễn phí vĩnh viễn
- ✅ Tốc độ nhanh, CDN toàn cầu
- ✅ SSL/HTTPS tự động
- ✅ Custom domain miễn phí
- ✅ Không giới hạn băng thông
- ✅ Dễ cập nhật (chỉ cần push code)

**Cách deploy:**

```bash
# Bước 1: Tạo repository trên GitHub
# Vào https://github.com/new
# Đặt tên: shopee-affiliate-tool

# Bước 2: Upload code
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/USERNAME/shopee-affiliate-tool.git
git push -u origin main

# Bước 3: Bật GitHub Pages
# Vào Settings → Pages
# Source: Deploy from a branch
# Branch: main / (root)
# Save
```

**Link của bạn:** `https://USERNAME.github.io/shopee-affiliate-tool/`

**Custom domain (Optional):**
- Mua domain tại Tên Miền Việt (~200k/năm)
- Thêm CNAME record trỏ đến `USERNAME.github.io`
- Thêm file `CNAME` vào repo với nội dung: `yourdomain.com`

---

### 2. Netlify (⭐ Dễ nhất)

**Ưu điểm:**
- ✅ Miễn phí vĩnh viễn
- ✅ Deploy cực nhanh (kéo thả)
- ✅ SSL/HTTPS tự động
- ✅ Custom domain miễn phí
- ✅ 100GB băng thông/tháng
- ✅ Auto deploy khi push code

**Cách deploy:**

1. Vào https://netlify.com
2. Đăng ký tài khoản (dùng GitHub)
3. Click "Add new site" → "Deploy manually"
4. Kéo thả folder chứa code vào
5. Xong! Link: `https://random-name.netlify.app`

**Đổi tên domain:**
- Site settings → Change site name
- Đặt tên: `shopee-affiliate-tool`
- Link mới: `https://shopee-affiliate-tool.netlify.app`

**Custom domain:**
- Domain settings → Add custom domain
- Thêm domain của bạn
- Cập nhật DNS theo hướng dẫn

---

### 3. Vercel (⭐ Nhanh nhất)

**Ưu điểm:**
- ✅ Miễn phí vĩnh viễn
- ✅ Tốc độ cực nhanh (Edge Network)
- ✅ SSL/HTTPS tự động
- ✅ Custom domain miễn phí
- ✅ 100GB băng thông/tháng
- ✅ Analytics miễn phí

**Cách deploy:**

1. Vào https://vercel.com
2. Đăng ký tài khoản (dùng GitHub)
3. Click "Add New" → "Project"
4. Import repository từ GitHub
5. Deploy!

**Link của bạn:** `https://shopee-affiliate-tool.vercel.app`

---

## 📊 So Sánh Chi Tiết

| Tính năng | GitHub Pages | Netlify | Vercel |
|-----------|--------------|---------|--------|
| **Giá** | Miễn phí | Miễn phí | Miễn phí |
| **Băng thông** | Không giới hạn | 100GB/tháng | 100GB/tháng |
| **SSL** | ✅ Tự động | ✅ Tự động | ✅ Tự động |
| **Custom Domain** | ✅ Miễn phí | ✅ Miễn phí | ✅ Miễn phí |
| **Tốc độ** | Nhanh | Rất nhanh | Cực nhanh |
| **Deploy** | Git push | Kéo thả/Git | Git |
| **Độ khó** | ⭐⭐ | ⭐ | ⭐⭐ |

---

## 🎯 Khuyến Nghị Theo Nhu Cầu

### Nếu bạn biết Git:
→ **GitHub Pages** (tốt nhất, miễn phí vĩnh viễn)

### Nếu bạn muốn đơn giản nhất:
→ **Netlify** (kéo thả là xong)

### Nếu bạn cần tốc độ cao nhất:
→ **Vercel** (Edge Network toàn cầu)

---

## 🔥 Hướng Dẫn Chi Tiết: GitHub Pages

### Bước 1: Chuẩn bị

```bash
# Cài Git (nếu chưa có)
# Windows: https://git-scm.com/download/win
# Mac: brew install git

# Kiểm tra Git đã cài chưa
git --version
```

### Bước 2: Tạo Repository

1. Vào https://github.com
2. Đăng nhập/Đăng ký
3. Click nút "+" → "New repository"
4. Repository name: `shopee-affiliate-tool`
5. Public
6. Create repository

### Bước 3: Upload Code

```bash
# Mở terminal/cmd trong folder chứa code
cd path/to/your/project

# Khởi tạo Git
git init

# Thêm tất cả files
git add .

# Commit
git commit -m "Deploy Shopee Affiliate Tool"

# Kết nối với GitHub (thay USERNAME)
git remote add origin https://github.com/USERNAME/shopee-affiliate-tool.git

# Push code lên
git branch -M main
git push -u origin main
```

### Bước 4: Bật GitHub Pages

1. Vào repository trên GitHub
2. Click "Settings"
3. Scroll xuống "Pages" (menu bên trái)
4. Source: "Deploy from a branch"
5. Branch: chọn "main" và "/ (root)"
6. Click "Save"
7. Đợi 1-2 phút

### Bước 5: Truy cập

Link của bạn: `https://USERNAME.github.io/shopee-affiliate-tool/`

---

## 🔥 Hướng Dẫn Chi Tiết: Netlify (Dễ nhất)

### Cách 1: Kéo Thả (Không cần Git)

1. Vào https://netlify.com
2. Sign up (dùng email hoặc GitHub)
3. Click "Add new site" → "Deploy manually"
4. Kéo thả folder chứa code (index.html, style.css, script.js, voucher_facebook.jpg)
5. Đợi 10-30 giây
6. Xong! Link: `https://random-name.netlify.app`

### Cách 2: Từ GitHub (Tự động deploy)

1. Push code lên GitHub (như hướng dẫn trên)
2. Vào https://netlify.com
3. Click "Add new site" → "Import an existing project"
4. Chọn GitHub
5. Chọn repository
6. Deploy!

**Mỗi lần bạn push code mới lên GitHub, Netlify tự động deploy!**

---

## 💰 Chi Phí Thực Tế

### Hoàn toàn miễn phí:
- GitHub Pages: **$0/tháng**
- Netlify: **$0/tháng**
- Vercel: **$0/tháng**

### Nếu muốn domain riêng:
- Domain .com: **~$10-15/năm** (~250k VNĐ)
- Domain .vn: **~200k VNĐ/năm**

**Tổng chi phí:** **$0-15/năm** (có thể dùng miễn phí mãi mãi)

---

## 🎁 Bonus: Custom Domain

### Mua domain giá rẻ:

1. **Tên Miền Việt** (https://tenmien.vn)
   - .com: ~250k/năm
   - .vn: ~200k/năm
   - Thanh toán: Chuyển khoản, Momo

2. **Namecheap** (https://namecheap.com)
   - .com: ~$10/năm
   - Thanh toán: Visa/Mastercard

3. **Cloudflare** (https://cloudflare.com)
   - .com: ~$10/năm (giá gốc, không markup)

### Kết nối domain với GitHub Pages:

1. Vào nhà cung cấp domain → DNS Settings
2. Thêm CNAME record:
   - Name: `www`
   - Value: `USERNAME.github.io`
3. Thêm A records:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
4. Vào GitHub repo → Settings → Pages
5. Custom domain: nhập `yourdomain.com`
6. Đợi 10-30 phút để DNS cập nhật

---

## ❓ FAQ

**Q: Có giới hạn traffic không?**
A: GitHub Pages không giới hạn. Netlify/Vercel: 100GB/tháng (đủ cho hàng triệu lượt truy cập).

**Q: Có cần thẻ tín dụng không?**
A: Không! Hoàn toàn miễn phí, không cần thẻ.

**Q: Có bị xóa không?**
A: Không, miễn là bạn còn dùng tài khoản.

**Q: Tốc độ có nhanh không?**
A: Rất nhanh! Tất cả đều dùng CDN toàn cầu.

**Q: Có thể kiếm tiền affiliate không?**
A: Có! Không có giới hạn nào về affiliate marketing.

**Q: Cần biết code không?**
A: Không! Với Netlify, chỉ cần kéo thả là xong.

---

## 🚀 Bắt Đầu Ngay

**Khuyến nghị cho người mới:**

1. Dùng **Netlify** (kéo thả, 2 phút là xong)
2. Sau đó học Git và chuyển sang **GitHub Pages**
3. Mua domain khi có traffic (không bắt buộc)

**Link của bạn sẽ có dạng:**
- `https://shopee-affiliate-tool.netlify.app`
- `https://USERNAME.github.io/shopee-affiliate-tool/`
- `https://yourdomain.com` (nếu mua domain)

---

**Chúc bạn deploy thành công! 🎉**

Nếu cần hỗ trợ, inbox Facebook: https://www.facebook.com/nguyen.bin.267220
