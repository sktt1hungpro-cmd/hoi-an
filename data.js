/* ============================================================
   CHUYẾN THỬ HỘI AN: tối thứ 6 25/12/2026 và thứ 7 26/12/2026, về nhà trước 16h.
   Tọa độ: [vĩ độ, kinh độ].
   conf: 'g' = có tên trên OpenStreetMap · 'y' = gần đúng
   kind: 'must' điểm chính · 'opt' tùy chọn · 'base' gửi xe, ăn · 'sleep' điểm CUỐI mỗi buổi (chỗ lấy xe)
   anh: ảnh dùng cho chỗ gửi xe, lấy xe của buổi đó
   xe: 1 = đi xe máy tới đây (còn lại là đi bộ) · gq: tên để Google Maps tìm đúng quán
   ============================================================ */
window.TRIP = {
  ma: 'hoian', ten: 'Hội An', que: 'nhà',
  title: 'Hội An cuối tuần', version: '0.3 (bản thử)',
  hero: 'chuacau2',
  firstDate: '2026-12-25', coDinh: 1,      // ngày đã chốt, app không hỏi nữa
  lead: 0, tail: 0,
  xe: 1, nguoi: 1, phong: '',
  leaveText: '',
  dateNote: 'Chuyến này gồm một buổi tối và một ngày hôm sau.',
  trendDate: '23/12/2026',
  speedKmh: 4,                             // trong phố cổ là đi bộ
  speedXe: 30, tuNha: 30,                  // từ nhà tới bãi gửi xe: 30 phút
  offRouteM: 400, arriveM: 40, leaveM: 200,
  thoiTiet: [15.88, 108.33],
  days: [
    { id: 'd1', wd: 'Thứ 6', name: 'Tối thứ 6', title: 'Phố cổ lên đèn', anh: 'chodem', start: '18:00', arriveBy: '21:30', sleep: 'bãi xe',
      evening: 'Lấy xe về nhà nghỉ. Đường ướt, chạy chậm.',
      planB: 'Mưa to thì bỏ Cầu An Hội và thuyền. Chụp cổng chùa Bà Mụ, rồi vào thẳng chợ đêm: đứng dưới mái các sạp đèn lồng vẫn chụp đẹp. Có dông thì trú trong quán, đừng chạy xe máy.',
      latestLeave: { stop: 've1', at: '21:30', soon: 'Nhớ ra lấy xe trước 21h30 kẻo bãi đóng cửa.', text: 'Đã 21h30. Ra lấy xe ngay kẻo bãi đóng cửa.' },
      stops: [
        { id: 'xe1', kind: 'base', xe: 1, short: 'Bãi gửi xe', name: 'Gửi xe ở 685 Hai Bà Trưng', ll: [15.87860, 108.32667], conf: 'y', stay: 5, why: 'Xe máy không vào được phố cổ từ 15h tới 21h, nên gửi ở đây rồi đi bộ.', spot: 'Bãi xe máy số 685 Hai Bà Trưng, ngay sát phố cổ.', tip: 'Hỏi mấy giờ bãi đóng cửa. Hết chỗ thì qua số 1 Lê Lợi, cách 3 phút đi bộ.' },
        { id: 'bamu', kind: 'must', short: 'Chùa Bà Mụ', name: 'Cổng chùa Bà Mụ', ll: [15.8780, 108.3270], conf: 'g', stay: 20, why: 'Cổng chùa cổ rọi đèn vàng, soi bóng xuống hồ sen. Vào cửa tự do.', spot: 'Đứng ở mép hồ, quay mặt về cổng. Hạ máy thấp sát mặt nước để lấy trọn bóng.', tip: 'Lối vào là con đường nhỏ cạnh số 675 Hai Bà Trưng.', warn: 'Mép hồ trơn khi trời mưa.', chuyen: "Ngôi chùa phía sau đã mất từ lâu, nay chỉ còn lại chiếc cổng này.", quay: ["Đặt tripod sát mép hồ, hạ thấp nhất có thể.", "Lấy ống góc rộng, để cổng và bóng nước bằng nhau.", "Bấm hẹn giờ, đi vào đứng giữa, quay lưng lại máy."] },
        { id: 'chuacau', kind: 'must', short: 'Chùa Cầu', name: 'Chùa Cầu buổi tối', ll: [15.8772, 108.3260], conf: 'g', stay: 20, why: 'Biểu tượng của Hội An, có trên tờ 20 nghìn đồng.', spot: 'Đứng ở cây cầu nhỏ phía sông, nhìn vào Chùa Cầu để lấy cả mặt nước.', tip: 'Tối rất đông. Chụp nhanh một tấm, sáng mai quay lại lúc vắng.', chuyen: "Người Nhật buôn bán ở đây dựng cầu này từ khoảng thế kỷ 17. Hai đầu cầu có tượng khỉ và tượng chó.", quay: ["Đặt tripod sát lan can cầu nhỏ, đừng chắn lối đi.", "Quay chậm 1 phút để dòng người đi qua, bạn đứng yên.", "Về nhà tua nhanh: người trôi đi, còn bạn đứng lại."] },
        { id: 'anhoi', kind: 'must', short: 'Cầu An Hội', name: 'Cầu An Hội, sông Hoài', ll: [15.8765, 108.3265], conf: 'g', stay: 25, why: 'Hai bờ sông Hoài đầy đèn lồng và thuyền.', spot: 'Qua cầu, đứng bên đường Nguyễn Phúc Chu nhìn ngược về phố cổ.', tip: 'Trời mưa, mặt đường ướt soi bóng đèn: để máy sát đất mà quay.', chuyen: "Tên cũ của Hội An trên bản đồ phương Tây là Faifo. Thuyền buôn các nước từng đậu kín khúc sông này.", quay: ["Dựng tripod ở bờ Nguyễn Phúc Chu, xa mép nước.", "Đứng trước máy hai bước, để đèn hai bờ mờ phía sau.", "Quay chậm người lại nhìn vào máy."] },
        { id: 'chodem', kind: 'must', short: 'Chợ đêm', name: 'Ăn tối, chợ đêm đèn lồng', ll: [15.8758, 108.3259], conf: 'g', stay: 75, why: 'Các sạp treo kín đèn lồng, chỗ được chụp nhiều nhất buổi tối.', spot: 'Các sạp đèn lồng nằm dọc đường Nguyễn Hoàng.', tip: 'Ăn vặt ngay trong chợ. Muốn ngồi trong nhà thì qua Morning Glory Signature, 41 Nguyễn Phúc Chu.', warn: 'Xin phép chủ sạp trước khi chụp. Có sạp thu tiền, hỏi giá trước.', chuyen: "Đèn lồng Hội An có khung tre và gập lại được, nên dễ mang về.", quay: ["Xin phép chủ sạp rồi mới dựng tripod gọn vào một bên.", "Đứng sát giàn đèn, để đèn lấp kín khung hình.", "Với tay chạm một chiếc đèn, mắt nhìn theo tay."] },
        { id: 'thuyen', kind: 'opt', short: 'Thuyền hoa đăng', name: 'Đi thuyền thả hoa đăng', ll: [15.8763, 108.3272], conf: 'y', stay: 30, why: 'Ngồi thuyền khoảng 20 phút trên sông Hoài. Đi một mình có thể phải trả giá cả thuyền, hỏi trước.', spot: 'Bến thuyền dọc đường Bạch Đằng, gần cầu An Hội.', tip: 'Hỏi rõ giá, số phút và số đèn trước khi lên.', warn: 'Mưa to hoặc có dông thì đừng đi.', edge: 1, chuyen: "Thả đèn hoa đăng là để gửi theo một điều ước.", quay: ["Không dùng tripod trên thuyền. Cầm tay hoặc kẹp vào mạn.", "Quay gần bàn tay thả đèn xuống nước.", "Ngẩng máy lên từ từ để thấy cả sông đèn."] },
        { id: 've1', kind: 'sleep', short: 'Lấy xe', name: 'Lấy xe về nhà', ll: [15.87860, 108.32667], conf: 'y', stay: 0, why: 'Đi bộ về chỗ gửi xe, rồi chạy về nhà khoảng 30 phút.', spot: 'Bãi xe số 685 Hai Bà Trưng.' }
      ] },
    { id: 'd2', wd: 'Thứ 7', name: 'Thứ 7', title: 'Phố cổ buổi sáng', anh: 'hem', start: '07:00', arriveBy: '15:00', sleep: 'bãi xe',
      evening: 'Lấy xe về nhà. Nhớ chấm điểm app để lần sau làm tốt hơn.',
      planB: 'Mưa to thì bỏ hẻm tường vàng và sân thượng Faifo. Còn lại đều có mái che: chợ, hội quán, bảo tàng, quán cà phê, lớp làm đèn lồng.',
      latestLeave: { stop: 've2', at: '15:00', soon: 'Nhớ rời Hội An trước 15h để về nhà trước 16h.', text: 'Đã 15h. Ra lấy xe về luôn để kịp 16h.' },
      stops: [
        { id: 'xe2', kind: 'base', xe: 1, short: 'Bãi gửi xe', name: 'Gửi xe chỗ hôm qua', ll: [15.87860, 108.32667], conf: 'y', stay: 5, why: 'Vẫn là bãi 685 Hai Bà Trưng.', spot: 'Bãi xe máy số 685 Hai Bà Trưng.', tip: 'Bãi chưa mở thì qua số 8 Hoàng Diệu.' },
        { id: 'chuacau2', kind: 'must', short: 'Chùa Cầu sớm', name: 'Chùa Cầu lúc vắng', ll: [15.8772, 108.3260], conf: 'g', stay: 20, why: 'Trước 8h còn vắng khách, chụp được trọn cây cầu.', spot: 'Đứng trên cây cầu nhỏ phía sông, nhìn thẳng vào Chùa Cầu. Tường vàng nằm bên trái ảnh.', tip: 'Trời mưa càng đẹp: tường đỏ, tường vàng đậm màu hơn. Nhớ lau ống kính.', chuyen: "Hình Chùa Cầu có trên tờ 20 nghìn đồng. Lấy một tờ ra so thử.", quay: ["Đặt tripod giữa cầu nhỏ, chỉnh thật ngang.", "Cầm ô đi từ mép phải vào giữa khung hình.", "Dừng lại, quay đầu nhìn cầu ba giây."] },
        { id: 'hem', kind: 'must', short: 'Hẻm tường vàng', name: 'Phố và hẻm tường vàng', ll: [15.8767, 108.3300], conf: 'y', stay: 25, why: 'Tường vàng cũ, sáng sớm ít người qua lại.', spot: 'Bắt đầu ở góc Hoàng Văn Thụ và Nguyễn Thái Học. Tìm các hẻm nhỏ nối Nguyễn Thái Học với Trần Phú.', tip: 'Mặc đồ trắng, đỏ hoặc xanh lá sẽ nổi trên tường vàng.', warn: 'Hẻm có nhà dân, nói khẽ và đừng chắn cửa.', chuyen: "Nhiều nhà trong phố cổ quét vôi vàng. Mưa xuống tường càng đậm màu.", quay: ["Đặt tripod sâu trong hẻm, ngang ngực.", "Đi từ đầu hẻm về phía máy, tay chạm nhẹ lên tường.", "Quay chậm gấp đôi để bước chân mềm hơn."] },
        { id: 'ansang', kind: 'base', short: 'Chợ Hội An', name: 'Ăn sáng ở chợ Hội An', ll: [15.8768, 108.3313], conf: 'g', stay: 35, why: 'Khu ăn uống trong chợ có mái che, mở từ sáng sớm.', spot: 'Trong nhà lồng chợ. Hỏi quán cao lầu Bà Bé, một tô khoảng 35 nghìn đồng.', tip: 'Thích bánh mì thì ghé Bánh mì Phượng, 2B Phan Châu Trinh.', chuyen: "Người ta kể sợi cao lầu ngon phải làm bằng nước giếng cổ Bá Lễ.", quay: ["Dựng điện thoại vào ly nước, quay ngang tô cao lầu.", "Quay lúc trộn, lúc gắp sợi lên.", "Quay một đoạn ngắn cảnh chợ có tiếng rao."] },
        { id: 'phuckien', kind: 'must', short: 'Hội quán Phúc Kiến', name: 'Hội quán Phúc Kiến', ll: [15.8781, 108.3310], conf: 'g', stay: 30, why: 'Hội quán lớn và đẹp nhất phố cổ, có những vòng nhang treo trên trần.', spot: 'Số 46 Trần Phú. Đứng giữa sân trong, nhìn vào cổng ba mái.', tip: 'Cần vé tham quan phố cổ, khoảng 80 nghìn đồng cho khách Việt. Giữ vé để vào thêm chỗ khác.', warn: 'Đây là nơi thờ cúng: mặc kín, nói khẽ.', chuyen: "Nơi đây thờ bà Thiên Hậu, người che chở dân đi biển.", quay: ["Hỏi trước xem có được dùng tripod không.", "Chỉ quay ngoài sân, không quay người đang khấn.", "Đi chậm qua cổng, máy đặt yên một chỗ."] },
        { id: 'baotang', kind: 'must', short: 'Bảo tàng Réhahn', name: 'Bảo tàng ảnh Réhahn', ll: [15.8772, 108.3342], conf: 'g', stay: 40, gq: 'Precious Heritage Art Gallery Museum, 26 Phan Bội Châu, Hội An', why: 'Ảnh chân dung và trang phục 54 dân tộc. Miễn phí, trong nhà, mở 8h tới 20h.', spot: 'Số 26 Phan Bội Châu, cuối phố cổ phía đông.', tip: 'Chỗ trú mưa tốt. Xem cách ông đặt ánh sáng để về chụp chân dung.', chuyen: "Tác giả là một người Pháp sống ở Hội An, đi gặp và chụp các dân tộc khắp Việt Nam.", quay: ["Cất tripod, hỏi quy định chụp ảnh ở cửa.", "Tắt đèn flash.", "Đứng nhìn một bức chân dung, tự chụp từ phía sau vai."] },
        { id: 'cafe', kind: 'must', short: 'Moments', name: 'Quán Moments', ll: [15.8780, 108.3286], conf: 'y', stay: 35, gq: 'Moments Hoi An, 47 Lê Lợi, Hội An', why: 'Góc tường vàng có bảng chữ "From Hoi An with love" đang được chụp nhiều.', spot: 'Số 47 Lê Lợi. Đứng sát bảng chữ, để lọt giàn hoa giấy vào khung.', tip: 'Gọi nước rồi chụp. Đồ uống khoảng 70 đến 85 nghìn đồng.', chuyen: "Đi một mình thì gửi về nhà một tấm: From Hoi An with love.", quay: ["Đặt điện thoại lên bàn đối diện, tựa vào ly nước.", "Ngồi dưới bảng chữ, nhìn ra đường.", "Chụp liên tục 10 tấm rồi chọn một."] },
        { id: 'trua', kind: 'base', short: 'Cơm gà Bà Buội', name: 'Ăn trưa cơm gà Bà Buội', ll: [15.87849, 108.33043], conf: 'g', stay: 50, gq: 'Cơm gà Bà Buội, 22 Phan Châu Trinh, Hội An', why: 'Quán cơm gà lâu năm. Tới trước 11h30 thì đỡ phải đợi.', spot: 'Số 22 Phan Châu Trinh. Mở khoảng 10h30, một đĩa khoảng 35 đến 45 nghìn đồng.', chuyen: "Cơm gà ở đây vàng ươm vì nấu bằng nước luộc gà." },
        { id: 'denlong', kind: 'must', short: 'Làm đèn lồng', name: 'Tự làm đèn lồng', ll: [15.87651, 108.32926], conf: 'g', stay: 75, gq: 'Hằng Dũng Lantern Making Class, 51 Nguyễn Thái Học, Hội An', why: 'Ngồi trong nhà, làm xong mang đèn về.', spot: 'Lớp Hằng Dũng, số 51 Nguyễn Thái Học. Mở từ 9h.', tip: 'Hỏi giá trước, thường từ 150 nghìn đồng một người. Quay từng bước rồi ghép thành video ngắn.', chuyen: "Chiếc đèn bạn tự làm hôm nay là món quà nhớ nhất chuyến này.", quay: ["Kẹp điện thoại lên cao, chúc máy xuống bàn tay.", "Quay tua nhanh cả buổi làm đèn.", "Kết bằng cảnh bạn nâng chiếc đèn lên ngang mặt."] },
        { id: 'faifo', kind: 'must', short: 'Faifo Coffee', name: 'Sân thượng Faifo Coffee', ll: [15.87723, 108.32813], conf: 'g', stay: 45, gq: 'Faifo Coffee, 130 Trần Phú, Hội An', why: 'Sân thượng nổi tiếng nhất để ngắm mái ngói phố cổ.', spot: 'Số 130 Trần Phú. Lên tầng ba, đứng sát lan can gỗ, lấy mái ngói làm nền.', tip: 'Nước khoảng 45 đến 85 nghìn đồng. Đông thì chờ lượt ở góc lan can.', warn: 'Mưa thì sân thượng trơn, nên bỏ qua.', edge: 1, chuyen: "Mái ngói âm dương lợp xen úp và ngửa, lâu năm rêu mọc xanh.", quay: ["Để tripod sát tường, xa lan can.", "Đứng quay lưng, nhìn ra mái ngói.", "Lia máy chậm từ mái ngói sang bạn."] },
        { id: 'mot', kind: 'opt', short: 'Nước Mót', name: 'Nước thảo mộc Mót', ll: [15.87716, 108.32729], conf: 'g', stay: 10, gq: 'Mót Hội An, 150 Trần Phú, Hội An', why: 'Ly nước có cánh sen, hay thấy trên TikTok. Mua mang đi.', spot: 'Số 150 Trần Phú, gần Chùa Cầu.' },
        { id: 'tanky', kind: 'opt', short: 'Nhà cổ Tấn Ký', name: 'Nhà cổ Tấn Ký', ll: [15.87646, 108.32783], conf: 'g', stay: 20, why: 'Nhà gỗ hơn 200 năm. Nên tới trước 11h30.', spot: 'Số 101 Nguyễn Thái Học.' },
        { id: 'quangtrieu', kind: 'opt', short: 'Hội quán Quảng Triệu', name: 'Hội quán Quảng Triệu', ll: [15.87732, 108.32656], conf: 'g', stay: 20, why: 'Sân có đèn lồng đỏ, nhiều người mặc áo dài tới chụp.', spot: 'Số 176 Trần Phú, ngay cạnh Chùa Cầu.' },
        { id: 've2', kind: 'sleep', short: 'Lấy xe', name: 'Lấy xe về nhà', ll: [15.87860, 108.32667], conf: 'y', stay: 0, why: 'Về tới nhà khoảng 30 phút, trước 16h.', spot: 'Bãi xe số 685 Hai Bà Trưng.' }
      ] }
  ],
  fuel: [],
  hospitals: [
    { name: 'Trung tâm Y tế khu vực Hội An', ll: [15.8805, 108.3326] },
    { name: 'Bệnh viện Pacific Hội An', ll: [15.8843, 108.3280] }
  ],
  stays: [],
  bookings: [
    { t: 'Đưa app ra màn hình chính', d: 'Mở link bằng Chrome hoặc Safari, chọn Thêm vào màn hình chính.' },
    { t: 'Đặt hai báo thức', d: 'Thứ 6 lúc 17h và thứ 7 lúc 6h. App này không tự reo được.' },
    { t: 'Nhắn lịch cho người nhà', d: 'Đi một mình thì nên có người biết bạn ở đâu và mấy giờ về.' }
  ],
  prep: [
    { g: 'Đồ mang theo', icon: 'bag', items: ['Tripod, kẹp điện thoại', 'Remote bấm chụp từ xa', 'Áo mưa bộ', 'Ô trong suốt, chụp ảnh rất đẹp', 'Giày dép không trơn', 'Túi chống nước cho điện thoại', 'Khăn lau ống kính', 'Tiền mặt', 'Giấy tờ xe, bằng lái'] },
    { g: 'Điện thoại', icon: 'phone', items: ['Sạc đầy, mang sạc dự phòng', 'Bật định vị', 'Dọn trống bộ nhớ để quay', 'Tải bản đồ Hội An trong Google Maps'] }
  ],
  docs: [
    { t: 'Tiền chuẩn bị', icon: 'bag', list: ['Gửi xe máy: 5 đến 10 nghìn đồng một lượt.', 'Vé tham quan phố cổ: khoảng 80 nghìn đồng cho khách Việt. Chỉ cần khi vào hội quán, nhà cổ.', 'Ăn sáng, ăn trưa: 35 đến 45 nghìn đồng một món.', 'Cà phê: 45 đến 85 nghìn đồng.', 'Thuyền hoa đăng: khoảng 150 nghìn đồng. Đi một mình có thể phải trả giá cả thuyền.', 'Làm đèn lồng: từ 150 nghìn đồng một người.', 'Giá tra trên mạng tháng 12/2026, nhớ hỏi lại.'] },
    { t: 'Giờ cấm xe máy trong phố cổ', icon: 'moto', list: ['Buổi sáng: 9h tới 11h.', 'Buổi chiều tối mùa đông: 15h tới 21h.', 'Các đường Trần Phú, Nguyễn Thái Học, Bạch Đằng và các hẻm bên trong.', 'Đường Hai Bà Trưng chỗ gửi xe không bị cấm.'] },
    { t: 'Đi chơi khi trời mưa', icon: 'alert', list: ['Có dông sét thì vào nhà, không đứng dưới cây hay bên sông.', 'Đường ngập thì dừng lại, đừng cố chạy qua.', 'Đi xe máy: mặc áo mưa bộ, không mặc áo mưa cánh dơi.', 'Mưa quá to lúc 17h thứ 6 thì hoãn tối đó, chỉ đi sáng thứ 7.'] }
  ],
  // nhạc: bài đầu tự soạn, có sẵn trong máy. Các bài sau phát từ kênh YouTube chính thức, cần mạng
  nhac: [
    { t: 'Đèn phố Hoài', d: 'Đàn tranh, sáo trúc. Nghe được khi mất mạng', f: 'nhac/hoi-an.mp3' },
    { t: 'Tình ca Hội An', d: 'Trần Quế Sơn, ca sĩ Tuyết Mai', y: '2NgQ5zXJtdA' },
    { t: 'Đêm hội phố Hoài', d: 'Phạm Thùy Dung', y: '1NfAkdGZZUA' },
    { t: 'Hà Giang ơi, sao mà yêu thế?', d: 'Quách Beem', y: 'NQcgMaOigrk' }
  ],
  chamDiem: ['Bản đồ có chỉ đúng chỗ không?', 'Đèn có tự sáng khi bạn tới nơi không?', 'Ảnh mẫu có giúp bạn chụp được không?', 'Giờ giấc trong lịch có hợp lý không?', 'Bạn có muốn dùng app kiểu này đi Quảng Trị không?']
};
