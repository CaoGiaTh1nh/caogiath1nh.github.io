---
title: "Tìm “lập trình” bằng từ khóa “lap trinh”"
description: "Cách thanh tìm kiếm trên blog xử lý dấu tiếng Việt, chữ đ và thứ tự các từ trong truy vấn."
published: "2026-12-14"
tags: ["JavaScript", "Tiếng Việt"]
---

Thử gõ `lap trinh` vào ô tìm kiếm trên [trang chủ](/). Bài này vẫn xuất hiện dù tiêu đề có dấu. Bí quyết là đưa từ khóa và nội dung cần tìm về cùng một dạng trước khi so sánh.

## Tách dấu khỏi chữ cái

Trong JavaScript, `normalize("NFD")` tách chữ **ậ** thành chữ **a**, dấu chấm dưới và dấu mũ. Khi đó có thể dùng `\p{M}` để bỏ các dấu kết hợp.

```js
function normalize(text) {
    return text.normalize("NFD")
        .replace(/\p{M}/gu, "")
        .replace(/đ/gi, "d")
        .toLowerCase()
}

console.log(normalize("Lập trình")) // lap trinh
console.log(normalize("Đường dẫn")) // duong dan
```

Chữ **đ** cần một bước riêng. Dù gọi `normalize("NFD")`, nó vẫn là **đ**. Nếu bỏ dòng thay thế thứ hai, tìm `duong dan` sẽ không khớp với “Đường dẫn”.

## Tìm nhiều từ cùng lúc

Blog ghép tiêu đề, mô tả và các thẻ thành một chuỗi để tìm kiếm. Mỗi từ trong truy vấn phải xuất hiện trong chuỗi đó, theo thứ tự nào cũng được.

```js
const text = normalize("Lập trình JavaScript")
const words = normalize("javascript lap").trim().split(/\s+/)
console.log(words.every(word => text.includes(word))) // true
```

Cách này có một đánh đổi. Các từ “ma”, “má” và “mã” đều thành `ma`. Với một blog nhỏ, mình chấp nhận đọc thêm vài kết quả để có thể tìm nhanh cả khi tắt bộ gõ tiếng Việt.
