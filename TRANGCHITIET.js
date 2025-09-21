        const queryParams = new URLSearchParams(window.location.search);
        const productId = parseInt(queryParams.get('id'));

        const products = product_list = [
  {
    id: 1,
    img: "https://pos.nvncdn.com/b5a043-19330/ps/20250506_x4eklG30HU.jpeg",
    type: "SNEAKERS",
    name: "Ease Sneakers",
    price: "1.450.000đ",
    introduce: "Ease Sneakers mang lại cảm giác êm ái suốt cả ngày dài nhờ đệm giày nhẹ nhàng và thiết kế ôm chân. Phù hợp cho cả dạo phố lẫn hoạt động thường ngày, đôi giày là lựa chọn lý tưởng cho những ai yêu thích sự thoải mái nhưng vẫn muốn nổi bật."
  },
  {
    id: 2,
    img: "https://pos.nvncdn.com/b5a043-19330/ps/20250506_QP79rxWDKB.jpeg",
    type: "SNEAKERS",
    name: "Vanta Sneakers",
    price: "1.290.000đ",
    introduce: "Vanta Sneakers với tone màu đơn giản, form dáng thể thao năng động và chất liệu nhẹ, thoáng khí. Đây là đôi giày đồng hành hoàn hảo cho những buổi đi chơi, tập luyện hoặc phối đồ streetwear cá tính."
  },
  {
    id: 3,
    img: "https://pos.nvncdn.com/b5a043-19330/ps/20250421_uzy37BTxRb.jpeg",
    type: "SNEAKERS",
    name: "Eren Sneakers",
    price: "750.000đ",
    introduce: "Thiết kế tối giản, dễ phối đồ cùng phần đế êm mượt giúp Eren Sneakers trở thành người bạn đồng hành lý tưởng cho mọi độ tuổi. Sự tiện dụng kết hợp với mức giá hợp lý khiến nó trở thành lựa chọn phổ biến trong tủ giày."
  },
  {
    id: 4,
    img: "https://pos.nvncdn.com/b5a043-19330/ps/20250329_Re89iBHJq0.jpeg",
    type: "SNEAKERS",
    name: "Alba Sneakers",
    price: "680.000đ",
    introduce: "Alba Sneakers sở hữu gam màu trung tính, phù hợp với phong cách tối giản nhưng vẫn trẻ trung. Giày nhẹ và dễ phối với đa dạng trang phục, từ outfit công sở đến phong cách đường phố."
  },
  {
    id: 5,
    img: "https://pos.nvncdn.com/b5a043-19330/ps/20250324_LhcyTj2jit.jpeg",
    type: "SNEAKERS",
    name: "Exion Sneakers",
    price: "850.000đ",
    introduce: "Với thiết kế hiện đại và lưới thoáng khí, Exion Sneakers giúp bạn cảm thấy dễ chịu ngay cả trong thời tiết nóng. Lựa chọn tuyệt vời cho người năng động, thường xuyên di chuyển và yêu thời trang thể thao."
  },
  {
    id: 6,
    img: "https://pos.nvncdn.com/b5a043-19330/ps/20250324_rxmkcJk4Hf.jpeg",
    type: "SNEAKERS",
    name: "Air Knit Sneakers",
    price: "620.000đ",
    introduce: "Air Knit Sneakers nổi bật với phần upper vải dệt thoáng khí, co giãn và mềm mại. Thiết kế tối giản nhưng tinh tế, phù hợp để đi làm, đi chơi hoặc đi bộ đường dài mà vẫn giữ được phong cách thời thượng."
  },
  {
    id: 7,
    img: "https://product.hstatic.net/1000143422/product/214714-02001-m_rendition_ecom_7e1fd6234c604282841a4a5a1bc00d2e_large.png",
    type: "BOOTS",
    name: "ECCO Grainer M",
    price: "3.396.000đ",
    introduce: "ECCO Grainer M là mẫu boots sang trọng với phần da tự nhiên và lớp lót giữ ấm, lý tưởng cho thời tiết se lạnh. Với phom dáng cổ điển kết hợp phong cách hiện đại, bạn sẽ luôn tự tin trong các dịp đi làm hay gặp gỡ."
  },
  {
    id: 8,
    img: "https://product.hstatic.net/1000143422/product/214714-02112-m_rendition_ecom_73380d8abca2432fb586bc09859f90e4_large.png",
    type: "BOOTS",
    name: "ECCO Grainer M",
    price: "3.396.000đ",
    introduce: "Phiên bản ECCO Grainer này mang kiểu dáng nam tính và bền bỉ, thích hợp với trang phục thu đông và thời trang smart casual. Phần đế chắc chắn giúp tăng độ ổn định khi di chuyển nhiều."
  },
  {
    id: 9,
    img: "https://product.hstatic.net/1000143422/product/512804-01053-m_rendition_ecom_1abc4f54b96b4edf8efe3e8cb62edefa_large.png",
    type: "BOOTS",
    name: "ECCO Citytray",
    price: "3.195.000đ",
    introduce: "ECCO Citytray mang đến sự lịch lãm vượt thời gian với kiểu dáng tinh tế và da cao cấp. Boot hoàn hảo cho môi trường văn phòng hoặc các dịp trang trọng, tạo điểm nhấn mạnh mẽ cho phong cách quý ông."
  },
  {
    id: 10,
    img: "https://product.hstatic.net/1000143422/product/512804-01001-m_rendition_ecom_f533681cea344dfcb565c3b69fcd794e_large.png",
    type: "BOOTS",
    name: "ECCO Citytray M",
    price: "5.112.000đ",
    introduce: "Phiên bản M của ECCO Citytray sở hữu thiết kế tinh xảo hơn với lớp da mềm mại và form dáng ôm gọn. Là lựa chọn số một cho doanh nhân yêu thích sự đẳng cấp và lịch lãm trong từng bước đi."
  },
  {
    id: 11,
    img: "https://product.hstatic.net/1000143422/product/510224-02482-m_rendition_ecom_f333bde16e714a77bdced7224dc42463_large.png",
    type: "BOOTS",
    name: "ECCO Turn M",
    price: "3.295.000đ",
    introduce: "ECCO Turn M được gia công từ chất liệu da thật, bền đẹp và mang tính ứng dụng cao. Boot phù hợp cho cả thời tiết lạnh và outfit công sở, mang lại sự thoải mái mà vẫn giữ vững tính thẩm mỹ."
  },
  {
    id: 12,
    img: "https://product.hstatic.net/1000143422/product/525694-01482-m_rendition_ecom_4af304eb5255438c94df22dd33622caa_large.png",
    type: "BOOTS",
    name: "ECCO Metropole London M",
    price: "7.190.000đ",
    introduce: "ECCO Metropole London M là dòng boots cao cấp đại diện cho phong cách quý ông nước Anh. Với đường nét thiết kế tinh tế, chất da thượng hạng và độ hoàn thiện xuất sắc, đây là biểu tượng của sự thành công."
  },
  {
    id: 13,
    img: "https://laforce.vn/wp-content/uploads/2017/12/giay-luoi-nam-hang-hieu-GNLA8878-102-D.jpg",
    type: "GIÀY TÂY",
    name: "Penny Loafer",
    price: "1.750.000đ",
    introduce: "Penny Loafer là giày lười truyền thống mang dáng vẻ thanh lịch và tiện dụng. Thích hợp với phong cách công sở, giày giúp bạn di chuyển linh hoạt mà vẫn giữ được vẻ ngoài chỉn chu."
  },
  {
    id: 14,
    img: "https://laforce.vn/wp-content/uploads/2024/09/giay-da-nam-cao-cap-GNLA12-601-D.jpg",
    type: "GIÀY TÂY",
    name: "Derby nam đế Chunky",
    price: "2.100.000đ",
    introduce: "Derby đế chunky mang đến vẻ ngoài phá cách, đầy cá tính nhưng vẫn giữ được form cổ điển. Giày giúp tăng chiều cao tự nhiên và là điểm nhấn thời trang trong các outfit nam hiện đại."
  },
  {
    id: 15,
    img: "https://laforce.vn/wp-content/uploads/2019/01/giay-luoi-cong-so-nam-GNLAJD6576-107-D.jpg",
    type: "GIÀY TÂY",
    name: "Cap Top Derby da bóng",
    price: "1.850.000đ",
    introduce: "Cap Top Derby da bóng mang phong cách lịch lãm, nổi bật khi tham gia tiệc tối hoặc sự kiện quan trọng. Thiết kế mũi cap-toe tạo điểm nhấn cổ điển, kết hợp cùng độ sáng bóng giúp tăng sự sang trọng."
  },
  {
    id: 16,
    img: "https://laforce.vn/wp-content/uploads/2025/06/giay-da-buoc-day-van-noi-GNLA16-72025-D-5.jpg",
    type: "GIÀY TÂY",
    name: "Oxford vân hạt",
    price: "2.200.000đ",
    introduce: "Giày Oxford vân hạt gây ấn tượng với bề mặt da có họa tiết nổi tinh tế, phù hợp phong cách cổ điển. Hoàn hảo để phối với suit hoặc sơ mi trong các dịp gặp gỡ, sự kiện chuyên nghiệp."
  },
  {
    id: 17,
    img: "https://laforce.vn/wp-content/uploads/2016/01/giay-da-nam-GNLAA176-R8-V.jpg",
    type: "GIÀY TÂY",
    name: "Spectator Oxford da bò",
    price: "",
    introduce: "Spectator Oxford kết hợp giữa da bò nguyên tấm và thiết kế pha màu cổ điển, tạo nên sự độc đáo riêng biệt. Giày đặc biệt hợp với người yêu thích vintage hoặc phong cách hoài cổ."
  },
  {
    id: 18,
    img: "https://laforce.vn/wp-content/uploads/2022/12/giay-tay-nam-cao-cap-GNLAAZ65-1-D.jpg",
    type: "GIÀY TÂY",
    name: "Chukka Boot",
    price: "2.350.000đ",
    introduce: "Chukka Boot cổ thấp mang tính linh hoạt cao, dễ kết hợp cùng quần jeans, chinos hoặc đồ công sở. Với phần da mềm và thiết kế ôm chân vừa phải, đây là sản phẩm giúp bạn nổi bật mọi lúc mọi nơi."
  }
];

 /* Dán lại mảng product_list ở đây */;
        
        const product = products.find(p => p.id === productId);
        if (product) {
            document.getElementById('product-image').src = product.img;
            document.getElementById('product-name').textContent = product.name;
            document.getElementById('product-description').textContent = product.introduce
            document.getElementById('product-type').textContent = `Phân loại: ${product.type}`;
            document.getElementById('product-price').textContent = `Giá: ${product.price}`;
        }

        document.getElementById('add-to-cart-btn').addEventListener('click', function () {
            if (localStorage.length < 2) {
                alert("Bạn Cần Đăng Nhập Trước Khi Thêm Sản Phẩm")
                window.location.href = "TAIKHOAN.html"
            } else {
                alert("Đã Thêm Vào Giỏ Hàng")
            }
        });

        const relatedContainer = document.getElementById('related-list');
        const related = products.filter(p => p.type === product.type && p.id !== product.id).slice(0, 3);
        for (let r of related) {
            const card = document.createElement('a');
            card.href = `TRANGCHITIET.html?id=${r.id}`;
            card.className = 'related-card';
            card.innerHTML = `
                <img src="${r.img}" alt="${r.name}">
                <h4>${r.name}</h4>
                <p>${r.price}</p>
            `;
            relatedContainer.appendChild(card);
        }