const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">' +
    '<rect width="400" height="300" fill="#f0f0f0"/>' +
    '<text x="200" y="158" font-family="Arial, sans-serif" font-size="20" fill="#999" text-anchor="middle">No image</text>' +
    '</svg>';

export const PLACEHOLDER_IMG = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;

// Dùng cho onError của <img>. Chỉ thay ảnh một lần: React vẫn giữ handler sau khi
// gán `e.target.onerror = null`, nên nếu ảnh thay thế cũng lỗi sẽ lặp vô hạn.
export const handleImageError = (e) => {
    const img = e.currentTarget;
    if (img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = 'true';
    img.src = PLACEHOLDER_IMG;
};
