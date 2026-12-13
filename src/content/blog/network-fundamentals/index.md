---
title: "Network Fundamentals"
description: "Từ mô hình OSI và TCP/IP đến cấu trúc gói tin, cách DNS phân giải tên miền và cách các giao thức HTTP, TLS, SMB hoạt động."
published: "2026-12-14"
tags: ["Mạng máy tính", "TCP/IP", "DNS"]
banner: "https://img.magnific.com/premium-photo/wifi-icon-special-blue-banner-background-abstract-wifi-network-signal-concept_817921-41366.jpg?semt=ais_hybrid&w=740&q=80"
---

# I) OSI and TCP/IP Model
> OSI và TCP/IP đều là các mô hình logic. Điểm chung của 2 mô hình này là chúng đều mô tả các thức truyền tải giữa các thiết bị trong môi trường mạng.
- OSI Model có 7 layer: Physical layer, Data Link layer, Network layer, Transport layer, Session layer, Presentation layer, Application layer. **Mỗi layer sẽ đảm nhiệm 1 công việc riêng biệt**
- TCP/IP Model có 5 layer: Physical layer, Data link layer, Network layer, Transport layer, Application layer. Model này được sử dụng như một phương thức giao tiếp mạng.
## 1) OSI Model
### a) Physical Layer ( Lớp vật lí) - PDU : `bit`

![Vị trí lớp vật lý trong mô hình OSI bảy lớp](./image.png)

- Lớp vật lý truyền dữ liệu dạng bit 0/1 qua môi trường vật lý.
- Nó chuyển đổi dữ liệu thành tín hiệu có thể truyền được qua cáp quang, dây dẫn... etc và chuyển đổi ngược lại tín hiệu thành dữ liệu cho bộ thu.

### b) Data link layer( Lớp liên kết) - PDU : `frame`
- Lớp liên kết nằm giữa ` lớp physical `, và ` lớp network `, tầng này chịu trách nhiệm truyền tải các `frame` dữ liệu theo từng một `node`  mạng này sang `node` mạng khác.

![Vị trí lớp liên kết dữ liệu giữa lớp mạng và lớp vật lý](./image-1.png)

Tầng này giúp phát hiện và sửa lỗi trong quá trình truyền dữ liệu, đồng thời quản lí luồng dữ liệu để máy nhận không bị quá tải.
> **Tầng liên kết được chưa thành 2 lớp con**
- Lớp con điều khiển liên kết logic(LLC - Logical Link Control): Có chức năng quản lí việc truyền dữ liệu giữa các thiết bị trên cùng 1 mạng. LLC chịu trách nhiệm phát hiện lỗi, điều khiển luồng dữ liệu và cung cấp điểm dịch vụ cho Tầng mạng. Lớp LLC cho phép các ` Tầng mạng ` khác nhau (như IP, IPX) sử dụng chung 1 liên kết `Data layer`.

- Lớp con Điều khiểm truy cập phương tiện (MAC - Media Address Control): Chịu trách nhiệm xác định địa chỉ vật lý các thiết bị trong mạng. `Data Link Layer` sử dụng các địa chỉ của MAC để truyền dữ liệu từ một thiết bị cụ thể tới một thiết bị khác trong cùng một phân đoạn mạng.

### c) Network Layer (Lớp mạng) - PDU: `packet (gói tin)`
- Network layer có chức năng `định tuyến` xác định và lựa chọn đường tối ưu nhất để truyền tải dữ liệu
- Tầng mạng địa chỉ hóa logic (Logical Addressing) : Gắn địa chỉ IP nguồn và IP đích vào, giúp xác định đâu là ` nguồn phát ` và ` nguồn đến `.

### d) Transport layer (Lớp vận chuyển) - PDU: `Segment ( với TCP) ` `Datagram (với UDP)`
- Tầng này vận chuyển dữ liệu từ tiến trình này sang tiến trình khác ( process to process) một cách đáng tin cậy và nhanh chống
- **Chức năng** : Phân tách cách dữ liệu ở phần trên thành các dữ liệu nhỏ hơn (Segmentation), kiểm soát luồng dữ liệu ( Flow control) dể tránh làm quá tải máy nhận. Kiểm soát lỗi và yêu câu gửi lại các phần dữ liệu bị mất.
- **Giao thức** :
    + TCP: Chậm nhưng chắc chắn, đảm bảo dữ liện đến đầy đủ và theo thứ tự
    + UDP: Nhanh nhưng không chắc chắn, phù hợp với livestream và game online

### e) Session layer ( Lớp phiên)
- Lớp phiên đảm nhận vai trò quản lí các phiên giao tiếp của thiết bị mạng, bao gồm : `thiết lập, duy trì, và kết thúc phiên giao tiếp`. Nó cung cấp các điểm đánh dấu `(checkpoints)` trong quá trình truyền dữ liệu. Nếu mạng bị rớt giữa chừng, quá trình tải lại có thể tiếp tục từ checkpoint gần nhất thay vì phải tải lại từ đầu
- Đồng bộ hóa dữ liệu và thời gian
- Quản lí đăng nhập và đăng xuất : `Session layer` cung cấp cơ chế quản lý quá trình đăng nhập và đăng xuất vào hệ thống
>Giao thức tiêu biểu: NetBIOS

