// --- FAKE DATABASE (db.js) ---

// Lưu ý: Trong một dự án thực tế, dữ liệu này sẽ đến từ một API hoặc cơ sở dữ liệu thật.
const postsDB = [
    {
        id: 1,
        title: "Chia Sẻ Khóa Học Trên Google Drive Miễn Phí",
        author: "KhoKhoaHoc.org",
        date: "2025-06-15", // Định dạng YYYY-MM-DD để dễ xử lý
        excerpt: "Trong thời đại công nghệ số, việc học online đã trở nên phổ biến và có thể tiếp cận được mọi lúc mọi nơi...",
        image: "https://khokhoahoc.org/wp-content/uploads/2024/01/chia-se-khoa-hoc-google-drive-mien-phi-768x432.jpg",
        category: "Chia sẻ",
        content: `
            <p><strong>Chào các bạn,</strong> hôm nay Kho Khoá Học sẽ chia sẻ cho các bạn một số khoá học hay mà chúng tôi đã sưu tầm được. Tất cả các khoá học này đều được lưu trữ trên Google Drive, giúp bạn dễ dàng truy cập và tải về.</p>
            <img class="post-image" src="https://khokhoahoc.org/wp-content/uploads/2024/01/chia-se-khoa-hoc-google-drive-mien-phi-768x432.jpg" alt="Chia sẻ khóa học miễn phí qua Google Drive">
            <h2>Giới thiệu về các khóa học</h2>
            <p>Nội dung của các khóa học rất đa dạng, bao gồm nhiều lĩnh vực khác nhau như lập trình, marketing, thiết kế đồ họa, ngoại ngữ, và nhiều hơn nữa. Chúng tôi đã tổng hợp từ nhiều nguồn uy tín để đảm bảo chất lượng nội dung.</p>
            <p>Với bộ tài liệu này, bạn có thể tự học và nâng cao kiến thức của mình một cách linh hoạt và hoàn toàn miễn phí. Hy vọng rằng nó sẽ giúp ích cho con đường phát triển sự nghiệp của bạn.</p>
            <h2>Làm thế nào để truy cập?</h2>
            <p>Để nhận được link tải, các bạn vui lòng thực hiện theo các bước hướng dẫn bên dưới. Việc này giúp chúng tôi có thêm động lực để tiếp tục chia sẻ những tài liệu hữu ích khác trong tương lai.</p>
            <div class="download-button-container">
                <a href="#" class="download-button" target="_blank">
                    <i class="fa-solid fa-cloud-arrow-down"></i>
                    NHẤN VÀO ĐÂY ĐỂ TẢI KHÓA HỌC
                </a>
            </div>
            <h2>Lưu ý quan trọng</h2>
            <p>Vì các khóa học được chia sẻ miễn phí, vui lòng không sử dụng cho mục đích thương mại. Hãy tôn trọng công sức của tác giả và những người đã chia sẻ. Chúc các bạn học tập tốt!</p>
        `
    },
    {
        id: 2,
        title: "Khám phá Study4 – Nơi học Tiếng Anh uy tín nhất",
        author: "KhoKhoaHoc.org",
        date: "2025-06-14",
        excerpt: "Bạn đã bao giờ tự hỏi rằng liệu có một nơi nào đó đủ dùng nghĩa là 'tất cả trong một' cho việc học Tiếng Anh của mình chưa...",
        image: "https://khokhoahoc.org/wp-content/uploads/2024/04/kham-pha-study4-768x432.png",
        category: "Ngoại ngữ",
        content: `
            <h2>Nội dung chi tiết về Study4</h2>
            <p>Đây là nội dung chi tiết của bài viết về Study4. Bạn có thể thay đổi nội dung này cho phù hợp.</p>
            <img class="post-image" src="https://khokhoahoc.org/wp-content/uploads/2024/04/kham-pha-study4-768x432.png" alt="Study4">
        `
    },
    {
        id: 3,
        title: "Lập trình từ A-Z cho người mới bắt đầu",
        author: "KhoKhoaHoc.org",
        date: "2025-06-12",
        excerpt: "Việc biết lập trình trở thành cần thiết đối với bất kỳ ai trong lĩnh vực công nghệ. Khóa học này sẽ dẫn dắt bạn từ những bước đầu tiên...",
        image: "https://khokhoahoc.org/wp-content/uploads/2024/01/lap-trinh-tu-a-z-cho-nguoi-moi-bat-dau-768x432.jpg",
        category: "Lập trình",
        content: `
            <h2>Nội dung chi tiết về Lập trình từ A-Z</h2>
            <p>Đây là nội dung chi tiết của bài viết về Lập trình từ A-Z. Bạn có thể thay đổi nội dung này cho phù hợp.</p>
            <img class="post-image" src="https://khokhoahoc.org/wp-content/uploads/2024/01/lap-trinh-tu-a-z-cho-nguoi-moi-bat-dau-768x432.jpg" alt="Lập trình">
        `
    },
    {
        id: 4,
        title: "Hướng dẫn tạo quảng cáo Google Ads trong 10s",
        author: "KhoKhoaHoc.org",
        date: "2025-06-10",
        excerpt: "Trong thế giới ngày càng số hóa, các doanh nghiệp và cá nhân đều nhận thức được tầm quan trọng của quảng cáo trực tuyến...",
        image: "https://khokhoahoc.org/wp-content/uploads/2024/01/huong-dan-tao-quang-cao-google-ads-trong-10s-768x432.jpg",
        category: "Marketing",
        content: `
            <h2>Nội dung chi tiết về Google Ads</h2>
            <p>Đây là nội dung chi tiết của bài viết về Google Ads. Bạn có thể thay đổi nội dung này cho phù hợp.</p>
            <img class="post-image" src="https://khokhoahoc.org/wp-content/uploads/2024/01/huong-dan-tao-quang-cao-google-ads-trong-10s-768x432.jpg" alt="Google Ads">
        `
    }
];