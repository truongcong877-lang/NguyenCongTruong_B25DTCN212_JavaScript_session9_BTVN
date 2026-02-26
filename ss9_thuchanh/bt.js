let names = ["iPhone 15", "Samsung S23", "Oppo Reno", "Xiaomi 13", "Nokia C20"];
let prices = [1200, 900, 450, 600, 80];
let stocks = [10, 5, 0, 8, 15];

let loop = true

while (loop) {
  let choice = prompt(`--- HỆ THỐNG QUẢN LÝ KHO HÀNG ---
1. Lọc sản phẩm cao cấp (>500)
2. Kiểm định trạng thái dữ liệu (Hết hàng/Giá sàn)
3. Phân tích giá trị vốn hóa (Tổng tài sản)
4. Triển khai chiến dịch chiết khấu (Giảm 10%)
5. Truy vấn sản phẩm theo từ khóa
6. Báo cáo tình trạng tồn kho
7. Thoát chương trình
Vui lòng nhập lựa chọn của bạn (1-7):`);

  if (choice === null) {
    loop = false;
    break;
  }
switch (Number(choice)) {
    case 1:
        let highPrice = names.filter((_, index) =>  prices[index] > 500)
        alert("Các sản phẩm cao cấp (>500): \n" + highPrice.join(", "));
        break;

    case 2:
        let hasOutOfStocks = stocks.some(s => s === 0);
        let isAll100 = prices.every(p => p > 100);

        alert(`Kết quả kiểm định:
            Có sản phẩm hết hàng: ${hasOutOfStocks ? "Có" : "Không"}
            Tất cả các sản phẩm có giá trên 100: ${isAll100 ? "Có" : "Không"}
`);
        break;
    case 3:
        // Cách 1: sử dụng reduce()
        const total = prices.reduce((sum, price, index) => {
            return sum + price * stocks[index]
        }, 0)
        alert(`Tổng tài sản: ${total}`)

        // Cách 2: sử dụng forEach()
        // let total = 0;
        // prices.forEach((prices, index) =>{
        //     total += prices * stocks[index]
        //     })
        // alert(`Tổng tài sản: ${total}`)

        break;
    case 4:
        prices.forEach((price, index) => {
            prices[index] = price * 0.9;
        })
        alert(`Đã cập nhập giá đã được áp dụng mã giảm giá`)

        // chỉ giảm 10% cho các sản phẩm trên 500
        // cách 1: sử dụng forEach()
        // prices.forEach((price, index) => {
        //     if(price > 500){
        //         prices[index] = price * 0.9
        //     }
        // })
        // Cách 2: sử dụng map()
        // prices = prices.map(price => price > 500 ? price * 0.9 : price)
        break;

    case 5:
        const keyword = prompt("Nhập từ khoá muốn tìm kiếm:")
        const seachProducts = (keyword) => {
            const lowerKey = keyword.toLowerCase()
            names.forEach((name, index) => {
                if(name.toLowerCase().includes(lowerKey)){
                    alert(`${name} - ${prices[index]} - ${stocks[index]}`)
                }
            })
        }
        seachProducts(keyword)
        break;
    case 6:
        const createStatusList = () => {
            const statusList = stocks.map(stock => stock > 0 ? "Còn hàng" : "Hết hàng")
             names.forEach((name, index) => {
        alert(`${name} - ${prices[index]} - ${stocks[index]} - ${statusList[index]}`);
    })
        }
        createStatusList()

        // = 0: hết hàng, < 10: tồn kho, > 10: còn hàng
    //     const createStatusList = () => {
    //         const statusList = stocks.map(stock => stock === 0 ? "Hết hàng" : stock < 10 ? "Tồn kho" : "Còn hàng")
    //          names.forEach((name, index) => {
    //     console.log(`${name} - ${prices[index]} - ${stocks[index]} - ${statusList[index]}`);
    // })
    //     }
        break;
    case 7:
        loop = false;
        alert("Đang thoát chương trình")
        break;

    default:
        alert("Giá trị không hợp lệ")
        break;
}
}