### f) Presentation layer (Lớp biểu diễn)
Tầng này có chức năng giải quyết các đề liên quan tới ngữ nghĩa và cú pháp thông tin được truyền đi. Biểu diễn thông tin phù hợp với thông tin người dùng và ngược lại.

Tầng này có 3 chức năng chính.
- **DỊCH**: Tầng này nhận dữ liệu từ ứng dụng. Dữ liệu này dạng số,và kí tự. `Presentation layer` chuyển dữ liệu dạng kí tự và số sang mã *NHỊ PHÂN* mà máy được được
- **NÉN**: Trước khi truyền dữ liệu, tầng dịch giúp giảm lượng bit trên file gốc. Quá trình giảm bit này có thể làm dữ liệu đi hoặc không. Khi kích thước tệp giảm xuống, nó có thể truyền đi đến đích nhanh hơn
- **MÃ HÓA/ GIẢI MÃ**: Để bảo toàn dữ liệu, khi gửi đi dữ liệu sẽ được mã hóa. Ở phía người gửi, dữ liệu được mã hóa. Ở phía người nhận, dữ liệu được giải mã. Giao thức `Secure Sockets Layer` được dùng để mã hóa và giải mã.

>Định dạng/Giao thức: JPEG, PNG, MP4, SSL/TLS.
### g) Application layer ( Lớp ứng dụng)
Chức năng :
- Biểu diễn dữ liệu, đảm bảo dữ liệu được trình bày ở định dạng người gửi và người nhận đều hiểu được
- Cung cấp quyền truy cập trực tiếp và nhiều dịch vụ mạng cho người dùng

>Giao thức : HTTP dùng duyệt web, FTP dùng tải tệp tin, SMTP dùng cho email, DNS dùng phân giải tên miền

## 2) Chi tiết Data Link Layer - Cấu trúc Frame ( Ethernet Frame)
Cấu trúc `frame` thường bao gồm : **Frame header, Payload field, Trailer,và Flag**

### a) Frame header
Frame header nằm ở đầu Ethernet Frame, nó chứa thông tin thiết bị Layer 2 để biết frame được gửi từ đâu, gửi đến đâu và payload bên trong giao thức gì.
```
+-------------------+-------------------+-----------+
| Destination MAC   | Source MAC        | EtherType |
| 6 bytes           | 6 bytes           | 2 bytes   |
+-------------------+-------------------+-----------+ Tổng độ dài 14 bytes
```
>Destination MAC Address
- Độ dài 6 bytes ( 48 bits) , ví dụ `00 50 56 c0 00 08` thì được định dạng MAC `00:50:56:c0:00:08`
&rarr; Cho biết Ethernet Frame hiện tại cần được chuyển tới interface nào trong layer 2

VD:
```
PC A có MAC là : AA:AA:AA:AA:AA:AA

ROUTER B có MAC là : BB:BB:BB:BB:BB:BB

-> Nếu PC A gửi packet ra internet, Ethernet Header có thể là : Destination MAC `BB:BB:BB:BB:BB:BB` tức là MAC của Router
```
> Source MAC Address
- ĐỘ dài 6 bytes(48 bits) &rarr; Tác dụng là cho biết interface nào vừa gửi Ethernet Frame trên đoạn mạng hiện tại.

VD:
```
Src MAC = PC
Dst MAC = Router
```
- Khi Router chuyển `packet` sang 1 máy khác, thì Src MAC sẽ bị thay đổi
```
Router 1 → Router 2

Src MAC = Router 1
Dst MAC = Router 2
```

>EtherType

- Độ dài là 2 bytes &rarr; Payload phía sau Ethernet Header thuộc giao thức nào

|    Hex   | Giao thức |
|   :---:  | :---: |
| `0x0800` | IPv4 |
| `0x0806` | ARP |
| `0x86DD` | IPv6|

Ví dụ :
```
00 50 56 c0 00 08 | 00 0c 29 3e 5b 7a | 08 00 | 45 00 00 3c ...
\_________________/ \_________________/ \____/   \_____________
 Destination MAC      Source MAC        Type       Payload
      6 byte              6 byte        2 byte

```

### b) Payload
- `Payload` là phần dữ liệu nằm sau EtherType trong Ethernet Frame. Payload của Ethernet chứa toàn bộ dữ liệu Packet của các tầng trên
- Kích thước khoảng `46 bytes → 1500 bytes` ( nếu dữ liệu < 46 bytes thì sẽ có thêm padding)

### c) Trailer
- Trong Ethernet, Trailer chứa trường FCS (Frame Check Sequence), có độ dài 4 byte.
    + Trong đó có `Checksum` hoặc `CRC(Cyclic Redundancy Check)`: Các giá trị này để phát hiện các lỗi có thể xảy ra trong quá trình truyền dữ liệu

### d) Flag

![Khung dữ liệu trước và sau khi chèn các byte đánh dấu](./image-2.png)

