// استبدل الكلمة بين العلامات بمفتاحك الذي حصلت عليه
const API_KEY = '241351e626fa42b0bfd965e5139dbb0e'; 

// دالة لجلب الأخبار من الإنترنت
async function fetchNews() {
    const newsContainer = document.getElementById('news-container');
    newsContainer.innerHTML = '<p>جاري تحميل آخر الأخبار...</p>';

    try {
        // نطلب أخبار عن قطع الكمبيوتر والهاردوير باللغة العربية أو الإنجليزية
        const response = await fetch(`https://newsapi.org/v2/everything?q=PC+Hardware+Components&language=ar&apiKey=${API_KEY}`);
        const data = await response.json();

        if (data.articles && data.articles.length > 0) {
            displayNews(data.articles);
        } else {
            newsContainer.innerHTML = '<p>لا توجد أخبار جديدة حالياً.</p>';
        }
    } catch (error) {
        console.error('حدث خطأ في جلب الأخبار:', error);
        newsContainer.innerHTML = '<p>عذراً، فشل الاتصال بخادم الأخبار.</p>';
    }
}

// دالة لعرض الأخبار في الصفحة
function displayNews(articles) {
    const newsContainer = document.getElementById('news-container');
    newsContainer.innerHTML = ''; // مسح رسالة التحميل

    articles.slice(0, 6).forEach(article => {
        const newsCard = `
            <div class="news-card">
                <img src="${article.urlToImage || 'https://via.placeholder.com/300x200?text=No+Image'}" alt="News Image">
                <div class="news-content">
                    <h4>${article.title}</h4>
                    <p>${article.description || 'اضغط لقراءة التفاصيل...'}</p>
                    <a href="${article.url}" target="_blank" class="read-more">اقرأ المزيد</a>
                </div>
            </div>
        `;
        newsContainer.innerHTML += newsCard;
    });
}

// تشغيل الدالة عند فتح الصفحة
document.addEventListener('DOMContentLoaded', fetchNews);