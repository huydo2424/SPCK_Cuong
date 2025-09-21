let tatca = document.getElementById("btn-tatca")
let sneaker = document.getElementById("btn-sneakers")
let boot = document.getElementById("btn-boots")
let giaytay = document.getElementById("btn-giaytay")

let product_list = [
{
    id: 1,
    img: "https://pos.nvncdn.com/b5a043-19330/ps/20250506_x4eklG30HU.jpeg",
    type: "SNEAKERS",
    name: "Ease Sneakers",
    price: "1.450.000đ", 
},
{
    id: 2,
    img: "https://pos.nvncdn.com/b5a043-19330/ps/20250506_QP79rxWDKB.jpeg",
    type: "SNEAKERS",
    name: "Vanta Sneakers",
    price: "1.290.000đ",
},
{
    id: 3, 
    img: "https://pos.nvncdn.com/b5a043-19330/ps/20250421_uzy37BTxRb.jpeg",
    type: "SNEAKERS",
    name: "Eren Sneakers",
    price: "750.000đ",
},
{
    id: 4, 
    img: "https://pos.nvncdn.com/b5a043-19330/ps/20250329_Re89iBHJq0.jpeg",
    type: "SNEAKERS",
    name: "Alba Sneakers",
    price: "680.000đ",
},
{
    id: 5,
    img: "https://pos.nvncdn.com/b5a043-19330/ps/20250324_LhcyTj2jit.jpeg",
    type: "SNEAKERS",
    name: "Exion Sneakers",
    price: "850.000đ",
},
{
    id: 6,
    img: "https://pos.nvncdn.com/b5a043-19330/ps/20250324_rxmkcJk4Hf.jpeg",
    type: "SNEAKERS",
    name: "Air Knit Sneakers",
    price: "620.000đ",
},
{
    id: 7,
    img: "https://product.hstatic.net/1000143422/product/214714-02001-m_rendition_ecom_7e1fd6234c604282841a4a5a1bc00d2e_large.png",
    type: "BOOTS",
    name: "ECCO Grainer M",
    price: "3.396.000đ"
},
{
    id: 8,
    img: "https://product.hstatic.net/1000143422/product/214714-02112-m_rendition_ecom_73380d8abca2432fb586bc09859f90e4_large.png",
    type: "BOOTS",
    name: "ECCO Grainer M",
    price: "3.396.000đ"
},
{
    id: 9,
    img: "https://product.hstatic.net/1000143422/product/512804-01053-m_rendition_ecom_1abc4f54b96b4edf8efe3e8cb62edefa_large.png",
    type: "BOOTS",
    name: "ECCO Citytray",
    price: "3.195.000đ"
},
{
    id: 10,
    img: "https://product.hstatic.net/1000143422/product/512804-01001-m_rendition_ecom_f533681cea344dfcb565c3b69fcd794e_large.png",
    type: "BOOTS",
    name: "ECCO Citytray M",
    price: "5.112.000đ"
},
{
    id: 11,
    img: "https://product.hstatic.net/1000143422/product/510224-02482-m_rendition_ecom_f333bde16e714a77bdced7224dc42463_large.png",
    type: "BOOTS",
    name: "ECCO Turn M",
    price: "3.295.000đ"
},
{
    id: 12,
    img: "https://product.hstatic.net/1000143422/product/525694-01482-m_rendition_ecom_4af304eb5255438c94df22dd33622caa_large.png",
    type: "BOOTS",
    name: "ECCO Metropole London M",
    price: "7.190.000đ"
},
{
    id: 13,
    img: "https://laforce.vn/wp-content/uploads/2017/12/giay-luoi-nam-hang-hieu-GNLA8878-102-D.jpg",
    type: "GIÀY TÂY",
    name: "Penny Loafer",
    price: "1.750.000đ"
},
{
    id: 14,
    img: "https://laforce.vn/wp-content/uploads/2024/09/giay-da-nam-cao-cap-GNLA12-601-D.jpg",
    type: "GIÀY TÂY",
    name: "Derby nam đế Chunky",
    price: "2.100.000đ"
},
{
    id: 15,
    img: "https://laforce.vn/wp-content/uploads/2019/01/giay-luoi-cong-so-nam-GNLAJD6576-107-D.jpg",
    type: "GIÀY TÂY",
    name: "Cap Top Derby da bóng",
    price: "1.850.000đ"
},
{
    id: 16,
    img: "https://laforce.vn/wp-content/uploads/2025/06/giay-da-buoc-day-van-noi-GNLA16-72025-D-5.jpg",
    type: "GIÀY TÂY",
    name: "Oxford vân hạt",
    price: "2.200.000đ"
},
{
    id: 17,
    img: "https://laforce.vn/wp-content/uploads/2016/01/giay-da-nam-GNLAA176-R8-V.jpg",
    type: "GIÀY TÂY",
    name: "Spectator Oxford da bò",
    price: ""
},
{
    id: 18,
    img: "https://laforce.vn/wp-content/uploads/2022/12/giay-tay-nam-cao-cap-GNLAAZ65-1-D.jpg",
    type: "GIÀY TÂY",
    name: "Chukka Boot",
    price: "2.350.000đ"
},
]
function render() {
var container = document.getElementById('spnb')
    container.innerHTML = ''; // ✅ Xoá nội dung cũ trước khi thêm lại

for (i of product_list) {
    var a =document.createElement('a')
    a.href=`TRANGCHITIET.html?id=${i.id}`
    a.className='trending-item'
    a.innerHTML = `
        <div class="featured-card" data-product-id="1">
            <div class="card-image">
                <img src="${i.img}" alt="${i.name}">
                <div class="card-actions">
                    <button class="action-btn wishlist-btn" data-product-id="1">
                        <i class="fas fa-heart"></i>
                    </button>
                    <button class="action-btn quick-view-btn" data-product-id="1">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
            <div class="card-content">
                <div class="card-category">${i.type}</div>
                <h3>${i.name}</h3>
                <div class="card-rating">
                    <div class="stars">
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                    </div>
                </div>
                <div class="card-price">
                    <span class="new-price">${i.price}</span>
                </div>
                <button class="add-to-cart-btn" data-product-id="1">
                    <i class="fas fa-cart-plus"></i>
                    Thêm vào giỏ
                </button>
            </div>
        </div>
    `;
    container.appendChild(a)
} 
}
render()
function check1_tatca() {
    if (tatca.style.color = 'black') {
        tatca.style.background = 'red'
        tatca.style.color = 'white'
        sneaker.style.background = 'white'
        sneaker.style.color = 'black'
        boot.style.background = 'white'
        boot.style.color = 'black'
        giaytay.style.background = 'white'
        giaytay.style.color = 'black'
        renderByType("ALL")
    }
}
function check2_sneakers() {
    if (sneaker.style.color = 'black') {
        sneaker.style.background = 'red'
        sneaker.style.color = 'white'
        tatca.style.background = 'white'
        tatca.style.color = 'black'
        boot.style.background = 'white'
        boot.style.color = 'black'
        giaytay.style.background = 'white'
        giaytay.style.color = 'black'
        renderByType("SNEAKERS")
    }
}
function check3_boots() {
    if (boot.style.color = 'black') {
        boot.style.background = 'red'
        boot.style.color = 'white'
        tatca.style.background = 'white'
        tatca.style.color = 'black'
        sneaker.style.background = 'white'
        sneaker.style.color = 'black'
        giaytay.style.background = 'white'
        giaytay.style.color = 'black'
        renderByType("BOOTS")
    }
}
function check4_giay_tay() {
    if (giaytay.style.color = 'black') {
        giaytay.style.background = 'red'
        giaytay.style.color = 'white'
        tatca.style.background = 'white'
        tatca.style.color = 'black'
        sneaker.style.background = 'white'
        sneaker.style.color = 'black'
        boot.style.background = 'white'
        boot.style.color = 'black'
        renderByType("GIÀY TÂY")
    }
}
function renderByType(type) {
    var container = document.getElementById('spnb');
    container.innerHTML = ''; // Xoá nội dung cũ

    let filteredList = type === 'ALL' ? product_list : product_list.filter(item => item.type === type);

    for (let i of filteredList) {
        var a = document.createElement('a');
        a.href = `TRANGCHITIET.html?id=${i.id}`;
        a.className = 'trending-item';
        a.innerHTML = `
            <div class="featured-card">
                <div class="card-image">
                    <img src="${i.img}" alt="${i.name}">
                    <div class="card-actions">
                        <button class="action-btn wishlist-btn"><i class="fas fa-heart"></i></button>
                        <button class="action-btn quick-view-btn"><i class="fas fa-eye"></i></button>
                    </div>
                </div>
                <div class="card-content">
                    <div class="card-category">${i.type}</div>
                    <h3>${i.name}</h3>
                    <div class="card-rating">
                        <div class="stars">
                            <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                        </div>
                    </div>
                    <div class="card-price">
                        <span class="new-price">${i.price}</span>
                    </div>
                    <button class="add-to-cart-btn"><i class="fas fa-cart-plus"></i> Thêm vào giỏ</button>
                </div>
            </div>
        `;
        container.appendChild(a);
    }
}

tatca.addEventListener('click', check1_tatca);
sneaker.addEventListener('click', check2_sneakers);
boot.addEventListener('click', check3_boots);
giaytay.addEventListener('click', check4_giay_tay);