>[ BẮT ĐẦU FRAME ]   dữ liệu   [ KẾT THÚC FRAME ]

Flag chỉ là một mẫu bit đặc biệt dùng để đánh dấu ranh giới frame trong một số giao thức Layer 2

## 3) Chi tiết Network Layer - Cấu trúc Packet ( IP Header)
- `Layer 3` đóng gói dữ liệu nhận từ `Layer 4` rồi đóng gói thành `Packet` để truyền qua nhiều mạng khác nhau

> Cấu trúc IPv4 Header

- Độ dài tối thiểu `20 bytes`

#### 1) Version
Độ dài 4 bits &rarr; Dùng để chỉ phiên bản IP
**Với IPv4, Version = 4**
#### 2) IHL - Internet Header Length
- IHL có độ dài 4 bits,` IHL cho biết IPv4 Header dài bao nhiêu`

```
Ví dụ byte đầu = 45

0100   | 0101
  ↑       ↑
Version  IHL

-> 0100 = 4 → IPv4.
-> 0101 = 5 → 5 × 4 = 20 bytes
```

#### 3) DSCP / ECN
> Trước kia là TOS - Type of Service

- Độ dài : 8 bits ( 1 bytes)
    + DSCP = 6 bits : DSCP dùng để phân loại và ưu tiên traffic.
    + ECN = 2 bits : ECN hỗ trợ thông báo tình trạng nghẽn mạng mà không nhất thiết phải drop packet.
#### 4) Total Length
Độ dài 2 bytes, `Cho biết tổng kích thước của toàn bộ IPv4 Packet`
```
Total Length
=
IPv4 Header + IPv4 Payload

Ví dụ:
Total Length = 60 bytes

IHL = 5

IPv4 Header:    5 × 4 = 20 bytes

Vậy payload:    60 - 20 = 40 bytes
```

#### 5) Identification

Độ dài 2 bytes
- Nếu một IP Packet được chia thành nhiều mảnh, `Identification` được sử dụng để nhận diện các packet đó

VD:
```
ID = 0x1234

Fragment 1 → ID = 0x1234
Fragment 2 → ID = 0x1234
Fragment 3 → ID = 0x1234
```

#### 6) Flags & Fragment Offset
Độ dài 2 bytes : `3 bits Flags` và `13 bits offset`

> Flags

```
Bit 0          Bit 1          Bit 2
+--------------+--------------+--------------+
|   Reserved   |      DF      |      MF      |
|    (luôn 0)  | (Don't Frag) | (More Frag)  |
+--------------+--------------+--------------+
```

- Bit 0 - Reserved (R): Luôn bằng 0
- Bit 1 : DF &rarr; DF = 1: Cấm phân mảnh , DF = 0 : Còn phân mảnh được
- Bit 2 - More Fragments (MF): MF = 1 : Còn mảnh, gói tin hiện tại chưa phải cuối cùng

> Fragment Offset
- Cho biết vị trí của mảnh vỡ đó so với base gốc

#### 7) TTL – Time To Live
Độ dài : 1 byte
- TTL giới hạn số hop/router mà packet có thể đi qua.
VD :
```
TTL = 64

Qua router đầu tiên: 63
qua router tiếp theo: 62
và cứ giảm dần

-> TTL = 0
packet bị loại bỏ.

- Mục đích là tránh routing loop vô hạn.
```

#### 8) Protocol
Độ dài 8 bits
- Cho biết `Payload` của IPv4 đang thuộc loại giao thức nào

```
Protocol    Giao thức

1            ICMP
6            TCP
17           UDP
```

## 4) Chi tiết Transport Layer – Cấu trúc Segment (TCP Header)

![Các trường trong phần đầu của TCP segment](./image-3.png)

### a) Source port / Destination port
- Đều dài 16bits.
- `Source port` là số port của ứng dụng **gửi** dữ liệu
- `Destination port` là số port của ứng dụng **nhận** dữ liệu

```c
Một số port phổ biến:

22  → SSH
53  → DNS
80  → HTTP
443 → HTTPS
445 → SMB
```

Ví dụ
```
Source port = 52000
Đây là port tạm thời được máy client tạo

Destination port = 80

---> máy gửi dữ liệu tới HTTP
```

### b) Sequence Number / Acknowledgment Number
- `Sequence Number` dài 4 bytes , có chức năng đánh số thứ tự cho gói tin, để bên nhận có thể sắp xếp lại

- `Acknowledgment Number` dài 4 bytes, nó được sử dụng để xác nhận dữ liệu đã nhận
```
Lần 1 :
A gửi 100 bytes:              Seq = 1;  Dung lượng = 100
B nhận và trả lời:            ACK = 101

Lần 2 :
A gửi 100 bytes tiếp theo:    Seq = 101; Dung lượng = 100
B nhận và trả lời :           ACK = 201
```

### c) Data offset
- Có độ dài 4bits, tác dụng cho biết TCP Header, giá trị được tính theo đơn vị `32 bits word`

