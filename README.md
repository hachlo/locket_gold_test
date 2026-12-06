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

**Những chức năng không còn hoạt động:**
- Huy hiệu Locket Gold _(đã bị Locket fix)_

(Yêu cầu phải có Shadowrocket, chỉ hỗ trợ trên iPhone)

**🛑Không khuyến khích dùng free, nếu bạn có tiền thì nên ủng hộ nhà phát hành bằng cách mua trực tiếp tại ứng dụng.**

---

## Cách hoạt động

Locket quyết định một tài khoản có phải Gold hay không dựa trên hai nguồn: **RevenueCat** (quản lý gói đăng ký) và **Firebase Remote Config** (bật/tắt từng tính năng). Shadowrocket chặn kết nối HTTPS của app tới hai nơi này, rồi script sửa phản hồi trước khi app đọc.

```
Locket app
  │
  ├── api.revenuecat.com ───────────────► (1) gửi request: xoá ETag + đổi thông tin vùng
  │                                       (2) nhận phản hồi: thêm gói "Gold" còn hạn đến năm 9999
  │
  └── firebaseremoteconfig.googleapis.com ► (3) gửi request: đổi quốc gia/múi giờ thành Mỹ
                                            (4) nhận phản hồi: bật các tính năng Gold
```

### 1. Mở gói Gold (RevenueCat)
- `del_header.js` (chạy trên **request**): xoá `X-RevenueCat-ETag` để RevenueCat luôn trả dữ liệu đầy đủ chứ không trả "không đổi" (304), đồng thời đặt các header IP/quốc gia (`X-Forwarded-For`, `CF-IPCountry`…) thành Mỹ.
- `Locket.js` (chạy trên **phản hồi**): với các đường dẫn `/receipts` và `/subscribers/<id>`, script thêm một gói đăng ký giả `com.locket02.premium.yearly` hết hạn năm 9999 vào `subscriber.subscriptions` và đặt quyền lợi (`entitlements`) tương ứng. App thấy tài khoản đang có gói trả phí.

### 2. Bật tính năng (Firebase Remote Config)
- `Locket_rc_us.js` (chạy trên **request**): sửa body gửi lên Firebase, đặt `country_code = "us"` và `time_zone = "America/New_York"`. Nhờ đó app nhận cấu hình dành cho Mỹ (ví dụ video 15 giây).
- `Locket_Unlocked_Clean.js` (chạy trên **phản hồi**): ghi đè các giá trị cấu hình mà app đọc:
  - `feature_gates`: bật `remove_ads`, `video`, `longer_video`, `long_captions`, `camera_roll`, `camera_theme`, `app_icon_picker`, `locket_views`, `unlimited_friends`, `custom_widget_frames`…
  - `upsell_features` và `paywall_presentation_config`: tắt các màn hình mời mua Gold.
  - Cấu hình camera theme, bộ lọc, thành phần giao diện…
  - Nếu Firebase trả `NO_CHANGE` hoặc rỗng thì ép thành `UPDATE`, vì Firebase sẽ bỏ qua nội dung ghi đè nếu trạng thái là "không đổi".

### 3. Tại sao cần giải mã HTTPS
Các script chỉ đọc được và sửa được phản hồi khi Shadowrocket **giải mã HTTPS** (MITM). Vì vậy chứng chỉ phải được cài và tin cậy, và các host dưới đây phải nằm trong danh sách MITM (module đã khai báo sẵn):

`api.revenuecat.com`, `firebaseremoteconfig.googleapis.com`, `api.locketcamera.com`, `firebasestorage.googleapis.com`, `raw.githubusercontent.com`

## Cài đặt

### Bước 1. Cài chứng chỉ để giải mã HTTPS
1. Mở Shadowrocket → tab **Cấu hình** → chạm biểu tượng `ⓘ` cạnh file cấu hình đang dùng → **HTTPS Decryption**.
2. Bấm **Cài đặt chứng chỉ**, cho phép tải hồ sơ cấu hình.
3. Vào **Cài đặt → Đã tải về hồ sơ** (hoặc Cài đặt chung → VPN & Quản lý thiết bị), cài hồ sơ vừa tải, nhập mật mã.
4. Vào **Cài đặt → Cài đặt chung → Giới thiệu → Cài đặt tin cậy chứng nhận**, bật **tin cậy hoàn toàn** cho chứng chỉ Shadowrocket.

### Bước 2. Thêm module
1. Mở Shadowrocket → tab **Cấu hình** → **Module** (hoặc chạm biểu tượng `+` → Module).
2. Dán đường dẫn module:

   ```
   https://raw.githubusercontent.com/hachlo/locket_gold_test/refs/heads/Main/VPNGold.sgmodule
   ```
3. Bật công tắc module.

### Bước 3. Bật kết nối và mở Locket
1. Bật công tắc kết nối của Shadowrocket (VPN).
2. **Tắt hẳn rồi mở lại app Locket** để app tải lại cấu hình.

> Nếu tắt VPN rồi bật lại mà Locket không nhận lại tính năng mà chỉ nhận tính năng Gold cơ bản, hãy xóa đi tải lại Locket.

**Lưu ý: Có thể xóa file RemoteConfig.sqlite3 ở trong file Data Locket để không phải xóa ứng dụng tải lại (nếu iPhone của bạn có quyền can thiệp được hệ thống)**

Đường dẫn cách xóa

   ```
/private/var/mobile/Containers/Data/Application/Bundle ID của Locket/Library/Application Support/Google/RemoteConfig
   ```
## Các file trong module

| File | Chạy ở | Việc làm |
|---|---|---|
| `VPNGold.sgmodule` | Shadowrocket | Khai báo script, rule và danh sách host cần giải mã |
| `Locket.js` | Phản hồi RevenueCat | Thêm gói Gold giả vào thông tin đăng ký |
| `del_header.js` | Request RevenueCat | Xoá ETag, đặt header vùng thành Mỹ |
| `Locket_rc_us.js` | Request Firebase Remote Config | Đặt quốc gia/múi giờ thành Mỹ |
| `Locket_Unlocked_Clean.js` | Phản hồi Firebase Remote Config | Bật các tính năng Gold |

## Khắc phục sự cố

| Triệu chứng | Cách xử lý |
|---|---|
| Không có tính năng nào được mở | Kiểm tra đã bật giải mã HTTPS và đã **tin cậy hoàn toàn** chứng chỉ; module đang bật |
| Chỉ mới mở được một vài tính năng | Tắt hẳn Locket rồi mở lại để app tải lại cấu hình |
| Tắt/bật VPN xong app không nhận | Khởi động lại Locket |
| Video vẫn 5 giây | Dùng VPN qua Mỹ |
| Mất tính năng sau khi Locket cập nhật | Locket có thể đã đổi cách kiểm tra; chờ bản cập nhật script |

💛 Locket Widget là sản phẩm của **Locket Labs, Inc.**

🐈 RevenueCat là sản phẩm của **RevenueCat, Inc.**

🤖 FLUX.2 [klein] 4B là mô hình AI của **Cloudflare, Inc.**
