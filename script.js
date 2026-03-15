// ⚠️ QUAN TRỌNG: Thay YOUR_AFFILIATE_ID bằng Affiliate ID thực của bạn
const MY_AFFILIATE_ID = '17312070331'; // Thay đổi giá trị này

// Generate affiliate link
document.getElementById('generateBtn').addEventListener('click', async () => {
    const originalLink = document.getElementById('originalLink').value.trim();
    const generateBtn = document.getElementById('generateBtn');
    const resultInput = document.getElementById('affiliateLink');

    // Validation
    if (!originalLink) {
        alert('⚠️ Vui lòng nhập link Shopee!');
        return;
    }

    if (!originalLink.includes('shopee.vn') && !originalLink.includes('shopee.co')) {
        alert('⚠️ Link không hợp lệ! Vui lòng nhập link Shopee.');
        return;
    }

    // Show loading state
    generateBtn.disabled = true;
    generateBtn.innerHTML = '<span>⏳ Đang xử lý...</span>';

    try {
        // Generate affiliate link (chỉ chèn affiliate ID)
        const affiliateLink = generateAffiliateLink(originalLink, MY_AFFILIATE_ID);

        // Display result
        resultInput.value = affiliateLink;
        document.getElementById('result').classList.remove('hidden');
        document.getElementById('copySuccess').classList.add('hidden');

        // Show comparison
        showLinkComparison(originalLink, affiliateLink);

    } catch (error) {
        console.error('Error:', error);
        alert('❌ Có lỗi xảy ra khi tạo link. Vui lòng thử lại!');
    } finally {
        // Reset button
        generateBtn.disabled = false;
        generateBtn.innerHTML = '<span>🚀 Tạo Link Affiliate</span>';
    }
});

// Copy to clipboard
document.getElementById('copyBtn').addEventListener('click', () => {
    const affiliateLink = document.getElementById('affiliateLink');
    affiliateLink.select();
    affiliateLink.setSelectionRange(0, 99999);

    navigator.clipboard.writeText(affiliateLink.value).then(() => {
        const successMsg = document.getElementById('copySuccess');
        successMsg.classList.remove('hidden');

        setTimeout(() => {
            successMsg.classList.add('hidden');
        }, 3000);
    });
});

// Function to generate affiliate link
function generateAffiliateLink(originalLink, affiliateId) {
    try {
        const url = new URL(originalLink);
        url.searchParams.set('af_siteid', affiliateId);
        url.searchParams.set('pid', 'affiliates');
        url.searchParams.set('af_click_lookback', '7d');
        return url.toString();
    } catch (error) {
        const separator = originalLink.includes('?') ? '&' : '?';
        return `${originalLink}${separator}af_siteid=${affiliateId}&pid=affiliates&af_click_lookback=7d`;
    }
}

// Show link comparison
function showLinkComparison(originalLink, affiliateLink) {

}

// Allow Enter key
document.getElementById('originalLink').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        document.getElementById('generateBtn').click();
    }
});
