<h1><span style="font-size: 3em">Locket Gold 💛</span></h1>

Sử dụng phương thức kích hoạt **Scripts** qua Shadowrocket. Giúp bạn kích hoạt gần như tất cả chức năng của Locket, tận hưởng đầy đủ chức năng

**Những chức năng hoạt động:**
- 🚫Không quảng cáo
- 🎥Quay video (5s)
  <i>(15s nếu dùng VPN qua Mỹ)</i>
- Tùy chỉnh Camera theme
- 🗨️Gửi nội dung Locket dài hơn
- Tải ảnh từ thư viện
- ❤️‍🔥Không giới hạn số bạn bè
- Tùy biến biểu tượng ứng dụng (Logo app)
- Hiện số bạn bè xem Locket của mình
- Tùy biến Widget
- 🖼️Khung Photobooth riêng (khung 1 ô và nhiều ô)
- 💬Caption / trích dẫn / tin nóng tuỳ chỉnh
- 🤖Bộ lọc AI riêng cho các filter có sẵn của Locket _(tuỳ chọn, cần tự dựng backend)_

**Những chức năng không còn hoạt động:**
- Huy hiệu Locket Gold _(đã bị Locket fix)_

(Yêu cầu phải có Shadowrocket, chỉ hỗ trợ trên iPhone)

**🛑Không khuyến khích dùng free, nếu bạn có tiền thì nên ủng hộ nhà phát hành bằng cách mua trực tiếp tại ứng dụng.**

---

## Cài đặt

1. Cài **Shadowrocket**, bật **giải mã HTTPS** (HTTPS Decryption), cài và tin cậy chứng chỉ.
2. Thêm module `VPNGold.sgmodule` của repo này vào Shadowrocket (Cấu hình → Module).
3. Bật module, mở lại Locket.

Module tự bật giải mã cho các host: `api.revenuecat.com`, `raw.githubusercontent.com`, `firebaseremoteconfig.googleapis.com`, `api.locketcamera.com`, `firebasestorage.googleapis.com`.

## Các script trong module

| Script | Việc làm |
|---|---|
| `Locket.js`, `del_header.js` | Mở khoá gói Gold (phản hồi RevenueCat) |
| `Locket_Unlocked_Clean.js` | Sửa remote config của Locket: bật tính năng, thêm khung photobooth, caption |
| `Locket_rc_us.js` | Chỉnh request remote config (vùng Mỹ) |
| `Locket_PB_Own.js` | Bắt `generateFilteredImage`: xử lý khung photobooth riêng và bộ lọc AI riêng |
| `Locket_Caption_Own.js` | Bắt `generateCaption`: trả nội dung caption / trích dẫn / tin nóng của riêng bạn |

## Photobooth riêng

Chọn một khung `my_*` trong app, chụp, app nhận về ảnh đã ghép sẵn vào khung.

```
Locket app ──► generateFilteredImage (filter_id = my_*)
                 │
   pb_own_req   ghi nhớ ảnh vừa chụp
                 │
   Server Locket trả lỗi (không biết filter my_*)
                 │
   pb_own_res   đổi lỗi thành "thành công" + link giả:
        https://api.locketcamera.com/media/pb_<time>_<hex>.jpg?k=<dữ liệu>
                 │
   URL Rewrite 302 ──► https://photobooth-compose.vercel.app/api/compose?k=<dữ liệu>
                 │
   Vercel tải ảnh chụp + khung PNG, ghép bằng sharp, trả JPEG
                 │
Locket hiển thị ảnh đã ghép khung
```

- Ảnh khung PNG nằm trên GitHub Pages (`https://hachlo.github.io/photobooth/<id>.png`). Ảnh xem trước của khung trong app được chuyển hướng từ `api.locketcamera.com/assets/(frames|filters)/my_*` về cùng nơi đó.
- Các ô ảnh trong file khung phải **trong suốt** (alpha). Máy chủ ghép ảnh vào từng ô rồi đặt khung lên trên.
- Khung nhiều ô: script gom đủ số ảnh (khai báo trong `MULTI`), quá 120 giây giữa hai lần chụp thì bắt đầu vòng mới.

### Thêm một khung mới

1. Thiết kế khung PNG, các ô ảnh trong suốt. Đặt tên `my_<ten>_<so>.png`, upload lên GitHub Pages.
2. Đo toạ độ ô `[x, y, rộng, cao]` theo pixel của file khung, thêm vào `WINDOWS` trong `api/compose.js` (Vercel):

   ```js
   my_molang_01: [[90, 276, 436, 328], [554, 276, 436, 328], [90, 634, 436, 345], [554, 634, 436, 345]],
   ```
3. Thêm vào `MY_FRAMES` trong script remote config:

   ```js
   { id: "my_molang_01", vi: "Molang Vỏ Sò", en: "Molang Seashell", c1: "#F7A6AE", c2: "#FFE3E6" }
   ```
4. Khung nhiều ô: thêm `my_molang_01: 4` vào `MULTI` trong `Locket_PB_Own.js`.
5. Deploy lại Vercel.

## Caption riêng

`Locket_Caption_Own.js` thay phản hồi `generateCaption` bằng nội dung của bạn. Sửa các danh sách đầu file:

- `QUOTES`: chip **Trích dẫn** (`["câu", "tác giả"]`)
- `NEWS`: chip **Tin nóng** (LNN Live)
- `LINES`: các chip còn lại

## Bộ lọc AI riêng (tuỳ chọn)

Khi server Locket từ chối một filter có sẵn ("Không thể áp dụng bộ lọc"), `Locket_PB_Own.js` có thể chuyển yêu cầu sang backend của bạn (Vercel + Cloudflare Workers AI) và trả ảnh về như bình thường.

- Giới hạn lượt theo tài khoản Locket mỗi ngày (`AI_LIMIT_DAY`), có danh sách tài khoản không giới hạn (`UNLIMITED`). Hết lượt thì app hiện hộp thoại "Đã đạt giới hạn ảnh" của Locket.
- Chế độ `AI_MODE`: `fallback` (chỉ khi Locket lỗi), `always`, `off`.
- ⚠️ `AI_SECRET` phải trùng `FILTER_SECRET` trên Vercel. Nếu script được host công khai thì mọi người đều đọc được khoá này, nên dùng khoá riêng cho dự án này và đừng dùng lại cho thứ khác.

## Khắc phục sự cố

| Triệu chứng | Nguyên nhân thường gặp |
|---|---|
| Không thấy khung trong app | Module chưa bật, hoặc `MY_FRAMES` thiếu dấu phẩy |
| Ảnh báo lỗi / trống | Sai tên miền Vercel trong `[URL Rewrite]` |
| Mở link `…pb_…?k=` trên Safari thấy `error: bad frame` | `id` chưa có trong `WINDOWS` |
| Ảnh lệch ô | Sai toạ độ `[x, y, rộng, cao]` |
| Chỉ ghép 1 ảnh trên khung nhiều ô | Chưa khai báo `MULTI` |
| `error: fetch 404` | Chưa upload `<id>.png` lên GitHub Pages hoặc sai tên file |
| Tắt rồi bật lại VPN mà Locket không nhận | Khởi động lại app Locket |

💛 Locket Widget là sản phẩm của **Locket Labs, Inc.**

🐈 RevenueCat là sản phẩm của **RevenueCat, Inc.**
