const products = product_list = [
{
    id: 1,
    img: "https://pos.nvncdn.com/b5a043-19330/ps/20250506_x4eklG30HU.jpeg",
    type: "SNEAKERS",
    name: "Ease Sneakers",
    price: "1.450.000đ", 
},
{
    id: 7,
    img: "https://product.hstatic.net/1000143422/product/214714-02001-m_rendition_ecom_7e1fd6234c604282841a4a5a1bc00d2e_large.png",
    type: "BOOTS",
    name: "ECCO Grainer M",
    price: "3.396.000đ"
},
{
    id: 13,
    img: "https://laforce.vn/wp-content/uploads/2017/12/giay-luoi-nam-hang-hieu-GNLA8878-102-D.jpg",
    type: "GIÀY TÂY",
    name: "Penny Loafer",
    price: "1.750.000đ"
},   
        ]
        var container = document.getElementById('spnb')
        
        for (i of product_list) {
            
            var a =document.createElement('a')
            //Đặt các thuộc tính cho thẻ a vừa tạo 
            a.href=`TRANGCHITIET.html?id=${i.id}`
            a.className='trending-item'//đặt class như trong html
            a.innerHTML = `<div class="featured-card" data-product-id="1">
                    <div class="card-image">
                        <img src="${i.img}" alt="Nike Air Max">
                        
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
                                <div class="card-bottom">
                        <div class="card-price">
                            <span class="new-price">${i.price}</span>
                        </div>
                        <button class="add-to-cart-btn" data-product-id="1">
                            <i class="fas fa-cart-plus"></i>
                            Thêm vào giỏ
                        </button>
                        </div>
                    </div>
                </div> `
            container.appendChild(a)            
        }