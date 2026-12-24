// 60 từ đã duyệt. Mỗi dòng: từ | nghĩa | phiên âm (giọng Mỹ). Dòng thứ n của mỗi nhóm được học vào ngày thứ n.
const NGUON = [
  ['Văn phòng', `
phone | điện thoại | foʊn
pen | bút mực, bút bi | pɛn
book | quyển sách | bʊk
chair | cái ghế | tʃɛr
door | cửa ra vào | dɔr
computer | máy tính | kəmˈpjutər
clock | đồng hồ treo tường | klɑk
box | cái hộp, thùng | bɑks
desk | bàn làm việc | dɛsk
window | cửa sổ | ˈwɪndoʊ
paper | giấy | ˈpeɪpər
lamp | đèn bàn | læmp
glasses | kính mắt | ˈɡlæsɪz
camera | máy ảnh | ˈkæmərə
mouse | chuột máy tính | maʊs
card | cái thẻ | kɑrd
calendar | lịch | ˈkæləndər
printer | máy in | ˈprɪntər
folder | bìa hồ sơ | ˈfoʊldər
battery | pin | ˈbætəri`],
  ['Đi lại, khách sạn', `
taxi | xe taxi | ˈtæksi
bus | xe buýt | bʌs
bag | cái túi | bæɡ
key | chìa khóa | ki
bed | cái giường | bɛd
car | ô tô | kɑr
hotel | khách sạn | hoʊˈtɛl
ticket | vé | ˈtɪkɪt
money | tiền | ˈmʌni
room | căn phòng | rum
plane | máy bay | pleɪn
map | bản đồ | mæp
train | tàu hỏa | treɪn
toilet | bồn cầu, nhà vệ sinh | ˈtɔɪlət
passport | hộ chiếu | ˈpæspɔrt
bike | xe đạp | baɪk
towel | khăn tắm | ˈtaʊəl
road | con đường | roʊd
shower | vòi sen | ˈʃaʊər
elevator | thang máy | ˈɛləveɪtər`],
  ['Ăn uống', `
coffee | cà phê | ˈkɔfi
menu | thực đơn | ˈmɛnju
egg | quả trứng | ɛɡ
water | nước | ˈwɔtər
fish | cá | fɪʃ
banana | quả chuối | bəˈnænə
tea | trà | ti
rice | cơm, gạo | raɪs
milk | sữa | mɪlk
apple | quả táo | ˈæpəl
cup | cái tách | kʌp
chicken | thịt gà, con gà | ˈtʃɪkən
bread | bánh mì | brɛd
spoon | cái thìa | spun
soup | món súp, canh | sup
juice | nước ép | dʒus
plate | cái đĩa | pleɪt
noodles | mì, bún, phở | ˈnudəlz
meat | thịt | mit
fork | cái nĩa | fɔrk`],
];

export const NHOM = NGUON.map(([ten, chu]) => ({
  ten,
  tu: chu.trim().split('\n').map((d, i) => {
    const [id, nghia, am] = d.split('|').map(x => x.trim());
    return { id, nghia, am, ngay: i + 1 };
  }),
}));
// Thứ tự học: ngày 1 lấy một từ ở mỗi nhóm, rồi tới ngày 2...
export const TU = NHOM[0].tu.flatMap((_, i) => NHOM.map(n => n.tu[i]));
export const TIM_TU = new Map(TU.map(t => [t.id, t]));

const cap = ds => ds.flatMap(nhom => nhom.flatMap(a => nhom.filter(b => b !== a).map(b => a + '-' + b)));
// Các từ không được đứng chung một câu hỏi vì hình hoặc âm dễ nhầm
export const NHAM_HINH = new Set(cap([['desk', 'room'], ['bag', 'box'], ['paper', 'folder'], ['cup', 'coffee', 'tea'], ['soup', 'noodles'], ['meat', 'chicken'], ['taxi', 'car']]));
export const NHAM_AM = new Set(cap([['car', 'card'], ['plane', 'plate'], ['bed', 'bread'], ['key', 'tea']]));
