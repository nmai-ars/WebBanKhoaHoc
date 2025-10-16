 // Custom Alert Function - Light themed
        function showAlert(title, message) {
            const overlay = document.getElementById('customAlertOverlay');
            const alertTitle = document.getElementById('customAlertTitle');
            const alertMessage = document.getElementById('customAlertMessage');
            const closeButton = document.getElementById('customAlertCloseButton');

            alertTitle.textContent = title;
            alertMessage.textContent = message;
            overlay.classList.add('show');

            closeButton.onclick = () => {
                overlay.classList.remove('show');
            };

            // Close when clicking outside the box
            overlay.onclick = (event) => {
                if (event.target === overlay) {
                    overlay.classList.remove('show');
                }
            };
        }

        document.addEventListener('DOMContentLoaded', () => {
            // Smooth scroll for navigation links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    document.querySelector(this.getAttribute('href')).scrollIntoView({
                        behavior: 'smooth'
                    });
                });
            });

            // Handle main CTA button clicks
            document.getElementById('browseCoursesBtn').addEventListener('click', () => {
                showAlert('Duyệt Khóa học', 'Đang mở trang khóa học trong một tab mới!');
                window.open('course.html'); 
            });

            document.getElementById('exploreCoursesBtn').addEventListener('click', () => {
                showAlert('Khám phá Khóa học', 'Khám phá cuộc phiêu lưu học tập tiếp theo của bạn!');
                document.getElementById('courses').scrollIntoView({ behavior: 'smooth' });
            });

            document.getElementById('searchBar').addEventListener('keypress', function(event) {
                if (event.key === 'Enter') {
                    const searchTerm = this.value.trim();
                    if (searchTerm) {
                        showAlert('Tìm kiếm đã bắt đầu', `Đang tìm kiếm: "${searchTerm}"`);
                        // In a real application, you would redirect or filter content here
                    } else {
                        showAlert('Tìm kiếm trống', 'Vui lòng nhập từ khóa tìm kiếm.');
                    }
                }
            });

            // Handle newsletter signup form submission
            document.querySelector('form').addEventListener('submit', function(event) {
                event.preventDefault(); // Prevent default form submission
                const email = this.querySelector('input[type="email"]').value;
                if (email) {
                    showAlert('Đăng ký thành công!', `Cảm ơn bạn đã đăng ký, ${email}!`);
                    this.reset(); // Clear the form
                } else {
                    showAlert('Đăng ký không thành công', 'Vui lòng nhập địa chỉ email hợp lệ.');
                }
            });
        });