Ví dụ :
```
Data offset = 5

Nghĩa là : 5 x 32 bits = 160bits = 20 bytes
-> Tổng độ dài của các trường bắt buộc luôn luôn là 20 bytes
```

### d) Reserved
- Dài 3 bits, hiện tại luôn đặt bằng 0
> Chúng tồn tại để sau này có thể mở rộng giao thức mà không cần thay đổi toàn bộ cấu trúc TCP.

### e) Control Flags

- Độ dài : 9 bits
- Đây là các cờ điều khiển của TCP, dùng quản lí trạng thái kết nối
- Các flag bao gồm : `SYN, ACK, FIN, RST, PSH, URG`, chi tiết từng cái như sau.

>SYN ( Synchronize)

- Dùng để bắt đầu 1 kết nối TCP
- Trong quá trình `TCP Three-way handshake`, gói đầu tiên luôn có `SYN = 1`

>ACK (Acknowlegdgment)
- Cho biết trường **ACK Number** có giá trị hợp lệ
- Sau khi handshake hoàn tất, hầu hết segment TCP có giá trị ACK = 1

> FIN ( Finish)
- Báo hiệu kết thúc kết nối TCP
- Khi một bên gửi `FIN` , tức là nó báo không còn dữ liệu để gửi nữa

>RST (Reset)
- Dùng để reset ngay lập tức kết nối của TCP
- Trường hợp xảy ra :
    + Gửi tới `port không tồn tại`
    + Kết nối bị lỗi
    + Server từ chối kết nối

&rarr; RST sẽ **hủy phiên TCP ngay lập tức**, không cần đóng theo quy trình `FIN`

>PSH (Push)
- Yêu cầu bên nhận **chuyển dữ liệu lên Application Layer ngay lập tức** thay vì đợi buffer đầy
- Điều này thường xảy ra với:
    + SSH
    + Telnet
    + Các ứng dụng `realtime`
> URG ( Urgent)
- Cho biết có dữ liệu khẩn cấp trong segment và trường hợp Urgent Pointer cần được xét
### f) Window Size
- Độ dài : 16 bits
- Trường Window Size dùng trong cơ chế **Flow Control** của TCP, nó cho biết ` bên nhận còn bao nhiêu bộ đệm để nhận dữ liệu `

VD:
```
Window Size = 5000

-> Nghĩa là người gửi có thể gửi tối đa 5000bytes dữ liệu trước khi cần ACK mới
```
>Urgent Pointer (16 bit)

- Trường này chỉ có ý nghĩa khi URG flag = 1.

- Urgent Pointer chỉ ra vị trí kết thúc của dữ liệu khẩn cấp trong segment.

&rarr; Nhờ đó tránh tràn buffer, điều chỉnh tốc độ truyền dữ liệu.

### g) Checksum
- Độ dài 16 bits,
- Dùng để kiểm tra lỗi trong TCP segment
- Nó được tính dựa trên
    + TCP Header
    + TCP Data
    + Psuedo Header từ IP Layer
- Khi gói tin đến nơi, bên nhận sẽ:
    + Tính lại checksum
    + So sánh với giá trị trong header

>Nếu ` khác nhau ` -> packet bị lỗi và bị loại bỏ
## 5) UDP Header

|    Field   | Độ dài |  Chức năng   |
|   :---:  | :---: | :---:|
| `Source Port` | 16 bits | Xác định số cổng của người người|
| `Destination Port` | 16 bits |Xác định số cổng của người nhận|
| `Total Length` | 16 bits | Cho biết tổng chiều dài của UDP Header và data |
|`Checksum`|16 bits| Được sử dụng để check lỗi ( tùy chọn trong IPv4, ` bắt buộc trong IPv6 `)|

# II) Các giao thức
## 1) ICMP
- ICMP = `Internet Control Message Protocol`
- Nó không dùng để truyền dữ liệu ứng dụng thông thường như TCP hay UDP. Mục đích chính của ICMP là :
```
Kiểm tra kết nối (ví dụ: ping)
Thông báo lỗi (ví dụ: destination unreachable)
Hỗ trợ phân tích đường đi (ví dụ: traceroute)
```
> Cấu trúc ICMP Header
- Header bao gồm :
    + **Type**: Loại message
    + **Code**: Chi tiết của loại message
    + **Checksum**: Kiểm tra lỗi
    + **Data**
```
Type 8 = Echo Request (Ping Request)
Type 0 = Echo Reply
Type 3 = Destination Unreachable
Type 11 = Time Exceeded

Với Type 3, trường Code cho biết nguyên nhân cụ thể

Code 0 = Network Unreachable
Code 1 = Host Unreachable
Code 3 = Port Unreachable
Code 13 = Administratively Filtered
```
> Ping Echo Request/Reply
Với lab **R1** &rarr; **R2**
- R1 gửi Echo Request (Type 8, Code 0)
- R2 trả lời Echo Reply (Type 0, Code 0)

Kết quả là `ping thành công` , Round time trip được đo

Ý nghĩa &rarr; Kiểm tra connect,độ trể, phát hiện packet loss

