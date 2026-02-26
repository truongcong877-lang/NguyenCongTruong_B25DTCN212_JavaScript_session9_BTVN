let orders = ["Đơn hàng A", "Đơn hàng B", "Đơn hàng C", "Đơn hàng D", "Đơn hàng E"]
let revenues = [1500, 2800, 1200, -500, 3200]
const orderReports = []
for(let i = 0; i < orders.length; i++){
    let element = `${orders[i]} mang về ${revenues[i]}`
    orderReports.push(element)
}
console.log(orderReports);

let total = 0
for(let i = 0; i < revenues.length; i++){
    if (revenues[i] > 0){
        total += revenues[i];
    }
}
console.log("Tổng doanh thu: ",total);
