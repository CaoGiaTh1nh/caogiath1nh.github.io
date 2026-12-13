# CaoGiaTh1nh

Blog tiếng Việt với Astro, Markdown và GitHub Pages. Địa chỉ dự kiến là [caogiath1nh.github.io](https://caogiath1nh.github.io/).

## Đăng lần đầu

Từ thư mục chứa tệp này, chạy `bash scripts/publish.sh` trong WSL có Git và GitHub CLI. Nếu cần, đăng nhập trên trình duyệt bằng tài khoản `CaoGiaTh1nh`. Chọn HTTPS khi GitHub CLI hỏi giao thức.

Script tạo repo **công khai** `CaoGiaTh1nh/caogiath1nh.github.io` nếu chưa có, đẩy các commit của nhánh `main` rồi bật Pages với GitHub Actions. Script dừng khi tài khoản không khớp hoặc repo hiện có là riêng tư. Script không tự thêm tệp hay tạo commit.

Các lần đẩy lên `main` tiếp theo sẽ tự triển khai. Theo dõi [GitHub Actions](https://github.com/CaoGiaTh1nh/caogiath1nh.github.io/actions). Nếu lần chạy đầu bắt đầu trước khi bật Pages và báo lỗi, chọn **Re-run all jobs** sau khi script kết thúc.

## Viết bài

Tạo `src/content/blog/ten-bai/index.md` để có đường dẫn `/blog/ten-bai/`. Mở đầu tệp bằng phần thông tin sau.

```yaml
---
title: "Tiêu đề bài viết"
description: "Mô tả hiển thị trên thẻ bài viết và trong tìm kiếm."
published: "2026-12-14"
tags: ["Ghi chép"]
draft: true
---
```

Viết nội dung Markdown sau dấu `---` cuối cùng. Xóa dòng `draft: true` để bài xuất hiện trên trang. Bản nháp vẫn đọc được trong repo công khai. Giữ nguyên `published` khi sửa bài và thêm `updated` nếu cần. Có thể thêm `series` để nhóm bài hoặc `banner: "./images/banner.png"` để đặt ảnh bìa.

Dự án nằm ở `src/content/projects/ten-du-an/index.md` và cần thêm trường `url` trỏ tới dự án. Xem ví dụ trong thư mục `blog-ca-nhan`. Chỉnh tên, mô tả, giới thiệu và liên hệ trong `data.json`. Thêm ảnh vào `src/assets/about/` để hiện bộ ảnh.

## Chạy trên máy

Dùng Node.js 26 và npm từ 11.20 theo `.nvmrc` và `package.json`.

```bash
nvm install
npm ci
npm run dev
```

Mở [localhost:4321](http://localhost:4321/). Kiểm tra trước khi đẩy bằng `npm run lint && npm run check && npm run build`.

Công cụ `npm run fetch` chỉ dùng khi muốn nhập thêm bài từ các repo khai báo trong `data.json`. Cài Python 3.11+ và chạy `pip install -r requirements.txt` trước khi dùng. Công cụ từ chối thư mục trùng tên. GitHub Actions đọc trực tiếp nội dung đã commit.

Giao diện dựa trên [ViegPhunt](https://github.com/ViegPhunt/viegphunt.github.io) theo [giấy phép MIT](LICENSE).
