// 模拟的提示词模板数据
const prompts = [
    {
        title: "跨境电商爆款标题",
        description: "生成亚马逊、速卖通高转化率标题，包含SEO关键词",
        price: 4.99,
        gumroadLink: "https://your-store.gumroad.com/l/abc123"  // 这里先放占位链接
    },
    {
        title: "小红书种草文案",
        description: "适用于美妆、穿搭的爆款笔记模板，轻松获得点赞",
        price: 3.99,
        gumroadLink: "https://your-store.gumroad.com/l/def456"
    },
    {
        title: "学术论文润色",
        description: "将你的中文摘要润色成地道英文学术表达",
        price: 6.99,
        gumroadLink: "https://your-store.gumroad.com/l/ghi789"
    }
];

// 渲染卡片
function renderCards() {
    const grid = document.getElementById('prompt-grid');
    if (!grid) return;

    let html = '';
    prompts.forEach(p => {
        html += `
            <div class="card">
                <h3>${p.title}</h3>
                <p>${p.description}</p>
                <div class="card-price">$${p.price}</div>
                <a href="${p.gumroadLink}" target="_blank" class="btn">立即购买</a>
            </div>
        `;
    });
    grid.innerHTML = html;
}

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', renderCards);

// AI优化功能（稍后实现）
document.getElementById('optimize-btn').addEventListener('click', function() {
    const input = document.getElementById('user-input').value;
    const output = document.getElementById('output');
    if (!input.trim()) {
        output.innerHTML = '请输入一些内容';
        return;
    }
    // 暂时模拟优化结果
    output.innerHTML = `优化后的提示词：请提供高质量的${input}，要求详细、具体，包含示例。`;
});