---
title: "Blog cá nhân với Astro"
description: "Từ một thư mục Markdown đến trang bài viết, dữ liệu tìm kiếm và bản tin RSS."
published: "2026-12-14"
url: "https://github.com/CaoGiaTh1nh/caogiath1nh.github.io"
tags: ["Astro", "GitHub Pages", "Markdown"]
---

Blog này dùng giao diện mã nguồn mở của [ViegPhunt](https://github.com/ViegPhunt/viegphunt.github.io). Mình giữ quả địa cầu ASCII và hai chế độ sáng tối, rồi chuyển phần bài viết vào cùng kho mã nguồn với trang web.

## Một bài viết đi đâu sau khi lưu?

Mỗi bài có một thư mục riêng trong `src/content/blog/`. Tên thư mục quyết định đường dẫn, còn tiêu đề và mô tả nằm ở đầu tệp `index.md`. Nhờ vậy mình có thể sửa tiêu đề mà vẫn giữ nguyên liên kết đã chia sẻ.

Khi tạo trang tĩnh, Astro đọc các tệp Markdown để dựng [danh sách bài viết](/blog/), nhóm bài theo [thẻ](/tags/) và cập nhật [RSS](/rss.xml). Thanh tìm kiếm dùng một tệp JSON nhỏ chứa tiêu đề, mô tả và thẻ của từng bài.

## Thử ngay trên trang

Nhấn `Ctrl + K` hoặc phím `/` và gõ `lap trinh`. Bạn sẽ thấy [bài viết về tìm kiếm tiếng Việt](/blog/tim-kiem-khong-dau/) ngay cả khi gõ không dấu.
