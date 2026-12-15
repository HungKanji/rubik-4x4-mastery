// Toàn bộ giáo trình 6 Chương Rubik 4x4 từ Chưa Biết Gì -> Cơ Bản (Giấu Cạnh/Lấy Rác) -> Parity -> Nâng Cao (Yau 3-2-3)
window.CURRICULUM = [
  {
    chapterId: 'ch1',
    chapterTitle: 'Chương 1: Nhập Môn & Ký Hiệu 4x4',
    lessons: [
      {
        id: '1_1_colors',
        title: '1.1 Hệ màu tâm chuẩn (BOY) & Mẹo soi viên góc',
        tag: 'Nhập môn bắt buộc',
        extraType: 'color_net',
        yaw: -0.60, pitch: 0.45,
        hold: '4x4 <b>không có tâm cố định</b>. Luôn đặt <b>Trắng ở Đáy (D)</b>, <b>Vàng ở Đỉnh (U)</b> → Mặt Trước là <b>Đỏ (F)</b> thì bên Phải là <b>Xanh lá (R)</b>, Sau là <b>Cam (B)</b>, Trái là <b>Xanh dương (L)</b>.',
        colorFn: (pos) => {
          // Tô sáng 3 tâm Đỏ - Lá - Trắng và đúng 1 viên góc Đỏ-Lá-Trắng (1.5, -1.5, 1.5)
          const isCenter = pos.filter(v => Math.abs(v) === 1.5).length === 1;
          if (isCenter) return 'real';
          if (pos[0] === 1.5 && pos[1] === -1.5 && pos[2] === 1.5) return 'real';
          return 'gray';
        },
        groups: [
          { label: 'Xoay xem viên góc mẫu (Đỏ - Xanh lá - Trắng)', moves: ['y', "y'"] }
        ],
        startNote: '💡 <b>Mẹo không bao giờ xếp sai tâm:</b> Hãy nhìn viên góc ở Trước-Phải-Đáy (<b>Đỏ - Xanh lá - Trắng</b>): 3 mặt màu của viên góc chỉ thẳng về 3 màu tâm phải xếp quanh nó!',
        endNote: '✅ Khi bạn xếp 6 tâm khớp với bất kỳ 1 viên góc nào, hệ màu 100% đúng chuẩn quốc tế!'
      },
      {
        id: '1_2_sandbox',
        title: '1.2 Phòng tập bấm thử mọi ký hiệu xoay 4x4',
        tag: '3D Sandbox tự do',
        extraType: 'sandbox_pad',
        yaw: -0.56, pitch: 0.48,
        hold: 'Bấm trực tiếp các nút bên dưới mô hình để phân biệt: <b>1 lớp ngoài (R, U)</b>, <b>2 lớp Wide (Rw, Uw)</b>, <b>1 lớp kẹp trong (2R2)</b> và <b>2 lớp giữa (M2)</b>.',
        colorFn: () => 'real',
        setupMoves: [],
        groups: [
          { label: 'Chuỗi mẫu 4 kiểu xoay đặc trưng', moves: ['R', 'Rw', 'Uw', '2R2', 'M2'] }
        ],
        startNote: 'Bấm <b>▶ Tự chạy</b> hoặc dùng bảng nút tự do bên dưới để xoay thử từng lớp trên khối 4x4 3D.',
        endNote: '✅ Bạn đã nắm rõ sự khác biệt giữa lớp ngoài, Wide move (có chữ w) và lớp kẹp bên trong!'
      }
    ]
  },
  {
    chapterId: 'ch2',
    chapterTitle: 'Chương 2: Giải 6 Tâm Từ Con Số 0',
    lessons: [
      {
        id: '2_1_opp_center',
        title: '2.1 Giải Tâm thứ 2 (Vàng) mà không phá Tâm 1 (Trắng)',
        tag: 'Giải tâm cơ bản',
        yaw: -0.52, pitch: 0.46,
        hold: 'Giữ <b>Tâm Trắng đã xong ở dưới Đáy (D)</b>. Ghép 1 thanh Vàng <code>1x2</code> ở mặt Trước (cột phải) và đặt thanh Vàng <code>1x2</code> đã có trên mặt Đỉnh (U) nằm cùng ở <b>cột bên Phải</b> → Đẩy <code>Rw</code> lên, xoay <code>U2</code> khóa lại rồi trả <code>Rw\'</code> ngay!',
        colorFn: (pos) => {
          const isCenter = pos.filter(v => Math.abs(v) === 1.5).length === 1;
          if (!isCenter) return 'gray';
          if (Math.abs(pos[1]) === 1.5) return 'real'; // Chỉ tô màu Tâm Vàng & Tâm Trắng
          return 'gray';
        },
        groups: [
          { label: 'Đẩy thanh Vàng lên → U2 khóa lại → Trả Tâm Trắng về đáy', moves: ['Rw', 'U2', "Rw'"] }
        ],
        startNote: 'Tâm Trắng đang an toàn dưới Đáy (kéo chuột ngửa lên để xem). Bước <code>Rw</code> sẽ tạm kéo 1 nửa Trắng lên mặt Trước, nên ta xoay <code>U2</code> tráo thanh Vàng rồi <b>trả <code>Rw\'</code> về ngay</b>!',
        endNote: '✅ Đã hoàn thành cả Tâm Vàng (trên) lẫn Tâm Trắng (dưới) đối diện nhau!'
      },
      {
        id: '2_2_l2c_bars',
        title: '2.2 Chốt 2 Tâm cuối — Trường hợp còn 2 thanh 1x2',
        tag: 'Giải tâm cơ bản',
        yaw: -0.50, pitch: 0.48,
        hold: 'Để 2 tâm cuối ở mặt <b>Trên (U)</b> và mặt <b>Trước (F)</b>. Đặt <b>2 thanh bị lạc màu</b> nằm <b>cùng ở cột bên Phải</b> (hoặc nếu đang so le như hình thì bấm chạy <code>Rw U2 Rw\'</code> luôn!).',
        colorFn: (pos) => pos.filter(v => Math.abs(v) === 1.5).length === 1 ? 'real' : 'gray',
        groups: [
          { label: 'Đưa cùng về cột Phải rồi tráo U2', moves: ['U2', 'Rw', 'U2', "Rw'"] }
        ],
        startNote: '4 tâm (Trắng, Cam, Lá, Dương) đã xong. Mặt Trên và Mặt Trước mỗi bên đang bị lẫn 1 thanh dọc <code>1x2</code> ở cột bên Phải.',
        endNote: '✅ Cả 6 tâm hoàn thành 100% chỉ với 4 bước xoay!'
      },
      {
        id: '2_3_l2c_31',
        title: '2.3 Chốt 2 Tâm cuối — Trường hợp lẻ 1 viên (3-1 Tâm)',
        tag: 'Đặc biệt ở Tâm',
        yaw: -0.52, pitch: 0.48,
        hold: 'Để 2 tâm cuối ở <b>Trên (U)</b> và <b>Trước (F)</b>. Xoay mặt U và F sao cho cả 2 viên tâm bị lạc đều nằm ở <b>cột bên Phải</b> (Trên: góc dưới-phải; Trước: góc trên-phải).',
        colorFn: (pos) => pos.filter(v => Math.abs(v) === 1.5).length === 1 ? 'real' : 'gray',
        groups: [
          { label: 'Công thức Sune 2 lớp (bảo toàn 4 tâm kia)', moves: ['Rw', 'U', "Rw'", 'U', 'Rw', 'U2', "Rw'"] }
        ],
        startNote: 'Mặt Trên có 3 Vàng + 1 Đỏ (dưới-phải); Mặt Trước có 3 Đỏ + 1 Vàng (trên-phải).',
        endNote: '✅ Đã thu phục viên tâm lẻ cuối cùng — hoàn tất toàn bộ 6 tâm!'
      }
    ]
  },
  {
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Ghép Cạnh & Bí Kíp Giấu Rác Không Mất Cạnh',
    lessons: [
      {
        id: '3_1_warehouses',
        title: '3.1 Bản đồ sống còn: "Bàn Thớt" vs "2 Nhà Kho U & D"',
        tag: 'Nguyên lý chống mất cạnh',
        yaw: -0.56, pitch: 0.42,
        hold: 'Màu <b style="color:#ef4444">ĐỎ = 4 khe đứng Tầng Giữa (Bàn thớt nguy hiểm)</b>. Màu <b style="color:#10b981">XANH NGỌC = 4 khe Tầng Trên (U) & 4 khe Tầng Đáy (D) (2 Nhà kho an toàn)</b>.',
        colorFn: (pos) => {
          const ext = pos.filter(v => Math.abs(v) === 1.5).length;
          if (ext === 1) return 'gray'; // Tâm
          if (ext === 3) return 'gray'; // Góc
          // Cạnh tầng U hoặc tầng D -> Nhà kho SAFE
          if (Math.abs(pos[1]) === 1.5) return 'SAFE';
          // Cạnh tầng giữa E -> Bàn thớt DANGER
          return 'DANGER';
        },
        setupMoves: [],
        groups: [
          { label: 'Bấm xem thử khi trượt tâm Uw\' rồi trả Uw', moves: ["Uw'", 'Uw'] }
        ],
        startNote: 'Bấm <b>Bước tiếp ⏭</b> để thấy: Khi bạn xoay <code>Uw\'</code> để ghép cạnh, <b>cả 4 khe màu Đỏ ở tầng giữa đều bị cắt làm đôi</b>, trong khi <b>8 khe màu Xanh Ngọc ở Đỉnh U và Đáy D vẫn nguyên vẹn 100%!</b>',
        endNote: '✅ Ghi nhớ: Ghép xong cạnh nào ở tầng giữa là phải <b>giấu ngay lên Kho Đỉnh (U) hoặc Kho Đáy (D)</b>!'
      },
      {
        id: '3_2_trash_swap',
        title: '3.2 Cặp 1→4: Cách "Lấy Cạnh Rác Thế Mạng" (Đúng vs Sai)',
        tag: 'Quan trọng nhất cơ bản',
        yaw: -0.58, pitch: 0.50,
        hold: 'Sau khi <code>Uw\'</code> ghép xong cặp mới ở <b>Trước-Phải (FR)</b> và đẩy <code>R</code> cất lên nóc, <b>bắt buộc phải nhìn mặt U xoay CẠNH RÁC (chưa ghép - màu xám)</b> về bên Phải rồi mới hạ <code>R\'</code> và trả <code>Uw</code>!',
        variants: [
          {
            label: '✅ Cách ĐÚNG (Xoay U\' lấy Rác thế mạng)',
            danger: false,
            setupMoves: ["Uw'", 'R', 'U', "R'", 'Uw'],
            colorFn: (pos, orig) => {
              if (orig.filter(v => Math.abs(v) === 1.5).length === 1) return 'real';
              const isUR = orig[0] === 1.5 && orig[1] === 1.5 && Math.abs(orig[2]) === 0.5;
              const isUB = Math.abs(orig[0]) === 0.5 && orig[1] === 1.5 && orig[2] === -1.5;
              const isUL = orig[0] === -1.5 && orig[1] === 1.5 && Math.abs(orig[2]) === 0.5;
              return (isUR || isUB || isUL) ? 'real' : 'gray';
            },
            groups: [
              { label: 'Ghép cặp mới', moves: ["Uw'"] },
              { label: 'Đẩy lên kho U → Đưa RÁC (xám) vào (U\') → Hạ rác xuống', moves: ['R', "U'", "R'"] },
              { label: 'Trả tâm an toàn', moves: ['Uw'] }
            ],
            stepNotes: [
              'Trên Kho Đỉnh <b>U</b> đã giấu sẵn 2 cặp ghép xong (<b>Vàng-Cam</b> & <b>Vàng-Dương</b>), còn khe Trước-Trên (UF) là <b>Cạnh Rác màu xám</b>.',
              "<b>Uw'</b>: Trượt ghép cặp mới <b>Vàng-Lá</b> tại khe FR. Cặp Vàng-Cam trên đỉnh trôi ra sau (UB).",
              '<b>R</b>: Đẩy cặp <b>Vàng-Lá</b> vừa ghép lên nóc (UR).',
              "<b>U' (CHÌA KHÓA!)</b>: Xoay <b>Cạnh Rác màu xám</b> từ phía trước sang bên phải (UR) để thế mạng!",
              "<b>R'</b>: Kéo Cạnh Rác màu xám xuống khe bàn thớt FR chịu đòn thay.",
              '✅ <b>Uw</b>: Trả tâm về → <b>Cả 3 cặp (Vàng-Cam, Vàng-Dương, Vàng-Lá) đều còn nguyên vẹn trên Kho Đỉnh U!</b>'
            ]
          },
          {
            label: '❌ Lỗi làm MẤT CẠNH CŨ (Xoay nhầm U kéo cạnh cũ xuống)',
            danger: true,
            setupMoves: ["Uw'", 'R', 'U', "R'", 'Uw'],
            colorFn: (pos, orig) => {
              if (orig.filter(v => Math.abs(v) === 1.5).length === 1) return 'real';
              const isUR = orig[0] === 1.5 && orig[1] === 1.5 && Math.abs(orig[2]) === 0.5;
              const isUB = Math.abs(orig[0]) === 0.5 && orig[1] === 1.5 && orig[2] === -1.5;
              const isUL = orig[0] === -1.5 && orig[1] === 1.5 && Math.abs(orig[2]) === 0.5;
              return (isUR || isUB || isUL) ? 'real' : 'gray';
            },
            groups: [
              { label: 'Ghép cặp mới', moves: ["Uw'"] },
              { label: 'Đẩy lên → XOAY NHẦM U (đưa Vàng-Cam vào!) → Kéo xuống', moves: ['R', 'U', "R'"] },
              { label: 'Trả tâm chặt đứt cạnh cũ!', moves: ['Uw'] }
            ],
            stepNotes: [
              'Xuất phát y hệt bên kia. Hãy bấm <b>Bước tiếp ⏭</b> xem tại sao xoay ẩu không nhìn rác lại làm mất cạnh cũ!',
              "<b>Uw'</b>: Ghép xong Vàng-Lá ở FR. Cặp <b>Vàng-Cam</b> trên kho trôi ra phía sau (UB).",
              '<b>R</b>: Đẩy Vàng-Lá lên nóc.',
              '<b>U (SAI LẦM!)</b>: Không nhìn mặt U, xoay <code>U</code> đưa đúng cặp <b>Vàng-Cam (đã ghép từ trước!)</b> vào khe phải!',
              "<b>R'</b>: Kéo tuột cặp <b>Vàng-Cam</b> từ trên kho xuống bàn thớt FR!",
              '❌ <b>Uw</b>: Trả tâm về → <b>XOẸT! Cặp Vàng-Cam bị chặt đứt làm đôi văng ra 2 bên!</b>'
            ]
          }
        ]
      },
      {
        id: '3_3_flip_then_pair',
        title: '3.3 Khi 2 mảnh cần ghép bị nằm CÙNG HÀNG NGANG (Lật cạnh)',
        tag: 'Ghép cạnh cơ bản',
        yaw: -0.54, pitch: 0.46,
        hold: 'Để ghép bằng <code>Uw\'</code>, 2 mảnh ở <b>FL</b> và <b>FR</b> phải nằm <b>khác tầng (chéo nhau)</b>. Nếu chúng đang nằm <b>cùng hàng ngang</b>, hãy làm công thức <b>Lật cạnh</b> bên phải trước rồi ghép và lấy rác thế chỗ!',
        colorFn: (pos, orig) => {
          if (orig.filter(v => Math.abs(v) === 1.5).length === 1) return 'real';
          const isUR = orig[0] === 1.5 && orig[1] === 1.5 && Math.abs(orig[2]) === 0.5;
          return isUR ? 'real' : 'gray';
        },
        groups: [
          { label: 'Bước 1: Lật cạnh phải (đưa từ cùng hàng về khác tầng)', moves: ['R', 'U', "R'", 'F', "R'", "F'", 'R'] },
          { label: 'Bước 2: Ghép & Lấy rác ở UF thế mạng như Bài 3.2', moves: ["Uw'", 'R', "U'", "R'", 'Uw'] }
        ],
        startNote: 'Nhìn 2 mảnh <b>Vàng-Xanh lá</b>: Cả hai đều đang nằm ở <b>nửa tầng trên</b> của FL và FR (nếu trượt <code>Uw\'</code> luôn sẽ trượt qua nhau không khớp!).',
        endNote: '✅ Lật cạnh đưa xuống tầng dưới rồi ghép + lấy rác thế mạng — cặp Vàng-Xanh lá đã nằm gọn trên kho U!'
      },
      {
        id: '3_4_flip_cube_d',
        title: '3.4 Cặp 5→8: Đầy Kho Trên U thì lật úp khối (x2) giấu xuống Đáy D',
        tag: 'Quản lý 2 nhà kho',
        yaw: -0.56, pitch: 0.48,
        hold: 'Khi cả <b>4 khe trên mặt U đều đã là cặp ghép xong</b> (hết sạch cạnh rác trên mặt U): Đừng ghép tiếp vội! Hãy <b>lật úp cả cục Rubik 180° (x2)</b>!',
        colorFn: (pos, orig) => {
          if (orig.filter(v => Math.abs(v) === 1.5).length === 1) return 'real';
          // Tô màu 4 cặp đã ghép trên đỉnh U
          if (orig[1] === 1.5 && (Math.abs(orig[0]) === 0.5 || Math.abs(orig[2]) === 0.5)) return 'real';
          return 'gray';
        },
        setupMoves: [],
        groups: [
          { label: 'Lật úp toàn bộ khối Rubik 180°', moves: ['x2'] }
        ],
        startNote: 'Nhìn mặt Trên (U): Cả 4 cặp cạnh (Vàng-Đỏ, Vàng-Lá, Vàng-Cam, Vàng-Dương) đều đã ghép kín chỗ — hết rác để thế mạng! Bấm <b>Bước tiếp ⏭</b> để lật khối.',
        endNote: '✅ 4 cặp đã ghép được giấu kín dưới <b>Kho Đáy (D)</b>! Mặt Trên (U) mới bây giờ có <b>4 cạnh rác màu xám mới tinh</b> để bạn ghép tiếp cặp 5, 6, 7, 8!'
      },
      {
        id: '3_5_last4_r2',
        title: '3.5 Cặp 9→12: Đầy cả 2 kho (8 cặp) → Chỉ dùng R2/L2 + L2E',
        tag: 'Chống mất cạnh cuối',
        yaw: -0.52, pitch: 0.42,
        hold: 'Khi Kho Đáy (4 cặp) và Kho Trên (4 cặp) đã đầy 8 cặp, 4 cặp chưa ghép nằm hết ở 4 khe tầng giữa. <b>Cấm xoay R hay L 90°!</b> Chỉ xoay <b>R2 hoặc L2 (180°)</b> để đưa cạnh từ mặt Sau ra mặt Trước!',
        colorFn: (pos, orig) => {
          const ext = orig.filter(v => Math.abs(v) === 1.5).length;
          if (ext < 3) return 'real'; // Tô màu tất cả tâm và 12 cạnh, chỉ xám 8 góc
          return 'gray';
        },
        groups: [
          { label: 'Đưa cạnh chưa ghép từ Sau-Phải (BR) ra Trước-Phải (FR) bằng R2', moves: ['R2'] },
          { label: 'Chốt 2 cạnh cuối cùng hàng ngang (không đụng tới kho U & D!)', moves: ["Uw'", 'R', 'U', "R'", 'F', "R'", "F'", 'R', 'Uw'] }
        ],
        startNote: '8 cặp ở Đỉnh U và Đáy D đã hoàn chỉnh. Cặp chưa ghép đang nằm ở FL (Trước-Trái) và BR (Sau-Phải). Nhìn cách <code>R2</code> đưa BR ra FR mà hai kho U & D vẫn an toàn!',
        endNote: '✅ Tất cả 12/12 cặp cạnh trên khối 4x4 đã được ghép hoàn chỉnh mà không vỡ một cặp nào!'
      },
      {
        id: '3_6_l2e_l3e',
        title: '3.6 Hai bẫy cạnh cuối: L2E Nằm Chéo & 3 Cạnh Cuối Vòng Tròn',
        tag: 'Đặc biệt ở Cạnh',
        yaw: -0.48, pitch: 0.40,
        hold: 'Chọn 1 trong 2 tình huống kết thúc cạnh cuối hay gặp nhất ở tab bên dưới:',
        variants: [
          {
            label: 'Bẫy 1: 2 Cạnh cuối nằm CHÉO NHAU',
            danger: false,
            colorFn: (pos, orig) => {
              if (orig.filter(v => Math.abs(v) === 1.5).length === 1) return 'real';
              return (Math.abs(orig[0]) === 1.5 && Math.abs(orig[1]) === 0.5 && orig[2] === 1.5) ? 'real' : 'gray';
            },
            groups: [
              { label: 'Lật cạnh phải để đưa về Cùng hàng ngang', moves: ['R', 'U', "R'", 'F', "R'", "F'", 'R'] },
              { label: 'Làm công thức L2E chuẩn', moves: ["Uw'", 'R', 'U', "R'", 'F', "R'", "F'", 'R', 'Uw'] }
            ],
            stepNotes: [
              '2 mảnh Đỏ-Lá và 2 mảnh Đỏ-Dương đang nằm <b>chéo nhau</b>. Vì không còn cạnh rác để thế mạng, ta phải lật cạnh phải trước!'
            ],
            endNote: '✅ Đã ghép xong 2 cặp cạnh cuối nằm chéo!'
          },
          {
            label: 'Mẹo 2: 3 Cặp cuối vòng tròn (L3E - 5 bước)',
            danger: false,
            colorFn: (pos, orig) => {
              if (orig.filter(v => Math.abs(v) === 1.5).length === 1) return 'real';
              const isUR = orig[0] === 1.5 && orig[1] === 1.5 && Math.abs(orig[2]) === 0.5;
              const isFL = orig[0] === -1.5 && Math.abs(orig[1]) === 0.5 && orig[2] === 1.5;
              const isFR = orig[0] === 1.5 && Math.abs(orig[1]) === 0.5 && orig[2] === 1.5;
              return (isUR || isFL || isFR) ? 'real' : 'gray';
            },
            groups: [
              { label: 'Ghép liền 3 cặp cuối trong 5 bước', moves: ["Uw'", 'R', "U'", "R'", 'Uw'] }
            ],
            stepNotes: [
              'Khi còn 3 cặp cuối: đặt 2 mảnh khác tầng ở FL & FR, mảnh cặp thứ 3 đặt trên UL sao cho khớp với FL dưới.'
            ],
            endNote: '✅ Xong gọn cả 3 cặp cạnh cuối cùng một lúc!'
          }
        ]
      }
    ]
  },
  {
    chapterId: 'ch4',
    chapterTitle: 'Chương 4: Tầng 4 & Mọi Trường Hợp Đặc Biệt (Parity)',
    lessons: [
      {
        id: '4_1_oll1',
        title: '4.1 OLL Parity: Lật 1 cặp cạnh (Lucas Parity + Thần chú 3 phút)',
        tag: 'OLL Parity',
        yaw: -0.52, pitch: 0.55,
        hold: 'Giữ mặt Vàng ở trên, đặt cặp cạnh bị lật ngược ở <b>Trước mặt (UF)</b>. Thần chú nhớ nhanh (giữa các nhịp luôn có <code>U2</code>): <b>Lên - Lật(x) - Lên - Lên - Xuống - Trái xuống - Xuống - Lên - Xuống - Xuống!</b>',
        colorFn: (pos, orig) => !(orig[1] === 1.5 && Math.abs(orig[0]) === 1.5 && Math.abs(orig[2]) === 1.5) ? 'real' : 'gray',
        groups: [
          { label: 'Lên - Lật khối (x)', moves: ['Rw', 'U2', 'x'] },
          { label: 'Lên - Lên', moves: ['Rw', 'U2', 'Rw', 'U2'] },
          { label: 'Xuống - Trái xuống', moves: ["Rw'", 'U2', 'Lw', 'U2'] },
          { label: 'Xuống - Lên - Xuống - Xuống!', moves: ["Rw'", 'U2', 'Rw', 'U2', "Rw'", 'U2', "Rw'"] }
        ],
        startNote: 'Mặt Vàng có 3 cạnh đúng, riêng <b>cặp cạnh Trước mặt (UF) bị lật ngược Đỏ-Vàng</b>.',
        endNote: '✅ Cặp cạnh lỗi đã lật về đúng dấu cộng Vàng, 3 tầng dưới giữ nguyên 100%!'
      },
      {
        id: '4_2_oll3',
        title: '4.2 OLL Parity: Chỉ có 1 cạnh Vàng đúng (3 cạnh bị lật)',
        tag: 'OLL Parity',
        yaw: -0.52, pitch: 0.56,
        hold: 'Đặt <b>cạnh Vàng ĐÚNG duy nhất ở Đằng sau (UB)</b> (3 cạnh bị lật ở Trước, Trái, Phải). Chạy Lucas Parity để biến thành thanh Vàng chuẩn 3x3.',
        colorFn: (pos, orig) => !(orig[1] === 1.5 && Math.abs(orig[0]) === 1.5 && Math.abs(orig[2]) === 1.5) ? 'real' : 'gray',
        groups: [
          { label: 'Bước 1: Lucas Parity biến 1 cạnh đúng thành 2 cạnh đúng', moves: ['Rw', 'U2', 'x', 'Rw', 'U2', 'Rw', 'U2', "Rw'", 'U2', 'Lw', 'U2', "Rw'", 'U2', 'Rw', 'U2', "Rw'", 'U2', "Rw'"] },
          { label: 'Bước 2: Mở chữ thập Vàng 3x3', moves: ['U', 'F', 'R', 'U', "R'", "U'", "F'"] }
        ],
        startNote: 'Nhớ: Số cạnh Vàng ngửa lên là <b>1 hoặc 3 (số lẻ)</b> chắc chắn là OLL Parity! Nếu là 0, 2, 4 (số chẵn) thì giải OLL 3x3 bình thường.',
        endNote: '✅ Đã mở hoàn chỉnh dấu cộng Vàng!'
      },
      {
        id: '4_3_pll_opp',
        title: '4.3 PLL Parity: Đổi 2 cặp cạnh ĐỐI DIỆN (Trước ↔ Sau)',
        tag: 'PLL Parity Cạnh',
        yaw: -0.58, pitch: 0.50,
        hold: '4 góc và 2 cạnh Trái-Phải đã đúng. Đặt <b>2 cặp cạnh SAI ở Trước mặt (UF) và Đằng sau (UB)</b>.',
        colorFn: () => 'real',
        groups: [
          { label: 'PLL Parity gốc (2R2 = xoay Rw2 rồi trả R2\')', moves: ['2R2', 'U2', '2R2', 'Uw2', '2R2', 'Uw2'] },
          { label: 'Căn lại mặt trên', moves: ['U2'] }
        ],
        startNote: 'Cặp cạnh Cam và Đỏ đang nằm tráo mặt đối diện nhau.',
        endNote: '✅ Hai cặp cạnh đối diện đã về đúng mặt — hoàn thành 100%!'
      },
      {
        id: '4_4_pll_adj',
        title: '4.4 PLL Parity: Đổi 2 cặp cạnh SÁT NHAU (Trước ↔ Phải)',
        tag: 'PLL Parity Cạnh',
        yaw: -0.62, pitch: 0.48,
        hold: '4 góc đã đúng. Đặt <b>2 cặp cạnh SAI ở Trước mặt (UF) và Bên phải (UR)</b> (2 cặp ĐÚNG quay ra Sau & Trái).',
        colorFn: () => 'real',
        groups: [
          { label: 'Nhịp 1: Setup đưa ra đối diện', moves: ['R', 'U', "R'", "U'"] },
          { label: 'Nhịp 2: PLL Parity gốc', moves: ['2R2', 'U2', '2R2', 'Uw2', '2R2', 'Uw2'] },
          { label: 'Nhịp 3: Trả về (chú ý bắt đầu bằng U\')', moves: ["U'", 'R', "U'", "R'"] }
        ],
        startNote: '2 cặp sát nhau (Sau & Trái) đã đúng, chỉ còn 2 cặp sát nhau ở Trước & Phải bị tráo màu.',
        endNote: '✅ Đã đổi xong 2 cặp cạnh sát nhau — hoàn thành 100%!'
      },
      {
        id: '4_5_pll_4cyc',
        title: '4.5 PLL Parity: 4 góc đúng, CẢ 4 CẠNH ĐỀU SAI chạy vòng',
        tag: 'PLL Parity Cạnh',
        yaw: -0.58, pitch: 0.48,
        hold: 'Khi 4 góc đúng mà không cạnh nào trùng tâm (và không phải H/Z-Perm): Chạy PLL Parity + U2 ở bất kỳ mặt nào để 1 cạnh tự khớp, sau đó làm U-Perm 3x3!',
        colorFn: () => 'real',
        groups: [
          { label: 'Nhịp 1: PLL Parity + U2 (cạnh Sau tự khớp luôn!)', moves: ['2R2', 'U2', '2R2', 'Uw2', '2R2', 'Uw2', 'U2'] },
          { label: 'Nhịp 2: Ua-Perm 3x3 chốt 3 cạnh cuối', moves: ['R', "U'", 'R', 'U', 'R', 'U', 'R', "U'", "R'", "U'", 'R2'] }
        ],
        startNote: 'Cả 4 cặp cạnh trên tầng 4 đều đang lệch màu tâm theo vòng tròn.',
        endNote: '✅ Hoàn thành 100% khối 4x4!'
      },
      {
        id: '4_6_hz_perm',
        title: '4.6 Phân biệt H-Perm & Z-Perm trên 4x4 (Cách đẩy 2 lớp giữa M2)',
        tag: 'PLL 3x3 trên 4x4',
        yaw: -0.56, pitch: 0.48,
        hold: 'Trên 4x4, bước <b>M</b> hoặc <b>M2</b> của 3x3 bắt buộc phải đẩy <b>cả 2 lớp ở giữa cùng lúc</b> (giữ yên lớp ngoài cùng bên Trái & bên Phải)!',
        variants: [
          {
            label: 'H-Perm (Đối diện tráo nhau: Trước↔Sau, Trái↔Phải)',
            danger: false,
            colorFn: () => 'real',
            groups: [
              { label: 'H-Perm với M2 (2 lớp giữa)', moves: ['M2', 'U', 'M2', 'U2', 'M2', 'U', 'M2'] }
            ],
            stepNotes: ['4 góc đúng, Đỏ↔Cam và Lá↔Dương đổi đối diện. Đây là H-Perm chuẩn, không phải Parity!'],
            endNote: '✅ Đã giải xong H-Perm!'
          },
          {
            label: 'Z-Perm (Kề tráo từng đôi: Trước↔Trái, Phải↔Sau)',
            danger: false,
            colorFn: () => 'real',
            groups: [
              { label: 'Z-Perm với M (2 lớp giữa)', moves: ["M'", 'U', 'M2', 'U', 'M2', 'U', "M'", 'U2', 'M2', "U'"] }
            ],
            stepNotes: ['4 góc đúng, Trước↔Trái (Đỏ↔Dương) và Phải↔Sau (Lá↔Cam) đổi cho nhau từng đôi.'],
            endNote: '✅ Đã giải xong Z-Perm!'
          }
        ]
      },
      {
        id: '4_7_corners_adj',
        title: '4.7 PLL Parity Góc: 4 cạnh ĐÚNG HẾT, 2 GÓC SÁT NHAU bị tráo',
        tag: 'PLL Parity Góc',
        yaw: -0.55, pitch: 0.48,
        hold: 'Giữ mặt Vàng ở trên, đặt <b>2 viên góc SAI ở ngay Trước mặt (UFL & UFR)</b>.',
        colorFn: () => 'real',
        groups: [
          { label: 'Nhịp 1: PLL Parity + U', moves: ['2R2', 'U2', '2R2', 'Uw2', '2R2', 'Uw2', 'U'] },
          { label: 'Nhịp 2: Công thức T-Perm chuẩn 3x3', moves: ['R', 'U', "R'", "U'", "R'", 'F', 'R2', "U'", "R'", "U'", 'R', 'U', "R'", "F'"] },
          { label: 'Nhịp 3: Căn mặt U', moves: ['U'] }
        ],
        startNote: '4 cặp cạnh đã trùng màu tâm 100%, chỉ còn đúng 2 góc trước mặt bị đổi chỗ.',
        endNote: '✅ Đã đổi chỗ xong 2 góc sát nhau — hoàn thành 100%!'
      },
      {
        id: '4_8_corners_diag',
        title: '4.8 PLL Parity Góc: 4 cạnh ĐÚNG HẾT, 2 GÓC CHÉO NHAU bị tráo',
        tag: 'PLL Parity Góc',
        yaw: -0.58, pitch: 0.52,
        hold: 'Đặt <b>2 viên góc SAI ở Trước-Phải (UFR) và Sau-Trái (UBL)</b>. Chạy Y-Perm để 4 góc đúng hết rồi giải 2 cạnh sát nhau!',
        colorFn: () => 'real',
        groups: [
          { label: 'Nhịp 1: Y-Perm 3x3 (đưa 4 góc về đúng)', moves: ['F', 'R', "U'", "R'", "U'", 'R', 'U', "R'", "F'", 'R', 'U', "R'", "U'", "R'", 'F', 'R', "F'", 'U2'] },
          { label: 'Nhịp 2: Đổi 2 cạnh sát nhau + U2', moves: ['R', 'U', "R'", "U'", '2R2', 'U2', '2R2', 'Uw2', '2R2', 'Uw2', "U'", 'R', "U'", "R'", 'U2'] }
        ],
        startNote: '4 cặp cạnh đã đúng hết, chỉ còn 2 góc nằm chéo nhau bị tráo vị trí.',
        endNote: '✅ Đã xử lý xong 2 góc chéo — hoàn thành 100%!'
      }
    ]
  },
  {
    chapterId: 'ch5',
    chapterTitle: 'Chương 5: Nâng Cao — Yau Method & Ghép 3-2-3 (Sub-45s)',
    lessons: [
      {
        id: '5_1_yau_slot',
        title: '5.1 Yau Bước 1 & 2: 3 Cạnh Cross Trắng + Chừa 1 Khe Trống',
        tag: 'Nền tảng Yau Method',
        yaw: 0.62, pitch: 0.46,
        preMoves: ['z'],
        setupMoves: [],
        hold: 'Giải xong 2 tâm Trắng & Vàng → Giữ cố định <b>Trắng bên tay Trái (L)</b>. Ghép <b>3 cạnh Cross Trắng</b> (Đỏ, Lá, Cam) gắn đúng thứ tự vào mặt Trái, <b>chừa trống khe trên cùng (màu Tím)</b>!',
        colorFn: (pos) => {
          if (Math.abs(pos[0]) === 1.5 && Math.abs(pos[1]) === 0.5 && Math.abs(pos[2]) === 0.5) return 'real';
          const isFL = pos[0] === -1.5 && Math.abs(pos[1]) === 0.5 && pos[2] === 1.5;
          const isDL = pos[0] === -1.5 && pos[1] === -1.5 && Math.abs(pos[2]) === 0.5;
          const isBL = pos[0] === -1.5 && Math.abs(pos[1]) === 0.5 && pos[2] === -1.5;
          if (isFL || isDL || isBL) return 'real';
          if (pos[0] === -1.5 && pos[1] === 1.5 && Math.abs(pos[2]) === 0.5) return 'SLOT';
          return 'gray';
        },
        groups: [
          { label: 'Thử xoay U qua khe trống màu tím', moves: ['U', "U'"] }
        ],
        startNote: 'Với Yau Method, bạn <b>không bao giờ phải lo tìm chỗ giấu 12 cạnh</b> như cơ bản nữa, vì Cross Trắng được xây ngay từ đầu! Nhìn khe màu Tím ở trên cùng bên trái.',
        endNote: '✅ Khe trống màu Tím giúp tầng U xoay tự do để sang Bước 3 giải 4 tâm giữa mà không làm hỏng 3 cạnh Cross!'
      },
      {
        id: '5_2_yau_centers',
        title: '5.2 Yau Bước 3 & 4: Giải 4 Tâm giữa qua khe trống & Khóa Cross đáy',
        tag: 'Yau Method',
        yaw: 0.52, pitch: 0.46,
        hold: 'Chỉ dùng các bước <b>Rw, Rw\' và U, U2</b> để ghép 4 tâm giữa qua khe trống, sau đó ghép nốt cạnh Cross thứ 4 rồi úp mặt Trắng xuống đáy (D)!',
        variants: [
          {
            label: 'Bước 3: Giải 4 Tâm giữa không phá 3 cạnh Cross',
            danger: false,
            preMoves: ['z'],
            colorFn: (pos) => {
              if (pos.filter(v => Math.abs(v) === 1.5).length === 1) return 'real';
              const is3 = pos[0] === -1.5 && ((Math.abs(pos[1]) === 0.5 && Math.abs(pos[2]) === 1.5) || (pos[1] === -1.5 && Math.abs(pos[2]) === 0.5));
              return is3 ? 'real' : 'gray';
            },
            groups: [
              { label: 'Ghép Half-Centers chỉ bằng Rw & U', moves: ['Rw', 'U', "Rw'", 'U', 'Rw', 'U2', "Rw'"] }
            ],
            stepNotes: ['Nhìn mặt Trái: 3 cạnh Trắng đứng yên bất động trong suốt quá trình bạn xoay Rw và U giải tâm!'],
            endNote: '✅ Cả 6 tâm đã xong cùng với 3/4 dấu cộng Trắng!'
          },
          {
            label: 'Bước 4: Khóa nốt cạnh Cross thứ 4 xuống Kho Đáy D',
            danger: false,
            preMoves: [],
            colorFn: (pos) => {
              if (pos.filter(v => Math.abs(v) === 1.5).length === 1) return 'real';
              if (pos[1] === -1.5 && (Math.abs(pos[0]) === 0.5 || Math.abs(pos[2]) === 0.5)) return 'real';
              return 'gray';
            },
            groups: [
              { label: 'Đưa cặp Cross thứ 4 (Trắng-Đỏ) xuống khóa đáy D', moves: ['U', 'F2'] }
            ],
            stepNotes: ['Ghép xong cạnh Cross cuối cùng trên tầng U rồi xoay F2 đóng sập xuống đáy D!'],
            endNote: '✅ Hoàn thành 100% Cross Trắng chuẩn tâm dưới đáy — giờ chỉ còn đúng 8 cạnh ở trên!'
          }
        ]
      },
      {
        id: '5_3_yau_323',
        title: '5.3 Yau Bước 5: Kỹ thuật ghép dây chuyền 3-2-3 (3 cặp 1 lần trượt!)',
        tag: 'Tăng tốc Sub-50s',
        yaw: -0.56, pitch: 0.45,
        hold: 'Cross Trắng đã nằm im dưới đáy D. Trượt <code>Uw\'</code> ghép Cặp 1 ở FR → Nhìn mảnh ở FL dưới cần màu gì thì lấy trên tầng U nhét xuống FR → Nhìn tiếp mảnh mới ở FR dưới cần màu gì thì nhét xuống BR → Trả <code>Uw</code> ăn cả 3 cặp!',
        colorFn: (pos, orig) => {
          if (orig.filter(v => Math.abs(v) === 1.5).length === 1) return 'real';
          if (orig[1] === -1.5 && (Math.abs(orig[0]) === 0.5 || Math.abs(orig[2]) === 0.5)) return 'real';
          const isUR = orig[0] === 1.5 && orig[1] === 1.5 && Math.abs(orig[2]) === 0.5;
          const isFL = orig[0] === -1.5 && Math.abs(orig[1]) === 0.5 && orig[2] === 1.5;
          const isBR = orig[0] === 1.5 && Math.abs(orig[1]) === 0.5 && orig[2] === -1.5;
          return (isUR || isFL || isBR) ? 'real' : 'gray';
        },
        groups: [
          { label: '1. Trượt ghép Cặp 1 (Vàng-Lá)', moves: ["Uw'"] },
          { label: '2. Cất Cặp 1 lên U & thả Đỏ-Dương vào FR chờ', moves: ['R', "U'", "R'"] },
          { label: '3. Thả tiếp Cam-Lá vào BR (Phải-Sau) chờ', moves: ["U'", "R'", 'U', 'R'] },
          { label: '4. Trả Uw khớp liền lúc Cặp 2 & Cặp 3!', moves: ['Uw'] }
        ],
        startNote: 'Nhịp <b>3</b> đầu tiên của <code>3-2-3</code>: ghép 3 cặp (Vàng-Lá, Đỏ-Dương, Cam-Lá) chỉ trong 9 bước xoay và vào thẳng F2L!',
        endNote: '✅ 3 cặp cạnh hoàn chỉnh cùng lúc, Cross Trắng dưới đáy giữ nguyên 100%!'
      },
      {
        id: '5_4_pro_insert',
        title: '5.4 Thủ thuật Cao thủ: Nhét U\' F\' U F để KHỎI CẦN LẬT CẠNH',
        tag: 'Tối ưu Sub-40s',
        yaw: -0.54, pitch: 0.46,
        hold: 'Trong <code>3-2-3</code>, khi mảnh cần thả từ <b>UF</b> xuống <b>FR</b> bị ngược màu nếu dùng <code>R U\' R\'</code>: Đừng tốn 7 bước Lật cạnh! Hãy xoay <b><code>U\' F\' U F</code></b> (4 bước) — mảnh cạnh tự động đảo chiều và Cross dưới đáy vẫn nguyên vẹn!',
        colorFn: (pos, orig) => {
          if (orig.filter(v => Math.abs(v) === 1.5).length === 1) return 'real';
          if (orig[1] === -1.5 && (Math.abs(orig[0]) === 0.5 || Math.abs(orig[2]) === 0.5)) return 'real';
          const isUB = Math.abs(orig[0]) === 0.5 && orig[1] === 1.5 && orig[2] === -1.5;
          const isFL = orig[0] === -1.5 && Math.abs(orig[1]) === 0.5 && orig[2] === 1.5;
          return (isUB || isFL) ? 'real' : 'gray';
        },
        groups: [
          { label: 'Trượt ghép cặp 1 (Vàng-Cam)', moves: ["Uw'"] },
          { label: 'Nhét đảo chiều từ mặt trước (F\' U F) không phá Cross đáy!', moves: ["F'", 'U', 'F'] },
          { label: 'Trả tâm khớp luôn cặp Đỏ-Dương ở FL', moves: ['Uw'] }
        ],
        startNote: 'Mảnh <b>Đỏ-Xanh dương</b> trên đỉnh đang nằm ngược chiều với <code>R U\' R\'</code>. Xem cách <code>F\' U F</code> đưa nó xuống FR đúng chiều chỉ trong 3 bước!',
        endNote: '✅ Tiết kiệm được hẳn 7 bước công thức Lật cạnh mà Cross Trắng dưới đáy không hề bị mất!'
      }
    ]
  },
  {
    chapterId: 'ch6',
    chapterTitle: 'Chương 6: Lộ Trình 4 Chặng & Máy Tính Chia Thời Gian',
    lessons: [
      {
        id: '6_1_roadmap',
        title: '6.1 Checklist Lộ trình Luyện tập & Máy tính Mục tiêu Splits',
        tag: 'Kế hoạch cá nhân',
        extraType: 'roadmap_splits',
        yaw: -0.56, pitch: 0.48,
        hold: 'Tích chọn các mục bên dưới mỗi khi bạn đạt chuẩn từng chặng (tiến độ tự động lưu trên máy của bạn).',
        colorFn: () => 'real',
        setupMoves: [],
        groups: [
          { label: 'Khối 4x4 hoàn chỉnh 100%', moves: ['y', 'y', 'y', 'y'] }
        ],
        startNote: '🎉 Kéo xuống bảng Lộ trình 4 Chặng và thanh tính toán Splits bên dưới để theo dõi quá trình từ Newbie lên Sub-45s!',
        endNote: '🎉 Chúc bạn sớm chinh phục mốc Sub-45s trên cục 4x4 mới!'
      }
    ]
  },
  {
    chapterId: 'ch7',
    chapterTitle: 'Chương 7: 6 Ván Giải Mẫu Thực Chiến Từ A–Z',
    lessons: [
      {
        id: '7_1_ex1',
        title: '7.1 Ví dụ 1 (Cơ bản): Ván chuẩn 2 Nhà Kho & Lấy Rác Thế Mạng',
        tag: 'Full Solve 65 bước',
        yaw: -0.56, pitch: 0.48,
        hold: 'Ván giải trọn vẹn từ khối xáo trộn: <b>Giải 6 tâm</b> → <b>Ghép & cất lên kho trên (lấy rác thế mạng)</b> → <b>Lật x2 giấu xuống kho đáy</b> → <b>R2 + L2E</b> → <b>Giải 3x3</b>.',
        colorFn: () => 'real',
        groups: [
          { label: '1. Giải 6 Tâm chuẩn hệ màu BOY', moves: "Fw U' Fw' Dw Rw' F Rw Lw' U2 Lw U' Rw U2 Rw'".split(' ') },
          { label: '2. Ghép cặp đầu & Lấy cạnh rác thế mạng lên kho U', moves: "Uw' L' U L Uw U Uw' R U' R' Uw".split(' ') },
          { label: '3. Lật úp khối x2 giấu xuống đáy & ghép tiếp', moves: "x2 Uw' R U R' Uw".split(' ') },
          { label: '4. Đưa cạnh từ sau ra trước (R2) + Chốt 2 cạnh cuối', moves: "R2 Uw' R U R' F R' F' R Uw".split(' ') },
          { label: '5. Giai đoạn 3x3 (F2L → Sune → Ua-Perm)', moves: "x2 R U' R' U R U R' U R U2 R' U' R U' R U R U R U' R' U' R2".split(' ') }
        ],
        startNote: 'Khối 4x4 đang bị xáo trộn cả tâm, cạnh và góc. Gõ phím <b>→</b> hoặc bấm <b>▶ Tự chạy</b> để đi xuyên suốt toàn bộ ván giải!',
        endNote: '✅ Hoàn thành trọn vẹn Ván giải mẫu số 1!'
      },
      {
        id: '7_2_ex2',
        title: '7.2 Ví dụ 2 (Cơ bản): Phá bẫy Tâm 3-1, Cạnh Ngang/Chéo & OLL Parity',
        tag: 'Full Solve 75 bước',
        yaw: -0.54, pitch: 0.48,
        hold: 'Xử lý 3 cái bẫy hay gặp nhất trong cùng 1 ván: <b>2 tâm cuối lẻ 1 viên (3-1)</b>, <b>2 mảnh cạnh nằm ngang</b>, <b>2 cạnh cuối nằm chéo</b> và <b>OLL Lucas Parity</b>.',
        colorFn: () => 'real',
        groups: [
          { label: '1. Giải 4 tâm đầu & Chốt 2 tâm cuối 3-1 (Sune 2 lớp)', moves: "Fw' R' Fw Dw' Lw U Lw' U Rw U Rw' U Rw U2 Rw'".split(' ') },
          { label: '2. Bẫy 2 mảnh cùng hàng ngang (Lật cạnh → Ghép & thế rác)', moves: "R U R' F R' F' R Uw' R U' R' Uw L2 R2".split(' ') },
          { label: '3. Bẫy 2 cạnh cuối nằm chéo (Lật cạnh phải → L2E)', moves: "R U R' F R' F' R Uw' R U R' F R' F' R Uw".split(' ') },
          { label: '4. F2L → Lucas OLL Parity → Chốt mặt Vàng', moves: "R U R' U' Rw U2 x Rw U2 Rw U2 Rw' U2 Lw U2 Rw' U2 Rw U2 Rw' U2 Rw' U R U R' U R U2 R'".split(' ') }
        ],
        startNote: 'Cả 6 tâm đều đang bị xáo trộn (0/6 tâm). Xem cách bóc tách từng bẫy một để về đích!',
        endNote: '✅ Hoàn thành trọn vẹn Ván giải mẫu số 2!'
      },
      {
        id: '7_3_ex3',
        title: '7.3 Ví dụ 3 (Trung cấp): Ván Double Parity — OLL + PLL Sát Nhau',
        tag: 'Full Solve 57 bước',
        yaw: -0.56, pitch: 0.48,
        hold: 'Kết hợp mẹo <b>3 cạnh cuối vòng tròn (5 bước)</b> và cách bình tĩnh hóa giải khi dính liên tiếp <b>OLL Parity</b> lẫn <b>PLL Parity 2 cạnh sát nhau</b>.',
        colorFn: () => 'real',
        groups: [
          { label: '1. Giải 6 tâm & Ghép 3 cạnh cuối vòng tròn (5 bước)', moves: "Fw U2 Fw' Dw' Rw U2 Rw' U Uw' R U' R' Uw".split(' ') },
          { label: '2. Nhét F2L & Xử lý lỗi 1: OLL Lucas Parity', moves: "L' U' L U Rw U2 x Rw U2 Rw U2 Rw' U2 Lw U2 Rw' U2 Rw U2 Rw' U2 Rw'".split(' ') },
          { label: '3. Lật góc Vàng (Sune) → Lộ ra 2 cạnh sát nhau bị sai', moves: "R U R' U R U2 R' U2".split(' ') },
          { label: '4. Xử lý lỗi 2: PLL Parity đổi 2 cạnh sát nhau (Trước ↔ Phải)', moves: "R U R' U' 2R2 U2 2R2 Uw2 2R2 Uw2 U' R U' R'".split(' ') }
        ],
        startNote: 'Ván đấu xui nhất trên 4x4: dính cả hai loại Parity trong cùng một lượt giải!',
        endNote: '✅ Đã hóa giải gọn gàng ván Double Parity!'
      },
      {
        id: '7_4_ex4',
        title: '7.4 Ví dụ 4 (Yau Ván 1): Luồng Yau Chuẩn & Dây Chuyền 3-2-3',
        tag: 'Yau Solve 61 bước',
        yaw: 0.56, pitch: 0.46,
        hold: 'Luồng giải tốc độ cao: <b>2 tâm Trắng-Vàng</b> → <b>Cầm Trắng bên Trái ghép 3 cạnh Cross chừa khe trống</b> → <b>4 tâm giữa (Rw & U)</b> → <b>Khóa Cross đáy</b> → <b>Ghép 3-2-3</b> → <b>F2L + PLL Parity đối</b>.',
        colorFn: () => 'real',
        groups: [
          { label: '1. Giải Trắng-Vàng & Gắn 3 cạnh Cross bên Trái (chừa khe UL)', moves: "Uw R U' Uw' Rw U2 Rw' z Rw U' Rw' F' Rw' U' F'".split(' ') },
          { label: '2. Giải 4 tâm giữa qua khe trống (3 cạnh Trắng đứng im)', moves: "Rw U Rw' U Rw U2 Rw'".split(' ') },
          { label: '3. Đặt Trắng xuống đáy & Khóa cạnh Cross thứ 4', moves: "z' Uw' R U' R' Uw U F2".split(' ') },
          { label: '4. Ghép dây chuyền 3-2-3 (1 lần trượt ăn 3 cặp)', moves: "Uw' R U' R' U' R' U R Uw".split(' ') },
          { label: '5. F2L → OLL → PLL Parity 2 cạnh đối diện', moves: "R U' R' U2 R U R' R U R' U R U2 R' U 2R2 U2 2R2 Uw2 2R2 Uw2 U2".split(' ') }
        ],
        startNote: 'Xem cách Yau Method xây xong toàn bộ Cross Trắng trước khi ghép 8 cạnh cuối!',
        endNote: '✅ Hoàn thành ván thực chiến Yau Method số 1!'
      },
      {
        id: '7_5_ex5',
        title: '7.5 Ví dụ 5 (Yau Ván 2): Tuyệt Kỹ Đảo Chiều F\' U F & 2 Góc Sát Nhau',
        tag: 'Yau Solve 67 bước',
        yaw: 0.56, pitch: 0.46,
        hold: 'Áp dụng mẹo nhét <b><code>F\' U F</code></b> để tự đảo chiều mảnh cạnh ngược trong <code>3-2-3</code> (khỏi tốn 7 bước lật cạnh), và chốt ca tầng 4 tráo <b>2 góc trước mặt</b>.',
        colorFn: () => 'real',
        groups: [
          { label: '1. Giải 2 tâm đầu, 3 cạnh Cross Yau & 4 tâm giữa', moves: "Uw' F Uw Rw U2 Rw' z Rw U Rw' D' Rw U2 Rw' U' Rw U Rw'".split(' ') },
          { label: '2. Khóa Cross đáy & Nhét F\' U F đảo chiều cạnh không cần Flip', moves: "z' U2 F2 Uw' F' U F Uw".split(' ') },
          { label: '3. Chốt 3 cạnh cuối (5 bước) + F2L + OLL', moves: "Uw' R U' R' Uw L' U2 L U L' U' L R U R' U R U2 R'".split(' ') },
          { label: '4. Gỡ 2 góc sát nhau trước mặt (PLL Parity + U + T-Perm + U)', moves: "2R2 U2 2R2 Uw2 2R2 Uw2 U R U R' U' R' F R2 U' R' U' R U R' F' U".split(' ') }
        ],
        startNote: 'Chú ý ở Nhịp 2: cách dùng F\' U F tiết kiệm 7 bước xoay mà vẫn giữ nguyên Cross dưới đáy!',
        endNote: '✅ Hoàn thành ván thực chiến Yau Method số 2!'
      },
      {
        id: '7_6_ex6',
        title: '7.6 Ví dụ 6 (Yau Ván 3): Tối Ưu Sub-45s & Phá Thế 2 Góc Chéo Nhau',
        tag: 'Yau Solve 78 bước',
        yaw: 0.56, pitch: 0.46,
        hold: 'Ván tổng kết phong cách Sub-45s: cuốn chiếu <b>Half-centers</b>, chạy <b>3-2-3</b> liên hoàn và xử gọn thế khó <b>2 góc chéo nhau bị tráo</b> bằng Y-Perm + đổi 2 cạnh sát nhau.',
        colorFn: () => 'real',
        groups: [
          { label: '1. Giải 2 tâm đầu, 3 cạnh Cross & Half-Centers', moves: "Uw R' Uw' Lw' U2 Lw z F' Rw' D Rw U' Rw' U2 Rw U Rw'".split(' ') },
          { label: '2. Đóng Cross đáy & Chạy liên hoàn 3-2-3', moves: "z' U' F2 Uw' R U' R' U' R' U R Uw".split(' ') },
          { label: '3. Giải F2L & Mặt Vàng → Phát hiện 2 góc chéo bị tráo', moves: "R U2 R' U' R U R' U' R U R' U R U2 R' U'".split(' ') },
          { label: '4. Y-Perm khóa 4 góc + Đổi 2 cạnh sát nhau', moves: "F R U' R' U' R U R' F' R U R' U' R' F R F' U2 R U R' U' 2R2 U2 2R2 Uw2 2R2 Uw2 U' R U' R' U2".split(' ') }
        ],
        startNote: 'Ván tổng kết toàn bộ kỹ năng từ đầu khóa học đến trình độ Sub-45s!',
        endNote: '🏆 Chúc mừng bạn đã chinh phục trọn bộ 6 ván giải mẫu thực chiến Rubik 4x4!'
      }
    ]
  }
];
