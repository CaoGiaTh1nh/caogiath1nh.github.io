---
title: "Blog cá nhân với Astro"
description: "Từ một thư mục Markdown đến trang bài viết, dữ liệu tìm kiếm và bản tin RSS."
published: "2026-12-14"
url: "https://github.com/CaoGiaTh1nh/caogiath1nh.github.io"
tags: ["Astro", "GitHub Pages", "Markdown"]
---

Bài viết và mã nguồn của blog nằm trong cùng một repo. Mình có thể sửa một đoạn văn, cập nhật giao diện và xem lại lịch sử thay đổi ở cùng một nơi.

## Một bài viết đi đâu sau khi lưu?

Mỗi bài có một thư mục riêng trong `src/content/blog/`. Tên thư mục quyết định đường dẫn, còn tiêu đề và mô tả nằm ở đầu tệp `index.md`. Nhờ vậy mình có thể sửa tiêu đề mà vẫn giữ nguyên liên kết đã chia sẻ.

Khi tạo trang tĩnh, Astro đọc các tệp Markdown để dựng [danh sách bài viết](/blog/), nhóm bài theo [thẻ](/tags/) và cập nhật [RSS](/rss.xml). Thanh tìm kiếm dùng một tệp JSON nhỏ chứa tiêu đề, mô tả và thẻ của từng bài.

## Thử ngay trên trang

Nhấn `Ctrl + K` hoặc phím `/` và gõ `lap trinh`. Bạn sẽ thấy [bài viết về tìm kiếm tiếng Việt](/blog/tim-kiem-khong-dau/) ngay cả khi gõ không dấu.