> Destination Unreachable
- ICMP Destination Unreachable được sử dụng khi packet không thể đến được đích

- Ví dụ Type = 3, Code = 3 tức là `Destination Unreachable` → `Port Unreachable` ( thiết bị đích có thể tồn tại, nhưng không có dịch vụ đang lắng nghe tại port được gửi tới)

> Data
- Phần Data của ICMP nằm ở sau ICMP Header, nó không bị giới hạn về độ dài thay đổi và nội dung không bị quy định chặt chẻ nên có thể chứa nhiều bytes khác

`Type | Code | Checksum | Identifier | Sequence Number | Data`

- Trong hoạt động bình thường, phần data thường chứa các byte để kiểm tra dữ liệu gửi đi và nhận về. Tuy nhiên vì không ràn buộc về dữ liệu, nên có thể sử dụng để giấu thông tin

VD:
```
Packet 1
Sequence Number: 1
Data: 48 65 6C 6C 6F

Packet 2
Sequence Number: 2
Data: 5F 31 32 33

========================
Packet 1 → Hello
Packet 2 → _123
```
- Nếu thông tin cần giấu có kích thước lớn, dữ liệu có thể được chia thành nhiều gói ICMP. Khi đó, Sequence Number có thể được dùng để xác định thứ tự các gói rồi ghép phần Data.

## 2) TCP vs UDP

> 3-Way Handshake - Kết nối

- Máy gửi và máy nhận thiết lập liên kết trước khi bắt đầu truyền dữ liệu

![Ba bước thiết lập kết nối TCP giữa máy khách và máy chủ](./image-5.png)

```
B1 :Host A khởi tạo kết nối bằng cách gửi tín hiệu TCP SYN (Mang mã ngẫu nhiên, ví dụ 5432)

B2 :Server nhận được gói tin từ Host thì sẽ gửi lại mã tín hiệu SYN của Server, kèm theo là tín hiệu phản hồi ACK bằng số của Host A + 1 ( 5432 + 1 = 5433)

B3 : Host nhận được gói tín của Server thì sẽ gửi lại tín hiệu phản hồi ACK bằng số của Server ( 6051 +1 =6052)
```

&rarr; **Sau khi hoàn tất quá trình 3WH, thì 2 máy chủ mới bắt đầu quá trình  trao đổi dữ liệu**

> 4-Way handshake - Đóng kết nối

![Bốn thông điệp khi đóng kết nối TCP](./image-6.png)

```
Host A gửi tín hiệu TCP có cờ FIN = 1 ( Finish) cho Server

Server nhận gói tin, gửi lại xác nhận ACK

Server gửi tiếp tín hiệu TCM có cờ FIN = 1 cho Host A

Host A nhận gói tin, và xác nhận ACK

Sau đó thì cả 2 kết thúc kết nối
```

> So sánh Overhead

- TCP Header : **Tối thiểu 20 bytes**
- UDP Header : **8 bytes**

```
TCP Header bao gồm:
- Source Port : 2 byte
- Destination Port : 2 byte
- Sequence Number : 4 byte
- ACK Number : 4 byte
- Data offset ...
- Flags ...
- Window Size : 2 byte
- Checksum : 2 byte
- Urgent Pointer : 2 bytes
---------------------------------
Tối thiểu : 20 bytes
```

```
UDP Header bao gồm :
- Source Port : 2 byte
- Destination Port : 2 byte
- Length : 2 byte
- Checksum : 2 byte
----------------------------------
Tổng  : 8 bytes

-> UDP KHÔNG CÓ : Sequence Number, ACK Number, Data offset, Flags, Window Size, Urgent Pointer
```

- TCP khi kết nối cần thực hiện 3 shake, đóng cần thực hiện 4 shake
- UDP thực hiện việc truyền các gói tin 1 cách trực tiếp, không có thông báo nhận từ server gửi về Client
```
UDP

Client                        Server

 DATA  --------------------->
 DATA  --------------------->
```
## 3) DNS

![Đường đi của truy vấn DNS từ trình duyệt đến máy chủ phân giải](./image-7.png)

- DNS ( Domain Name System) là hệ thống phân giải tên miền thành các thông tin tương ứng, phổ biến nhất là địa chỉ IP
>DNS Query và DNS Response
- Khi máy tính cần biết địa chỉ IP của một tên miền , nó gửi một `DNS Query` đến **DNS Server**. Sau đó **DNS Server** xử lí truy vấn và gửi lại một `DNS Response`
```
Client                              DNS Server
   |                                     |
   |---- Query: example.com A? --------->|
   |                                     |
   |<--- Response: 104.20.23.154 --------|
```
- Cấu trúc tổng quát của `DNS Message`
    - Header : Thông tin điều khiển của DNS Message
    - Question : Nội dung cần truy vấn
    - Answer : Câu trả lời trực tiếp cho truy vấn
    - Authority : Thông tin về DNS có thẩm quyền
    - Additional : Các thông tin bổ sung

- Cấu trúc của `DNS Query` thường bao gồm : **Header** và **Answer**
- Cấu trúc của `DNS Response`thường bao gồn : **Header**, **Question** và **Answer**

