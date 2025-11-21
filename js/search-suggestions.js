// Khởi tạo Fuse.js cho gợi ý tìm kiếm
const searchInput = document.getElementById('search-text');
const suggestionsContainer = document.createElement('div');
suggestionsContainer.id = 'search-suggestions';
document.getElementById('search-box').appendChild(suggestionsContainer);

const fuseOptions = {
    keys: ['name'],  
    threshold: 0.5, // Nâng lên 0.5 để chấp nhận nhiều kết quả hơn
    distance: 300, // Mở rộng tìm kiếm
    minMatchCharLength: 1, // Giúp chỉ cần nhập 1 ký tự là có thể tìm
    ignoreLocation: true,
    findAllMatches: true, // Kích hoạt tìm tất cả kết quả phù hợp
    useExtendedSearch: true // Hỗ trợ tìm kiếm theo từng từ
};
const fuse = new Fuse(products, fuseOptions);

// Hiển thị gợi ý
function showSuggestions(results) {
    suggestionsContainer.innerHTML = '';
    if (results.length === 0) return;

    const ul = document.createElement('ul');
    results.slice(0, 5).forEach(result => {
        const li = document.createElement('li');
        li.textContent = result.item.name;
        li.addEventListener('click', () => {
            searchInput.value = result.item.name;
            suggestionsContainer.innerHTML = '';
            window.location.href = `ket-qua-tim-kiem.html?q=${encodeURIComponent(result.item.name)}`;
        });
        ul.appendChild(li);
    });
    suggestionsContainer.appendChild(ul);
}

// Debounce cho tìm kiếm gợi ý
let debounceTimer;
searchInput.addEventListener('input', (e) => {
    clearTimeout(debounceTimer);
    const query = e.target.value.trim();
    
    if (query.length < 2) {
        suggestionsContainer.innerHTML = '';
        return;
    }

    debounceTimer = setTimeout(() => {
        const results = fuse.search(query);
        showSuggestions(results);
    }, 200);
});

// Ẩn gợi ý khi click ra ngoài
document.addEventListener('click', (e) => {
    if (!searchInput.contains(e.target)) {
        suggestionsContainer.innerHTML = '';
    }
});