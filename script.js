// script.js - 最簡易的互動行為：載入假新聞、響應表單、以及行動選單
document.addEventListener('DOMContentLoaded', ()=>{
  // 假設最新消息來源
  const news = [
    {title:'開學典禮公告', date:'2025-09-01'},
    {title:'文化講座：跨文化對話', date:'2025-09-15'},
    {title:'系友回娘家活動預告', date:'2025-10-05'}
  ];

  const newsList = document.getElementById('news-list');
  news.forEach(item=>{
    const li = document.createElement('li');
    li.innerHTML = `<strong>${item.title}</strong> <span class="muted">${item.date}</span>`;
    newsList.appendChild(li);
  });

  // 表單處理（範例：防止實際送出並顯示回饋）
  const form = document.getElementById('contact-form');
  const result = document.getElementById('form-result');
  form.addEventListener('submit', e=>{
    e.preventDefault();
    const fd = new FormData(form);
    const name = fd.get('name');
    result.textContent = `感謝 ${name} 的留言，我們會盡快回覆。`;
    form.reset();
  });

  // 行動選單切換
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  toggle.addEventListener('click', ()=>{
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    if(nav.style.display === 'flex'){
      nav.style.display = 'none';
    } else {
      nav.style.display = 'flex';
      nav.style.flexDirection = 'column';
      nav.style.gap = '0.5rem';
    }
  });
});