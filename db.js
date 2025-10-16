
document.addEventListener('DOMContentLoaded', function() {
    const gridContainer = document.getElementById('blogs-grid-container');

    // Kiểm tra xem database và container có tồn tại không
    if (!postsDB || !gridContainer) {
        console.error("Không tìm thấy dữ liệu bài viết hoặc container.");
        return;
    }

    // Lặp qua mỗi bài viết trong db và tạo card tương ứng
    postsDB.forEach(post => {
        const card = document.createElement('div');
        card.classList.add('card');

        card.innerHTML = `
            <a href="index.html?id=${post.id}" class="card-link">
                <img src="${post.image}" alt="${post.title}" class="card-image">
                <div class="card-content">
                    <h2 class="card-title">${post.title}</h2>
                    <p class="card-excerpt">${post.excerpt}</p>
                </div>
            </a>
        `;
        
        gridContainer.appendChild(card);
    });
});