> DNS Header
- Kích thước cố định : `12 bytes`
```
    Transaction ID : 2 bytes
    FLags          : 2 bytes
    QDCOUNT        : 2 bytes
    ANCOUNT        : 2 bytes
    NSCOUNT        : 2 bytes
    ARCOUNT        : 2 bytes
```
- Transaction ID &rarr; là giá trị 16 bits dùng để liên kết DNS Query với DNS Response tương ứng
- Flags bao gồm : `QR, AA, TC, RD, RA, RCODE`( QR = 0 → DNS Query,
QR = 1 → DNS Response)

>DNS Message
- Trong `DNS Message` chứa **DNS Header** và 4 **section** : Question, Answer, Authority, Additional

```
QDCOUNT -> số entry trong Question
ANCOUNT -> số Resource Record trong Answer
NSCOUNT -> số Resource Record trong Authority
ARCOUNT -> số Resource Record trong Additional
```

VD :
```
QDCOUNT = 1
ANCOUNT = 2
NSCOUNT = 0
ARCOUNT = 0

Tức là :
    - 1 Question
    - 2 Answer Records
    - 0 Authority
    - 0 Additional Records
```

### Question Section

- Khi client muốn hỏi DNS server thông tin, phần `Question` thường gồm : `QNAME`, `QTYPE`, `QCLASS`
```
QNAME = tên domain cần hỏi
QTYPE = tên record muốn hỏi
QCLASS = thường là tên Internet
```

### Resource Record
- Trong các phần :
```
Answer
Authority
Additional
```
Dữ liệu thường được biểu diễn dưới dạng  **Resouce Record(RR)**

Cấu trúc tổng quát :
```
NAME
TYPE
CLASS
TTL
RDLENGTH
RDATA
```
Ví dụ một **A Record**

```
NAME      = example.com
TYPE      = A
CLASS     = IN
TTL       = 300
RDLENGTH  = 4
RDATA     = 104.20.23.154
```

### Record Types

#### Type A
- Viết tắt của `Address Record`, ánh xạ từ tên miền sang địa chỉ IPv4

![Kết quả tra cứu bản ghi A của example.com](./image-8.png)

#### Type AAAA

- Ánh xạ từ tên miền sang IPv6

![Các địa chỉ IPv6 trong bản ghi AAAA](./image-10.png)

#### Type TXT
- Kiểm tra các dữ liệu dạng text

![Ví dụ kết quả tra cứu bản ghi TXT](./image-11.png)

#### Type MX
- Kiểm tra ai sẽ chịu trách nhiệm cho đường dẫn

![Kết quả truy vấn bản ghi MX của tên miền](./image-12.png)

#### Type CNAME
- Cho biết tên chính tắc

![Tên miền chính được trả về trong bản ghi CNAME](./image-13.png)

### Recursive và Iterative
- `Recursive Query` là kiểu truy vấn trong đó client yêu cầu DNS Resolver tìm và trả về kết quả cuối cùng.

- `Iterative Query` là DNS server không nhất thiết phải trả về kết quả cuối cùng, thay vào đó nó có thể trả về thông tin về một DNS server khác để bên gửi truy vấn tiếp tục hỏi

## 4) HTTP/HTTPS
### KHÁI NIỆM CƠ BẢN

![Thanh địa chỉ của trang sử dụng HTTP](./image-14.png)

- `HTTP` là viết tắt của **HyperText Transfer Protocol** (Giao thức truyền siêu văn bản) là giao thức cơ bản dùng cho World Wide Web (www) để truyền tải dữ liệu dưới dạng văn bản, hình ảnh, video, âm thanh và tệp tin khác từ Web đến server

![Thanh địa chỉ của trang sử dụng HTTPS](./image-15.png)

- `HTTPS` là viết tắt của **HyperText Transfer Protocol Secure**. Vấn để của  *HTTP* là các dữ liệu từ máy chủ đến Web không được mã hóa, do đó dễ bị đánh cắp. Giao thức HTTPS khắc phục điều này bằng cách sử dụng SSL (lớp cổng bảo mật), giúp ***tạo kết nối mã hóa an toàn*** giữa máy chủ và trình duyệt. Từ đó bảo vệ được thông tin người dùng.

![So sánh dữ liệu truyền qua HTTP và HTTPS](./image-16.png)

### REQUEST METHODS
- Có tất cả 9 loại `REQUEST`, trong đó có **GET** và **POST** là 2 request dùng nhiều nhất
    - GET: Được dùng để lấy thông tin từ `server` theo **URL** cung cấp
    - HEAD : Giống với **GET** nhưng response trả về không có body, chỉ có header
    - POST: Gửi thông tin tới server thông qua các biểu mẫu HTTP
    - PUT: Ghi đè tất cả thông tin của đối tượng với những gì được gửi lên
    - PATCH : Ghi đè các thông tin được thay đổi của đối tượng
    - DELETE: Xóa tài nguyên trên server
    - CONNECT: Thiết lpaaj một kết nối tới server theo URL
    - OPTIONS: Mô tả các tùy chọn để giao tiếp cho resource
    - TRACE : Thực hiện một bài test loop - back theo đường dẫn đến resource

