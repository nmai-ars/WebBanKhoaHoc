// --- DATABASE MÔ PHỎNG ---
const courses = [
    // --- Frontend ---
    {
        id: 1, title: "HTML & CSS cơ bản", category: "Frontend", level: "Cơ bản", 
        price: "500.000đ", originalPrice: "750.000đ", students: 1205, rating: 5.0,
        instructor: "Đội ngũ TechEDU",
        image: "hinhanh/htmlcss_basic.png", 
        roadmapVideo: "video/htmlcss_basic.mp4",
        description: "Khóa học HTML & CSS Cơ bản cung cấp nền tảng vững chắc về thiết kế giao diện web, giúp học viên làm chủ cách xây dựng cấu trúc và trình bày nội dung trang web một cách chuyên nghiệp.",
        goals: '<p>Khóa học HTML & CSS từ Cơ bản tới Ứng dụng là khóa học cung cấp trọn vẹn kiến thức nền tảng về thiết kế giao diện web bằng ngôn ngữ HTML và CSS. Mục tiêu là giúp học viên hiểu rõ cấu trúc của một trang web, biết cách xây dựng giao diện trực quan, bố cục hợp lý, và tạo ra các trang web chuẩn responsive (hiển thị tốt trên mọi thiết bị).<br><br>Khóa học phù hợp với người mới bắt đầu chưa từng học lập trình web, người mất gốc, hoặc học viên muốn định hướng theo ngành thiết kế giao diện, lập trình frontend. Sau khóa học, học viên sẽ nắm vững cách viết mã HTML, sử dụng CSS để định dạng, quản lý layout, màu sắc, phông chữ, hiệu ứng cơ bản, và tự tay xây dựng được website cá nhân hoàn chỉnh.</p>',
        curriculum: [
        {
            lesson: "Phần 1: Làm quen với HTML5",
            lectures: ["Bài 1.1: Giới thiệu về HTML5", "Bài 1.2: Các thẻ HTML thông dụng", "Bài 1.3: Semantic HTML"]
        },
        {
            lesson: "Phần 2: CSS3 và thiết kế bố cục",
            lectures: ["Bài 2.1: Giới thiệu về CSS3", "Bài 2.2: Flexbox và Grid Layout"]
        },
        {
            lesson: "Phần 3: Responsive Design và thực hành",
            lectures: ["Bài 3.1: Mảng và các phương thức xử lý", "Bài 3.2: Đối tượng trong JavaScript"]
        },
        {
            lesson: "Phần 4: Hiệu ứng CSS và Dự án thực hành",
            lectures: ["Bài 4.1: Hiệu ứng với CSS3", "Bài 4.2: Pseudo-classes và trạng thái", "Bài 4.3: Tổng hợp và Thực hành mini project"]
        }
    ],
        requirements: ["Máy tính cá nhân", "Trình duyệt web", "Không yêu cầu kinh nghiệm"],
        benefits: ["Tự tay xây dựng được website tĩnh", "Nền tảng vững chắc để học JavaScript", "Hiểu cấu trúc của một trang web"],
        reviews: [{ name: "An Nguyễn", comment: "Khóa học rất chi tiết, dễ hiểu." }, { name: "Bảo Trần", comment: "Kiến thức nền tảng được hệ thống rất tốt." }],
        comments: [{ author: "Bình An", date: "10/06/2025", text: "Cho em hỏi bài 5 có cần code theo không ạ?" }, { author: "Admin", date: "11/06/2025", text: "Chào em, em nên code theo để hiểu rõ hơn nhé!" }],
        lectures: 10,
        startDate: "15/07/2025",
        schedule: "Thứ 3-5-7 (19:00 - 21:00)"
    },

    {
        id: 2, title: "JavaScript từ Zero đến Hero", category: "Frontend", level: "Cơ bản", 
        price: "1.200.000đ", originalPrice: "1.500.000đ", students: 2580, rating: 4.8,
        instructor: "Đội ngũ TechEDU",
        image: "hinhanh/javascript.png",
        roadmapVideo: "video/javascript.mp4",
        description: "Làm chủ ngôn ngữ lập trình JavaScript, từ các khái niệm cơ bản đến các tính năng nâng cao như ES6+, lập trình bất đồng bộ.",
        goals: '<p>Khóa học JavaScript từ Zero đến Hero là khóa học cung cấp trọn vẹn kiến thức về ngôn ngữ lập trình JavaScript – ngôn ngữ cốt lõi của phát triển web hiện đại. Mục tiêu của khóa học là giúp học viên xây dựng tư duy lập trình, nắm vững cú pháp, kỹ thuật xử lý logic, thao tác với DOM, và làm nền tảng để tiếp cận các framework hiện đại như React, Vue hoặc Angular.<br><br>Khóa học phù hợp với người mới bắt đầu chưa từng học lập trình, người mất gốc, hoặc học viên chưa có tư duy logic vững, mong muốn làm chủ JavaScript để phát triển website tương tác và hướng tới lập trình front-end chuyên nghiệp. JavaScript, từ các khái niệm cơ bản đến các tính năng nâng cao như ES6+, lập trình bất đồng bộ.</p>',
        curriculum: [
        {
            lesson: "Phần 1: Bắt đầu với JavaScript",
            lectures: ["Bài 1.1: Giới thiệu về JavaScript và cú pháp cơ bản", "Bài 1.2: Biến, kiểu dữ liệu và toán tử"]
        },
        {
            lesson: "Phần 2: Cấu trúc điều khiển và Hàm",
            lectures: ["Bài 2.1: Câu lệnh điều kiện và vòng lặp", "Bài 2.2: Hàm, phạm vi biến và hoisting"]
        },
        {
            lesson: "Phần 3: Kiểu dữ liệu phức tạp",
            lectures: ["Bài 3.1: Mảng và các phương thức xử lý", "Bài 3.2: Đối tượng trong JavaScript"]
        },
        {
            lesson: "Phần 4: Tương tác với trang web",
            lectures: ["Bài 4.1: Làm việc với DOM – Truy cập và thao tác phần tử HTML", "Bài 4.2: Xử lý sự kiện và thao tác với form"]
        },
        {
            lesson: "Phần 5: JavaScript hiện đại & bất đồng bộ",
            lectures: ["Bài 5.1: ES6 – Cú pháp hiện đại và quản lý dữ liệu với JSON", "Bài 5.2: Xử lý bất đồng bộ với Callback, Promise", "Async/Await"]
        },
        {
            lesson: "Phần 6: Đồ án cuối khóa",
            lectures: ["Bài 6.1: Dự án cuối khóa – Xây dựng ứng dụng To-Do List hoàn chỉnh"]
        }
    ],
        requirements: ["Kiến thức cơ bản về HTML/CSS"], benefits: ["Tạo tương tác cho website", "Nền tảng để học các framework khác", "Xây dựng ứng dụng web đơn giản"],
        reviews: [{ name: "Chi Phạm", comment: "Khóa học hay nhất về JS mình từng học." }],
        comments: [],
        lectures: 11,
        startDate: "20/07/2025",
        schedule: "Thứ 2-4-6 (20:00 - 22:00)"
    },
    {
        id: 3, title: "ReactJS căn bản & nâng cao", category: "Frontend", level: "Nâng cao", 
        price: "2.500.000đ", originalPrice: "4.800.000đ", students: 1890, rating: 4.9,
        instructor: "Đội ngũ 28Tech",
        image: "hinhanh/reactJS.png",
        roadmapVideo: "video/reactJS.mp4",
        description: "Xây dựng các ứng dụng web đơn trang (SPA) hiện đại, mạnh mẽ với thư viện ReactJS, thư viện Frontend phổ biến nhất hiện nay.",
        goals: '<p>Khóa học ReactJS từ Cơ bản đến Nâng Cao là chương trình đào tạo toàn diện giúp học viên làm chủ thư viện React – công nghệ hàng đầu trong phát triển giao diện web hiện đại. Khóa học tập trung xây dựng tư duy thành phần (component-based), khả năng quản lý trạng thái và tổ chức mã nguồn tối ưu để xây dựng các ứng dụng web tương tác, thân thiện với người dùng.<br><br>Thông qua lộ trình 3 phần từ nền tảng đến thực chiến, học viên sẽ thành thạo JSX, quản lý state với hook, sử dụng router để tạo ứng dụng nhiều trang, chia sẻ dữ liệu toàn cục với Context API, và kết hợp gọi API để phát triển sản phẩm hoàn chỉnh.</p>',
        curriculum: [
        {
            lesson: "Phần 1: Làm quen với React & JSX",
            lectures: ["Bài 1.1: Giới thiệu về ReactJS & Tư duy Component", "Bài 1.2: Thiết lập môi trường với Vite hoặc CRA", "Bài 1.3: JSX và cách viết HTML trong JS", "Bài 1.4: Component cơ bản – Props và hiển thị dữ liệu"]
        },
        {
            lesson: "Phần 2: Quản lý trạng thái và tương tác người dùng",
            lectures: ["Bài 2.1: State trong React & xử lý sự kiện", "Bài 2.2: Conditional Rendering & List Rendering", "Bài 2.3: Form và binding dữ liệu người dùng", "Bài 2.4: useEffect & vòng đời component"]
        },
        {
            lesson: "Phần 3: Dự án nâng cao & quản lý ứng dụng",
            lectures: ["Bài 3.1: React Router – điều hướng giữa các trang", "Bài 3.2: Context API – quản lý state toàn cục", "Bài 3.1: Custom Hook – tái sử dụng logic"]
        },
        {
            lesson: "Phần 4: Đồ án cuối khóa",
            lectures: ["Bài 4.1: Dự án cuối khóa – Xây dựng ứng dụng thực tế"]
        }
    ],
        requirements: ["Kiến thức vững về HTML, CSS, và JavaScript", "Có máy tính cá nhân", "Tư duy logic và khả năng đọc tài liệu tiếng Anh"], benefits: ["Xây dựng được các ứng dụng SPA chuyên nghiệp", "Cơ hội việc làm rộng mở"],
        reviews: [{ name: "Dũng Lê", comment: "Khóa học xứng đáng từng đồng." }, {name: "Ngọc Mai", comment: "Khoá học này giúp mình rất nhiều trong việc học lập trình"}],
        comments: [{ author: "Bình An", date: "10/06/2025", text: "Cho em hỏi bài 5 có cần code theo không ạ?" }, { author: "Admin", date: "11/06/2025", text: "Chào em, em nên code theo để hiểu rõ hơn nhé!" }],
        lectures: 11,
        startDate: "01/08/2025",
        schedule: "Thứ 2-4-6 (19:00 - 21:00)"
    },

    {
        id: 4, title: "Node.js + Express", category: "Backend", level: "Cơ bản", 
        price: "1.800.000đ", originalPrice: "2.200.000đ", students: 1350, rating: 4.7,
        instructor: "Chuyên gia Backend",
        image: "hinhanh/node_express.jpg",
        roadmapVideo: "video/N_E_JS.mp4",
        description: "Học cách xây dựng backend và API mạnh mẽ sử dụng Node.js và framework Express, nền tảng cho các ứng dụng web hiện đại.",
        goals: '<p>Khóa học Node.js + Express từ Cơ bản đến Nâng cao cung cấp lộ trình học toàn diện giúp học viên xây dựng thành thạo các ứng dụng web phía backend bằng nền tảng Node.js. Khóa học tập trung phát triển kỹ năng xử lý HTTP request, tạo RESTful API, kết nối cơ sở dữ liệu và triển khai ứng dụng thực tế.<br><br>Thông qua 5 phần học từ nền tảng đến triển khai, học viên sẽ nắm vững cách hoạt động của Node.js, cách xây dựng server với Express, quản lý dữ liệu qua MongoDB, bảo mật API bằng JWT, và tổ chức cấu trúc dự án chuyên nghiệp theo mô hình MVC. Cuối khóa, học viên có thể tự tin xây dựng và triển khai ứng dụng backend hoàn chỉnh.</p>',
        curriculum: [
        {
            lesson: "Phần 1: Làm quen với Node.js",
            lectures: ["Bài 1.1: Giới thiệu về Node.js – Mô hình bất đồng bộ và sự kiện", "Bài 1.2: Cài đặt Node.js và sử dụng npm, npx", "Bài 1.3: Viết chương trình Node.js đầu tiên – Sử dụng module, export/import"]
        },
        {
            lesson: "Phần 2: Xây dựng Server với Express",
            lectures: ["Bài 2.1: Cài đặt và tạo server với Express.js", "Bài 2.2: Định tuyến (routing) cơ bản – GET, POST, PUT, DELETE", "Bài 2.3: Middleware trong Express – Xử lý yêu cầu và phản hồi"]
        },
        {
            lesson: "Phần 3: Làm việc với dữ liệu và REST API",
            lectures: ["Bài 3.1: Xử lý dữ liệu JSON – Gửi và nhận dữ liệu", "Bài 3.2: Tạo RESTful API cơ bản – GET all, GET by ID, POST", "Bài 3.3: Kết nối với cơ sở dữ liệu MongoDB bằng Mongoose"]
        },
        {
            lesson: "Phần 4: Xác thực, bảo mật & tổ chức dự án",
            lectures: ["Bài 4.1: Xác thực người dùng với JWT", "Bài 4.2: Bảo mật API với middleware (auth, error handler)", "Bài 4.3: Tổ chức cấu trúc thư mục chuyên nghiệp (MVC / service layers)"]
        },
        {
            lesson: "Phần 5: Dự án thực tế & triển khai",
            lectures: ["Bài 5.1: Dự án: Xây dựng API quản lý người dùng, sản phẩm hoặc bài viết", "Bài 5.2: Triển khai ứng dụng lên Render / Vercel / Railway", "Bài 5.3: Cấu hình .env, xử lý lỗi, log, và các mẹo tối ưu hiệu năng"]
        }
    ],
        requirements: ["Kiến thức cơ bản về JavaScript", "Biết sử dụng HTML/CSS cơ bản", "Đã cài đặt môi trường phát triển cơ bản"], benefits: ["Xây dựng được server-side applications", "Hiểu về môi trường runtime của JavaScript phía server"],
        reviews: [{ name: "Hà Nguyễn", comment: "Giảng viên giải thích rất cặn kẽ." }],
        comments: [{ author: "Bình An", date: "10/06/2025", text: "Cho em hỏi bài 5 có cần code theo không ạ?" }, { author: "Admin", date: "11/06/2025", text: "Chào em, em nên code theo để hiểu rõ hơn nhé!" }],
        lectures: 15,
        startDate: "18/07/2025",
        schedule: "Thứ 3-5-7 (20:00 - 22:00)"
    },
    {
        id: 5, title: "RESTful API", category: "Backend", level: "Nâng cao", 
        price: "2.000.000đ", originalPrice: "2.500.000đ", students: 980, rating: 4.8,
        image: "hinhanh/restfulAPI.png",
        roadmapVideo: "video/API.mp4",
        description: "Thiết kế và xây dựng các RESTful API chuẩn mực, bảo mật và hiệu quả.",
        goals: '<p>hóa học RESTful API cung cấp kiến thức toàn diện và thực tế về cách thiết kế, xây dựng, tổ chức và tiêu chuẩn hóa các giao tiếp dữ liệu giữa client và server thông qua mô hình REST. Học viên sẽ hiểu rõ nguyên lý hoạt động của REST, cách tổ chức tài nguyên, phân quyền, xử lý lỗi, và xây dựng một API có thể mở rộng và dễ bảo trì.<br><br>Thông qua nhiều ví dụ và dự án thực hành, khóa học giúp học viên nắm vững quy trình phát triển API, từ phân tích yêu cầu, thiết kế endpoint, viết tài liệu API, đến test bằng Postman và triển khai trên môi trường thật.</p>',
        curriculum: [
        {
            lesson: "Phần 1: Tổng quan về API & Kiến trúc REST",
            lectures: ["Bài 1.1: API là gì? Sự khác biệt giữa REST, SOAP và GraphQL", "Bài 1.2: Nguyên lý hoạt động của REST", "Bài 1.3: Client – Server, Stateless, Resource, Uniform Interface"]
        },
        {
            lesson: "Phần 2: HTTP – Nền tảng của REST",
            lectures: ["Bài 2.1: Các phương thức HTTP chuẩn: GET, POST, PUT, DELETE, PATCH", "Bài 2.2: Status Codes phổ biến (200, 201, 204, 400, 401, 404, 500...)", "Bài 2.3: Headers, Body, Query Params, và Path Params"]
        },
        {
            lesson: "Phần 3: Thiết kế tài nguyên & URL chuyên nghiệp",
            lectures: ["Bài 3.1: Quy tắc đặt tên endpoint: danh từ, số nhiều, nhất quán", "Bài 3.2: Thiết kế hệ thống tài nguyên (resources & sub-resources)", "Bài 3.3: Versioning API: URI vs Header versioning"]
        },
        {
            lesson: "Phần 4: Bảo mật, xác thực & giới hạn API",
            lectures: ["Bài 4.1: Xác thực cơ bản (API Key, Token, OAuth2)", "Bài 4.2: Rate Limiting và kiểm soát truy cập (CORS, Role-based)", "Bài 4.3: Best practices để bảo vệ REST API khỏi lỗ hổng"]
        },
        {
            lesson: "Phần 5: Tối ưu và kiểm thử RESTful API",
            lectures: ["Bài 5.1: Caching trong REST API (HTTP Cache, ETag, Cache-Control)", "Bài 5.2: Tài liệu hóa API bằng OpenAPI/Swagger", "Bài 5.3: Kiểm thử API bằng Postman hoặc công cụ tương đương"]
        }
    ],
        requirements: ["Kiến thức về Node.js & Express (hoặc một framework backend khác)"], benefits: ["Kỹ năng thiết yếu cho lập trình viên backend", "Có khả năng tích hợp hệ thống", "Hiểu sâu và có thể thiết kế, phân tích, và đánh giá chất lượng của một RESTful API chuẩn, độc lập với ngôn ngữ lập trình."],
        reviews: ["Kiến thức nền về HTTP & web", "Tư duy logic cơ bản & khả năng đọc tiếng Anh kỹ thuật"],
        comments: [{ author: "Bình An", date: "10/06/2025", text: "Cho em hỏi bài 5 có cần code theo không ạ?" }, { author: "Admin", date: "11/06/2025", text: "Chào em, em nên code theo để hiểu rõ hơn nhé!" }],
        lectures: 15,
        startDate: "10/08/2025",
        schedule: "Online linh hoạt"
    },
    {
        id: 6, title: "Kết nối MongoDB / MySQL", category: "Backend", level: "Nâng cao", 
        price: "2.200.000đ",originalPrice: "2.500.000đ", students: 1120, rating: 4.7,
        image: "hinhanh/Mongodb_MySQL.jpg",
        roadmapVideo: "video/mongo_sql.mp4",
        description:"Học cách xây dựng backend và API mạnh mẽ sử dụng Node.js và framework Express, nền tảng cho các ứng dụng web hiện đại.",
        goals: '<p>Khóa học "Kết nối MongoDB & MySQL" được thiết kế dành cho những ai mong muốn nắm vững kỹ năng làm việc với hai hệ quản trị cơ sở dữ liệu phổ biến nhất hiện nay: MySQL (SQL) và MongoDB (NoSQL). Khóa học sẽ hướng dẫn bạn từ cách thiết lập môi trường, kết nối cơ bản, cho đến thao tác CRUD, quản lý dữ liệu, và tích hợp thực tế vào ứng dụng backend.<br><br>Bạn sẽ học cách sử dụng các thư viện như mysql2, Sequelize, và Mongoose để giao tiếp hiệu quả với cơ sở dữ liệu, đồng thời hiểu rõ sự khác biệt trong tư duy và cách thiết kế dữ liệu giữa SQL và NoSQL.</p>',
        curriculum: [
        {
            lesson: "Phần 1: Tổng quan về MonggoDB & MySQL",
            lectures: ["Bài 1.1: Giới thiệu MongoDB và MySQL – điểm khác biệt chính", "Bài 1.2: Cài đặt MongoDB, MySQL và công cụ quản lý (Mongo Compass, MySQL Workbench)", "Bài 1.3: Kiến trúc Client-Server trong kết nối CSDL", "Bài 1.4: Giới thiệu thư viện kết nối phổ biến (Mongoose, Sequelize, mysql2...)", "Bài 1.5: Tạo CSDL đầu tiên và kết nối thử nghiệm"]
        },
        {
            lesson: "Phần 2: Thao tác CRUD cơ bản với MongoDB & MySQL",
            lectures: ["Bài 2.1: Kết nối đến MongoDB – Thao tác với Mongoose (Create, Read)", "Bài 2.2: Kết nối đến MySQL – Thao tác với MySQL2 / Sequelize (Create, Read)", "Bài 2.3: Update và Delete trong MongoDB – Thực hành qua dự án mini", "Bài 2.4: Update và Delete trong MySQL – Tối ưu câu lệnh SQL", "Bài 2.5: So sánh CRUD giữa MongoDB và MySQL"]
        },
        {
            lesson: "Phần 3: Ứng dụng nâng cao & Bảo mật kết nối",
            lectures: ["Bài 3.1: Sử dụng biến môi trường (.env) để bảo mật thông tin kết nối", "Bài 3.2: Triển khai mô hình MVC thao tác dữ liệu từ CSDL", "Bài 3.3: Liên kết dữ liệu: Join (MySQL) và populate (MongoDB)", "Bài 3.4: Xử lý lỗi kết nối và giới hạn truy cập", "Bài 3.5: Tối ưu hóa truy vấn và quản lý kết nối hiệu quả (pooling)"]
        }
    ],
        requirements: ["Kiến thức về backend", "Hiểu khái niệm cơ bản về cơ sở dữ liệu"], benefits: ["Lựa chọn và sử dụng đúng loại CSDL cho dự án", "Tối ưu hóa truy vấn"],
        reviews: [{ name: "Giang Phạm", comment: "Phần so sánh SQL và NoSQL rất hữu ích." }],
        comments: [{ author: "Bình An", date: "10/06/2025", text: "Cho em hỏi bài 5 có cần code theo không ạ?" }, { author: "Admin", date: "11/06/2025", text: "Chào em, em nên code theo để hiểu rõ hơn nhé!" }],
        lectures: 15,
        startDate: "12/08/2025",
        schedule: "Thứ 2-4 (19:00 - 21:00)"
    },
    {
        id: 7, title: "Git/Github", category: "Tools & DevOps", level: "Cơ bản", 
        price: "400.000đ", originalPrice: "820.000đ", students: 3500, rating: 4.9,
        image: "hinhanh/git_github.webp",
        roadmapVideo: "video/git_github.mp4",
        description: "Sử dụng thành thạo Git và Github để quản lý mã nguồn và làm việc nhóm hiệu quả.",
        goals: "<p>Khóa học Git & GitHub – Cơ bản đến Thực chiến được thiết kế dành cho người mới bắt đầu lập trình hoặc mới tiếp cận với quy trình quản lý mã nguồn. Thông qua khóa học, học viên sẽ được hướng dẫn cách sử dụng Git – công cụ quản lý phiên bản mạnh mẽ – và GitHub – nền tảng lưu trữ mã nguồn hàng đầu hiện nay.<br><br>Khóa học cung cấp kiến thức từ cơ bản đến nâng cao: từ cách khởi tạo một kho mã, thao tác commit, branch, merge… cho đến quy trình làm việc nhóm hiệu quả qua GitHub. Ngoài ra, bạn sẽ được thực hành trực tiếp với dự án thực tế để làm chủ kỹ năng version control chuyên nghiệp.</p>",
        curriculum: [
        {
            lesson: "Phần 1: Làm quen với Git – Hệ thống quản lý phiên bản",
            lectures: ["Bài 1.1: Giới thiệu Git – Tại sao nên dùng Git trong lập trình?", "Bài 1.2: Cài đặt Git và cấu hình môi trường làm việc", "Bài 1.3: Khởi tạo kho Git và làm việc với git init, status, add, commit", "Bài 1.4: eHiểu về lịch sử commit, undo thay đổi, và quản lý snapshot"]
        },
        {
            lesson: "Phần 2: Nhánh (Branch) và Quy trình làm việc nhóm",
            lectures: ["Bài 2.1: Khái niệm Branch và cách tạo / chuyển đổi nhánh (git branch, checkout)", "Bài 2.2: Merge nhánh – giải quyết xung đột khi hợp nhất", "Bài 2.3: Chiến lược làm việc nhóm với Git (Git Flow cơ bản)", "Bài 2.4: Stash – lưu tạm thay đổi và áp dụng lại"]
        },
        {
            lesson: "Phần 3: GitHub – Làm việc online và cộng tác dự án",
            lectures: ["Bài 3.1: Tạo tài khoản GitHub, tạo repository và kết nối từ local", "Bài 3.2:  Push & Pull – đồng bộ mã nguồn giữa Git và GitHub", "Bài 3.3: Clone dự án, tạo Pull Request và review mã nguồn", "Bài 3.4: Quản lý dự án với GitHub Issues, Projects và Wiki"]
        }
    ],
        requirements: ["Hiểu căn bản về lập trình", "Không yêu cầu kinh nghiệm"], benefits: ["Quản lý phiên bản code chuyên nghiệp", "Kỹ năng bắt buộc của mọi lập trình viên", "Thành thạo làm việc nhóm với GitHub", "Tự tin tham gia dự án thực tế & mã nguồn mở"],
        reviews: [{ name: "Ích Trần", comment: "Khóa học phải học cho bất kỳ ai mới bắt đầu." }],
        comments: [{ author: "Bình An", date: "10/06/2025", text: "Cho em hỏi bài 5 có cần code theo không ạ?" }, { author: "Admin", date: "11/06/2025", text: "Chào em, em nên code theo để hiểu rõ hơn nhé!" }],
        lectures: 12,
        startDate: "Mở lớp liên tục",
        schedule: "Online linh hoạt"
    },
    {
        id: 8, title: "Docker cơ bản", category: "Tools & DevOps", level: "Nâng cao", 
        price: "1.500.000đ", originalPrice: "1.800.000đ", students: 800, rating: 4.8,
        image: "hinhanh/docker.png",
        roadmapVideo: "video/docker.mp4",
        description: "Container hóa ứng dụng của bạn với Docker để đảm bảo môi trường phát triển và triển khai nhất quán.",
        goals: '<p>Khóa học Docker Cơ bản – Từ Zero đến DevOps giúp học viên tiếp cận và làm chủ công nghệ container – nền tảng không thể thiếu trong phát triển phần mềm hiện đại. Thông qua các bài học từ cơ bản đến thực hành, học viên sẽ hiểu rõ cách sử dụng Docker để đóng gói, triển khai và quản lý ứng dụng một cách linh hoạt và chuyên nghiệp.<br><br>Khóa học cung cấp kiến thức về container, image, Dockerfile, volume, và Docker Compose, đồng thời hướng dẫn thực hành Docker hóa các ứng dụng thực tế. Đây là bước đệm quan trọng để học viên tiến tới CI/CD, DevOps và triển khai ứng dụng trên môi trường cloud.</p>',
        curriculum: [
        {
            lesson: "Phần 1: Làm quen với Docker",
            lectures: ["Bài 1.1: Docker là gì? Tại sao lại cần Docker?", "Bài 1.2: Cài đặt Docker và Docker Desktop", "Bài 1.3: Cấu trúc và kiến trúc của Docker"]
        },
        {
            lesson: "Phần 2: Làm việc với Container & Image",
            lectures: ["Bài 2.1: Tạo và quản lý Container bằng dòng lệnh", "Bài 2.2: Docker Image và Dockerfile", "Bài 2.3: Push & Pull image từ Docker Hub"]
        },
        {
            lesson: "Phần 3: Ứng dụng thực tế với Docker",
            lectures: ["Bài 3.1: Docker Compose – Quản lý nhiều container", "Bài 3.2: Docker hóa ứng dụng Node.js/PHP đơn giản", "Bài 3.3: Quản lý dữ liệu với Docker Volume & Bind Mounts"]
        }
    ],
        requirements: ["Kiến thức cơ bản về lập trình web và terminal", "Hiểu sơ lược về client-server hoặc mô hình backend/frontend"], benefits: ["Đơn giản hóa quá trình cài đặt và triển khai", "Tạo môi trường độc lập cho ứng dụng"],
        reviews: [{ name: "Ích Trần", comment: "Khóa học phải học cho bất kỳ ai mới bắt đầu." }],
        comments: [{ author: "Bình An", date: "10/06/2025", text: "Cho em hỏi bài 5 có cần code theo không ạ?" }, { author: "Admin", date: "11/06/2025", text: "Chào em, em nên code theo để hiểu rõ hơn nhé!" }],
        lectures: 9,
        startDate: "25/08/2025",
        schedule: "Thứ 3-5 (20:00 - 22:00)"
    },
    {
        id: 9, title: "CI/CD cho dự án NodeJS", category: "Tools & DevOps", level: "Nâng cao", 
        price: "2.800.000đ", originalPrice: "3.000.000đ", students: 650, rating: 4.9,
        image: "hinhanh/ci_cd.png",
        roadmapVideo: "video/ci_cd.mp4",
        description: "Tự động hóa quy trình xây dựng, kiểm thử và triển khai ứng dụng Node.js với Github Actions.",
        goals: '<p>Khóa học CI/CD cho Dự án Node.js được thiết kế nhằm trang bị cho học viên những kỹ năng thực tiễn trong việc tự động hóa quy trình phát triển phần mềm – từ kiểm tra mã nguồn (CI) đến triển khai ứng dụng (CD). Bằng cách sử dụng các công cụ phổ biến như GitHub Actions, Docker, Docker Hub và các nền tảng như Vercel, Render hoặc Railway, học viên sẽ từng bước xây dựng một pipeline chuyên nghiệp cho ứng dụng Node.js.<br><br>Thông qua 3 phần học và hệ thống bài giảng bài bản, khóa học hướng tới việc giảm thiểu thao tác thủ công, tăng tính ổn định và độ tin cậy khi triển khai, từ đó nâng cao hiệu suất làm việc nhóm và khả năng triển khai sản phẩm thực tế.</p>',
        curriculum: [
        {
            lesson: "Phần 1: Kiến thức nền tảng và chuẩn bị dự án",
            lectures: ["Bài 1.1: Giới thiệu về CI/CD và DevOps", "Bài 1.2: Cấu trúc dự án Node.js & Git cơ bản", "Bài 1.3: Giới thiệu GitHub Actions và khái niệm Pipeline"]
        },
        {
            lesson: "Phần 2: Thiết lập quy trình CI",
            lectures: ["Bài 2.1: Tạo file .github/workflows và cấu hình CI đầu tiên", "Bài 2.2: Thiết lập build & test cho ứng dụng Node.js", "Bài 2.3: Tích hợp badge trạng thái CI vào README"]
        },
        {
            lesson: "Phần 3: Thiết lập quy trình CD – Tự động triển khai",
            lectures: ["Bài 3.1: Triển khai tự động lên Render / Railway / Vercel", "Bài 3.2: CI/CD với Docker & Docker Hub cho Node.js App", "Bài 3.3: Giám sát & rollback khi triển khai lỗi"]
        }
    ],
        requirements: ["Kiến thức về Git/Github và Docker"], benefits: ["Tăng tốc độ phát hành phần mềm", "Giảm thiểu lỗi do con người", "Quy trình làm việc chuyên nghiệp"],
        reviews: [{ name: "Ích Trần", comment: "Khóa học phải học cho bất kỳ ai mới bắt đầu." }],
        comments: [{ author: "Bình An", date: "10/06/2025", text: "Cho em hỏi bài 5 có cần code theo không ạ?" }, { author: "Admin", date: "11/06/2025", text: "Chào em, em nên code theo để hiểu rõ hơn nhé!" }],
        lectures: 9,
        startDate: "05/09/2025",
        schedule: "Online linh hoạt"
    },
];

