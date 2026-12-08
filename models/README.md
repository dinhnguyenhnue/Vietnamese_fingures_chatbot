# Mô hình 3D tượng danh nhân (.glb)

Đặt file `.glb` của từng danh nhân vào thư mục này, rồi điền đường dẫn vào `statueModels` ở cuối `data.js`:

```js
"chu-van-an": { glb: "models/chu-van-an.glb" },
```

Trang chi tiết và Bảo tàng 3D sẽ tự tải mô hình. Khi đang tải hoặc tải lỗi, tượng mô phỏng bằng code vẫn hiện.
Kích thước được tự chuẩn hóa (cao 4,2 đơn vị, rộng tối đa 2,6), nên không cần chỉnh tỉ lệ trước.

## Cách tạo file .glb

1. **Quét tượng thật (đẹp nhất, bạn giữ bản quyền):** chụp 60–150 ảnh vòng quanh tượng bằng ứng dụng
   Polycam hoặc RealityScan trên điện thoại → xuất GLB.
2. **Tạo bằng AI từ ảnh chân dung/ảnh tượng:** Meshy (meshy.ai), Tripo (tripo3d.ai) hoặc Hunyuan3D
   (miễn phí trên Hugging Face). Dùng ảnh rõ mặt, nền đơn giản, toàn thân; chọn chất liệu đồng nếu có.

## Nén trước khi đưa lên web (rất nên làm)

Bản quét thường nặng 50–200 MB. Nén về dưới ~10 MB bằng gltf-transform (cần Node.js):

```
npx @gltf-transform/cli optimize input.glb chu-van-an.glb --compress draco --texture-compress webp --texture-size 2048 --simplify-ratio 0.25
```

Trình tải đã hỗ trợ sẵn nén Draco, Meshopt và ảnh WebP.

## Bản quét Sketchfab đang nhúng

Nguyễn Trãi, Nguyễn Đình Chiểu, Hồ Chí Minh đang nhúng bản quét công khai trên Sketchfab (khai báo ở trường `sketchfab`).
Website luôn hiện dòng ghi nguồn tác giả; không xóa dòng này. Nếu dùng cho mục đích chính thức (xuất bản, thương mại),
nên liên hệ tác giả để xin phép.