```
HTTP Method    curl
----------------------------------------
GET            curl URL
POST           curl -X POST URL
PUT            curl -X PUT URL
PATCH          curl -X PATCH URL
DELETE         curl -X DELETE URL
HEAD           curl -I URL
```
### MÃ TRẠNG THÁI
- Mã trạng thái trong response cho biết kết quả
```
1xx     Thông tin      100 Continue, 101, Switching Protocols

2xx     Thành công     200 OK, 201 Created, 204 No Content

3xx     Chuyển hướng   301 Moved Permanently, 302 Found, 304 Not Modified

4xx     Lỗi phía CLIENT     400 Bad Rq, 401 Unauthorized, 403 Forbidden, 404 Not Found

5xx     Lỗi phía SERVER     500 Internal Server Error, 502 Bad Gatway, 503 Service Unavaible
```
- 4xx = lỗi phía gọi ( Sai URL, thiếu quyền, thiếu tham số)
- 5xx = lỗi phía server ( code lỗi, server quá tải, backend chết)

### TỔNG QUAN VỀ SSL/TLS
- `SSL` viết tắt của Security Socket Layer. SSL là một giao thức mật mã truyền thông tin an toàn thông qua mạng máy tính. Tuy nhiên có nhiều lỗ hỏng nên ngày nay ít được sử dụng hơn TLS
- `TLS` viết tắt của Transport Layer Security, cũng là một giao thức mật mã truyền thông tin nhưng an toàn và tốt hơn SSL. Các phiên bản sau này là **TLS 1.1, 1.2, 1.3**

- **TÁC DỤNG của SSL/TLS** : Khi chúng ta truy cập đến một trang web ví dụ như `http://httpbin.org`, thì có thể trang web này là giả mạo, hay việc truyền thông tin dữ liệu như username, password trên trang này có nguy cơ bị người khác bắt gói tin và đọc nội dung bên trong, nhưng với `https://httpbin.org` có thể yên tâm hơn `https=http + SSL/TLS`

![Thông báo của trình duyệt khi mở một địa chỉ HTTP](./image-17.png)

```
Lợi ích của chứng chỉ SSL/TLS
    - Xác thực server, client
    - Đảm bảo tính toàn vẹn của dữ liệu
    - Mã hóa dữ liệu đảm bảo tính bí mật
    - Nén dữ liệu
```
### TLS Handshake

```
CLIENT                                SERVER
____________________________________________________
ClientHello ---------------------->

              <------------------- ServerHello
              <------------------- Certificate
              <------------------- ServerKeyExchange
              <------------------- ServerHelloDone

ClientKeyExchange ---------------->
ChangeCipherSpec ----------------->
Finished ------------------------->

              <------------------- ChangeCipherSpec
              <------------------- Finished
```

- `TLS Handshake` diễn ra khi truy cập  HTTPS mới, mở kết nối đến **server**, tạo connect sau khi hết session reuse.

ví dụ `https://httpbin.org`, Browser sẽ không gửi dữ liệu ngay mà phải **Handshake** trước.

#### CLIENT HELLO
- Browser gửi :
    - TLS Version hỗ trợ
    - Cipher Suites hỗ trợ
    - Random Value
    - Domain muốn truy cập (SNI)
    - ALPN để thương lượng giao thức tầng ứng dụng như HTTP/2 hoặc HTTP/1.1

Ví dụ:
```
TLS 1.2

Cipher Suites:
ECDHE-RSA-AES128-GCM-SHA256
ECDHE-RSA-AES256-GCM-SHA384
...

SNI:
httpbin.org

ALPN:
h2
http/1.1
```
&rarr; Ở bước này Client chưa tạo session key hoàn chỉnh mà chỉ mới gửi các khả năng liên kết cho Server

#### SERVER HELLO
- Server phản hồi
    - Chọn TLS Version
    - Chọn cipher suites
    - Gửi **Certificate** ( SSL Cert)

Ví dụ
```
Protocol:
TLS 1.2

Cipher Suite:
ECDHE-RSA-AES128-GCM-SHA256
```

- Cipher Suite trên có thể hiểu như sau
```
ECDHE -> Cơ chế trao đổi khóa

RSA -> Dùng để xác thực Server

AES128 -> Dùng để mã hóa dữ liệu

SHA256 -> Được sử dụng trong các bước dẫn xuất khóa và kiểm tra toàn vẹn
```

Sau bước này, client và server đã thống nhất được bộ thuật toán mật mã sẽ sử dụng.
#### Certificate Verification
- Browser kiểm tra:
    - Certificate có hợp lệ không
    - Có bị self-signed không
    - CÓ đúng domain không
    - Chain có đầy đủ không

Nếu fail -> thì sẽ hiện lỗi `ERR_SSL_PROTOCOL_ERROR` , `NET::ERR_CERT_AUTHORITY_INVALID`