// --- HÀM TẠO CARD KHÓA HỌC (TÁI SỬ DỤNG) ---
const createCourseCard = (course) => {
    return `
        <a href="course-detail.html?id=${course.id}" class="course-card">
            <img src="${course.image}" alt="${course.title}">
            <div class="course-card-content">
                <h3>${course.title}</h3>
                <p class="description">${(course.description || course.goals).substring(0, 100)}...</p>
                <div class="course-meta">
                    <span class="course-price">${course.price}</span>
                    <span class="course-rating">
                        ${'★'.repeat(Math.floor(course.rating))}${'☆'.repeat(5 - Math.floor(course.rating))}
                        (${course.students.toLocaleString('vi-VN')})
                    </span>
                </div>
            </div>
        </a>
    `;
};


// --- LOGIC CHUNG ---
document.addEventListener('DOMContentLoaded', () => {

    // --- LOGIC CHO CAROUSEL (chỉ chạy trên trang course.html) ---
    const carouselContainer = document.querySelector('.carousel-container');
    if (carouselContainer) {
        let slideIndex = 1;
        let slideInterval;
        const slides = document.querySelectorAll(".carousel-slide");
        const prevBtn = document.querySelector('.carousel-prev');
        const nextBtn = document.querySelector('.carousel-next');

        const showSlides = (n) => {
            if (slides.length === 0) return;
            if (n > slides.length) { slideIndex = 1 }
            if (n < 1) { slideIndex = slides.length }
            slides.forEach(slide => slide.style.display = "none");
            slides[slideIndex - 1].style.display = "block";
        };

        const plusSlides = (n) => { showSlides(slideIndex += n); };
        const autoSlide = () => { plusSlides(1); };
        const resetInterval = () => {
            clearInterval(slideInterval);
            slideInterval = setInterval(autoSlide, 5000);
        };

        if (prevBtn && nextBtn) {
            prevBtn.addEventListener('click', () => { plusSlides(-1); resetInterval(); });
            nextBtn.addEventListener('click', () => { plusSlides(1); resetInterval(); });
        }
        
        if (slides.length > 0) {
            showSlides(slideIndex);
            resetInterval();
        }
    }

    // --- LOGIC CHO TRANG DANH SÁCH KHÓA HỌC (course.html) ---
    if (document.getElementById('courses-container')) {
        const searchInput = document.getElementById('search-input');
        const levelFilter = document.getElementById('level-filter');
        const categoryList = document.getElementById('category-list');
        const coursesContainer = document.getElementById('courses-container');
        let selectedCategory = 'all';

        const renderCourses = (filteredCourses) => {
            coursesContainer.innerHTML = '';
            if (filteredCourses.length === 0) {
                coursesContainer.innerHTML = '<p class="no-results">Không tìm thấy khóa học nào phù hợp.</p>';
                return;
            }
            const groupedCourses = filteredCourses.reduce((acc, course) => {
                (acc[course.category] = acc[course.category] || []).push(course);
                return acc;
            }, {});

            const categoryOrder = ["Frontend", "Backend", "Tools & DevOps"];
            const sortedCategories = Object.keys(groupedCourses).sort((a, b) => {
                const indexA = categoryOrder.indexOf(a);
                const indexB = categoryOrder.indexOf(b);
                if (indexA === -1) return 1; if (indexB === -1) return -1;
                return indexA - indexB;
            });

            for (const category of sortedCategories) {
                const categoryTitle = `<h2><i class="fas fa-code"></i> ${category}</h2>`;
                const courseCards = groupedCourses[category].map(createCourseCard).join('');
                const sectionHtml = categoryTitle + '<div class="course-grid">' + courseCards + '</div>';
                coursesContainer.innerHTML += sectionHtml;
            }
        };

        const filterAndRender = () => {
            const searchTerm = searchInput.value.toLowerCase();
            const selectedLevel = levelFilter.value.toLowerCase();
            const filtered = courses.filter(course => {
                const matchesCategory = (selectedCategory === 'all') || (course.category === selectedCategory);
                const matchesSearch = course.title.toLowerCase().includes(searchTerm);
                const matchesLevel = (selectedLevel === 'all') || (course.level.toLowerCase() === selectedLevel);
                return matchesCategory && matchesSearch && matchesLevel;
            });
            renderCourses(filtered);
        };

        categoryList.addEventListener('click', (e) => {
            const header = e.target.closest('.item-header');
            if (!header) return;
            const currentItem = header.parentElement;
            document.querySelector('#category-list .sidebar-item.active')?.classList.remove('active');
            currentItem.classList.add('active');
            selectedCategory = currentItem.dataset.category;
            filterAndRender();
        });

        searchInput.addEventListener('input', filterAndRender);
        levelFilter.addEventListener('change', filterAndRender);
        filterAndRender();
    }

    // --- LOGIC CHO TRANG CHI TIẾT KHÓA HỌC (course-detail.html) ---
    if (document.querySelector('.course-detail-layout')) {
    const urlParams = new URLSearchParams(window.location.search);
    const courseId = parseInt(urlParams.get('id'));
    const course = courses.find(c => c.id === courseId);

    if (course) {
        // --- BẮT ĐẦU: ĐOẠN MÃ MỚI ĐỂ THÊM VÀO ---
        const heroSection = document.querySelector('.course-hero-section');
        if (heroSection && course.image) {
            // Đặt ảnh của khóa học làm nền cho khu vực hero
            heroSection.style.backgroundImage = `url('${course.image}')`;
        }
        // --- KẾT THÚC: ĐOẠN MÃ MỚI ---

        document.title = course.title;

        // --- Đổ dữ liệu vào phần Hero Section MỚI ---
        document.getElementById('hero-title').textContent = course.title;
        document.getElementById('hero-description').textContent = course.description || course.goals;
        const ratingStars = '★'.repeat(Math.floor(course.rating)) + '☆'.repeat(5 - Math.floor(course.rating));
        document.getElementById('hero-rating').innerHTML = `${ratingStars} ${course.rating} (${course.students.toLocaleString('vi-VN')} đánh giá)`;
        document.getElementById('hero-instructor').innerHTML = `<i class="fas fa-user-tie"></i> ${course.instructor || 'Đang cập nhật'}`;

        // --- Đổ dữ liệu vào Sidebar MỚI (Payment Card) ---
        document.getElementById('payment-card-image').src = course.image;
        document.getElementById('payment-card-image').alt = course.title;
        document.getElementById('payment-card-title-overlay').textContent = course.title;
        document.getElementById('payment-card-price').textContent = course.price;
        if(course.originalPrice){
             document.getElementById('payment-card-original-price').textContent = course.originalPrice;
        }
            
            // Tách lịch học và giờ học
            let scheduleText = course.schedule;
            let timeText = 'Linh hoạt';
            const timeMatch = course.schedule.match(/\(([^)]+)\)/);
            if (timeMatch) {
                timeText = timeMatch[1];
                scheduleText = course.schedule.replace(timeMatch[0], '').trim();
            }

            document.getElementById('info-start-date').textContent = course.startDate;
            document.getElementById('info-schedule').textContent = scheduleText;
            document.getElementById('info-time').textContent = timeText;
            document.getElementById('info-lectures').textContent = `${course.lectures} bài giảng`;
            document.getElementById('info-instructor').textContent = course.instructor || 'Đang cập nhật';
            
            const roadmapVideoContainer = document.querySelector('.roadmap-video-container');
            const roadmapVideoPlayer = document.getElementById('roadmap-video-player');
            const roadmapVideoSource = document.getElementById('roadmap-video-source');

            // Kiểm tra xem các phần tử video có tồn tại và khóa học có video không
            if (roadmapVideoPlayer && roadmapVideoSource && course.roadmapVideo) {
                // Gán đường dẫn file video vào thẻ <source>
                roadmapVideoSource.src = course.roadmapVideo;

                // Yêu cầu trình phát video tải lại nguồn mới
                roadmapVideoPlayer.load();

                // Đảm bảo khu vực chứa video được hiển thị
                roadmapVideoContainer.style.display = 'block'; 
            } else {
                // Nếu không có video, ẩn toàn bộ khu vực chứa video
                if (roadmapVideoContainer) {
                    roadmapVideoContainer.style.display = 'none';
                }
            }

            // --- Đổ dữ liệu vào các phần còn lại ---
            document.getElementById('course-goals').innerHTML = course.goals;
            const curriculumContainer = document.getElementById('course-curriculum');
            curriculumContainer.innerHTML = course.curriculum.map(item => `
                <li class="lesson-item collapsed"> 
                    <div class="lesson-header">
                        <span class="lesson-title"><i class="fas fa-book-open"></i> ${item.lesson}</span>
                        <i class="fas fa-chevron-down lesson-arrow"></i>
                    </div>
                    <ul class="lecture-list">
                        ${item.lectures.map(lecture => `<li><i class="fas fa-play-circle"></i> ${lecture}</li>`).join('')}
                    </ul>
                </li>
            `).join('');

            // Thêm sự kiện click để đóng/mở
            curriculumContainer.addEventListener('click', (e) => {
                const header = e.target.closest('.lesson-header');
                if (header) {
                    const item = header.parentElement;
                    item.classList.toggle('collapsed');
                }
            });
            document.getElementById('course-benefits').innerHTML = course.benefits.map(item => `<li><i class="fas fa-check-circle"></i> ${item}</li>`).join('');
            document.getElementById('course-requirements').innerHTML = course.requirements.map(item => `<li><i class="fas fa-check"></i> ${item}</li>`).join('');

            // --- Xử lý phần Reviews ---
            const reviewsGrid = document.getElementById('course-reviews');
            if (course.reviews && course.reviews.length > 0) {
                reviewsGrid.innerHTML = course.reviews.map(review => `<div class="review-card"><p>"${review.comment}"</p><div class="reviewer">- ${review.name}</div></div>`).join('');
            } else {
                reviewsGrid.innerHTML = "<p>Chưa có đánh giá nào cho khóa học này.</p>";
            }

            // Gán sự kiện cho nút đăng ký
            document.querySelector('.enroll-button').addEventListener('click', () => {
                window.location.href = `payment.html?id=${course.id}`;
            });

            // --- Xử lý phần bình luận ---
            const commentList = document.getElementById('comment-list');
            const commentForm = document.getElementById('comment-form');
            const renderComments = () => {
                commentList.innerHTML = '';
                if (course.comments && course.comments.length > 0) {
                    course.comments.forEach(comment => {
                        const commentElement = document.createElement('div');
                        commentElement.classList.add('comment-item');
                        commentElement.innerHTML = `<div class="comment-header"><strong class="comment-author">${comment.author}</strong><span class="comment-date">${comment.date}</span></div><p class="comment-body">${comment.text}</p>`;
                        commentList.appendChild(commentElement);
                    });
                } else {
                    commentList.innerHTML = '<p>Chưa có bình luận nào. Hãy là người đầu tiên!</p>';
                }
            };

            commentForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const author = document.getElementById('comment-author').value.trim();
                const text = document.getElementById('comment-text').value.trim();
                if (author === '' || text === '') {
                    alert('Vui lòng nhập tên và nội dung bình luận.'); return;
                }
                const newComment = { author, text, date: new Date().toLocaleDateString('vi-VN') };
                if (!course.comments) course.comments = [];
                course.comments.unshift(newComment);
                renderComments();
                commentForm.reset();
            });
            renderComments();

            // --- Logic hiển thị các khóa học khác ---
            const otherCoursesContainer = document.getElementById('other-courses-container');
            const otherCourses = courses.filter(c => c.id !== courseId).slice(0, 4);
            if (otherCourses.length > 0) {
                otherCoursesContainer.innerHTML = otherCourses.map(createCourseCard).join('');
            } else {
                otherCoursesContainer.innerHTML = "<p>Hiện chưa có khóa học nào khác.</p>"
            }

        } else {
            document.querySelector('.container').innerHTML = '<h1>Lỗi: Không tìm thấy khóa học.</h1><a href="course.html">Quay lại danh sách</a>';
        }
    }

    // --- LOGIC CHO TRANG THANH TOÁN (payment.html) ---
    if (document.getElementById('payment-form')) {
        const urlParams = new URLSearchParams(window.location.search);
        const courseId = parseInt(urlParams.get('id'));
        const course = courses.find(c => c.id === courseId);

        const summaryCard = document.getElementById('summary-card');
        const summaryLoading = document.getElementById('summary-loading');
        const paymentFormContainer = document.querySelector('.payment-form-container');

        if (course) {
            document.getElementById('summary-course-image').src = course.image;
            document.getElementById('summary-course-title').textContent = course.title;
            document.getElementById('summary-course-price').textContent = course.price;
            document.getElementById('transfer-content').textContent = `THANH TOAN KHOA HOC ${course.id}`;

            // ================= BẮT ĐẦU PHẦN THÊM VÀO =================
            // Tách lịch học và giờ học để hiển thị riêng, tái sử dụng logic từ trang chi tiết
            let scheduleText = course.schedule;
            let timeText = 'Linh hoạt';
            const timeMatch = course.schedule.match(/\(([^)]+)\)/);
            if (timeMatch) {
                timeText = timeMatch[1];
                scheduleText = course.schedule.replace(timeMatch[0], '').trim();
            }

            // Đổ dữ liệu chi tiết vào tóm tắt đơn hàng
            document.getElementById('summary-start-date').textContent = course.startDate;
            document.getElementById('summary-schedule').textContent = scheduleText;
            document.getElementById('summary-time').textContent = timeText;
            document.getElementById('summary-instructor').textContent = course.instructor || 'Đang cập nhật';
            // ================== KẾT THÚC PHẦN THÊM VÀO ==================

            summaryCard.classList.remove('summary-card-hidden');
            summaryLoading.style.display = 'none';
        } else {
            summaryLoading.textContent = "Lỗi: Không tìm thấy thông tin khóa học.";
            paymentFormContainer.style.display = 'none';
        }

        document.querySelectorAll('input[name="payment-method"]').forEach(radio => {
            radio.addEventListener('change', () => {
                document.querySelectorAll('.payment-details').forEach(detail => detail.classList.add('hidden'));
                const activeDetail = document.getElementById(`${radio.value}-details`);
                if (activeDetail) activeDetail.classList.remove('hidden');
            });
        });

        document.getElementById('payment-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const fullName = document.getElementById('full-name').value;
            alert(`Cảm ơn ${fullName} đã đăng ký khóa học "${course.title}"!\n\n(Đây là mô phỏng, không có thanh toán thực tế nào diễn ra)`);
            window.location.href = 'course.html';
        });
    }
});