```
Subject:
CN=httpbin.org

Issuer:
Amazon RSA 2048 M01
```
- Client sau đó thực hiện quá trình Certificate Verification
- Quá trình này xử lí nội bộ của client, không phải TLS packet riêng.
- Client thường check :
```
Certificate còn hạn không?
Certificate có được CA( Certificate Authority) hợp lệ không?
Chuỗi certificate có dẫn đến một Root CA uy tín không?
Chữ ký có hợp lệ không
```
Nếu tất cả đều thỏa mãn , Client o có thể tin rằng public key trong certificate thực sự thuộc về server mà nó đang kết nối
#### ServerHelloDone
- Sau khi gửi hết thông tin thì server sẽ gửi : `ServerHelloDone`

&rarr; Message này thông báo rằng phần gửi dữ liệu handshake ban đầu từ phía server đã hoàn tất.

#### ClientKeyExchange
- Client tạo một cặp khóa tạm thời
- Client gửi public key A cho server thông qua message `ClientKeyExchange`
- Khiến cho kẻ xâm nhập không dễ dàng lấy được khóa bí mật

- Hai phía thực hiện phép tính độc lập nhưng thu được cùng bộ khóa
- Các session key này sau đó được sử dụng để mã hóa traffic của phiên TLS

#### ChangeCipherSpec từ Client
- Đây là tín hiệu chuyển từ trạng thái handshake chưa mã hóa hoàn toàn sang sử dụng bộ khóa đã tạo. `"Từ sau thời điểm này, tôi sẽ sử dụng các khóa và thuật toán vừa thương lượng."`

#### Finished từ Client

- Nó không chỉ mang nghĩa "tôi đã hoàn thành".

- Client tạo dữ liệu kiểm tra dựa trên toàn bộ handshake trước đó.

Đơn giản hóa:
```
Hash(
    ClientHello
    ServerHello
    Certificate
    ServerKeyExchange
    ClientKeyExchange
    ...
)
```

- Sau đó kết hợp với khóa bí mật để tạo `verify_data`

- Server kiểm tra giá trị này.

- Nếu attacker đã thay đổi bất kỳ message handshake nào trước đó, kết quả kiểm tra sẽ không khớp.

#### ChangeCipherSpec từ Server
- Server cũng gửi `ChangeCipherSpec` để thông báo rằng từ thời điểm này nó sự dụng session key đã tạo để bảo vệ dữ liệu gửi về client
#### Finished từ Server
- Server gửi message `Finished` của cả hai phía đều hợp lệ thì TLS Handshake được xem là hoàn tất thành công

## 5) SMB
- SMB là viết tắt của `Server Message Block`, giao thức truyền thông mạng cơ bản làm nền cho việc **chia sẽ tệp, truy cập máy in, và các chức năng chia sẻ tài liệu khác trên mạng**
### Cơ chế xác thực trong SMB

![Sơ đồ gửi yêu cầu và nhận phản hồi giữa máy khách và máy chủ](./image-18.png)

> Bước 1 — Client kết nối tới SMB Server
- Client kết nối với Server bằng `TCP port 445`

Ví dụ
 ```
- Client: 192.168.1.10
- Server: 192.168.1.20

Thực hiện : 192.168.1.10 ----> 192.168.1.20:445

Sau đó 3way-handshake

Client gửi SYN cho Server
Server gửi ACK/SYN cho Client
Client gửi ACK cho Server
```

> Bước 2 — SMB Negotiate

- Client gửi `SMB Negotiate Request` để Server chọn một phiên bản SMB dùng chung, rồi Server sẽ trả về `SMB Negotiate Response`
```
Client                            Server

SMB Negotiate Request
------------------------------->

        SMB Negotiate Response
        "Dùng SMB 3.1.1"
<-------------------------------
```

> Bước 3 — SMB Session Setup bắt đầu

- Client gửi `SMB Session Setup Request`
```
Client                         Server

Session Setup
"Tôi muốn đăng nhập"
------------------------------>
```
- Trong Session Setup window dùng cơ chế `Kerberos` hoặc `NTLM` (NT LAN Manager)

> Bước 4 : Xác thực thành công → tạo SMB Session

- Khi xác thực thành công server tạo `SMB Session` tức là 1 phiên đăng nhập

> Bước 5 : Client mới truy cập Share và đọc/ghi file

- Client bây giờ muốn truy cập vào `\\FILE-SERVER\TaiLieu` chỉ cần gửi `Tree Connect Request`
```
Client                              Server

Tree Connect:
\\FILE-SERVER\TaiLieu
------------------------------->  | Server |
```
- Tiếp theo Server sẽ hỏi `Authentication` để kiểm tra lại **bạn là ai**
- Sau đó hỏi `Authorization` để kiểm tra các quyền
```
Tree Connect
   ↓
\\SERVER\Share
   ↓
Share Permission
   ├── Read
   ├── Change
   └── Full Control
   ↓
NTFS Permission
   ├── Full Control
   ├── Modify
   ├── Read & Execute
   ├── List Folder Contents
   ├── Read
   ├── Write
   └── Special Permissions
   ↓
Quyền thực tế
```
