const menuCategories = [
  { name: '飲品', icon: 'coffee' },
  { name: '戚風蛋糕', icon: 'cake' },
  { name: '鹹食料理', icon: 'utensils' },
];

const menuItems = {
  '飲品': [
    { name: '美式', price: '$120', desc: '經典濃郁美式咖啡。', image: 'images/americano_1779176175396.png' },
    { name: '拿鐵', price: '$150', desc: '香醇順口，奶香濃郁。', image: 'images/latte_1779176192995.png' },
    { name: '西西里檸檬碎碎冰咖', price: '$160', desc: '新鮮檸檬與迷人咖啡，酸甜清爽。', image: 'images/sicilian_lemon_iced_coffee_1779176214387.png' },
    { name: '疍宅鮮奶茶', price: '$140', desc: '嚴選茶葉與鮮乳的完美比例。', image: 'images/dan_zhai_fresh_milk_tea_1779176231567.png' },
    { name: '水果泡泡飲', price: '$150', desc: '季節水果結合氣泡水，清涼解暑。', image: 'images/fruit_soda_1779176249858.png' },
  ],
  '戚風蛋糕': [
    { name: '鐵觀音芭樂梅戚風', price: '$200', desc: '鐵觀音茶香戚風，搭配芭樂與梅乾內餡。', image: 'images/tieguanyin_guava_plum_chiffon_cake_1779176081757.png' },
    { name: '黑摩卡可可生戚風', price: '$200', desc: '深濃可可風味，口感綿密。', image: 'images/dark_mocha_cocoa_chiffon_cake_1779176109190.png' },
    { name: '藍莓布丁戚風', price: '$220', desc: '香甜藍莓與滑嫩布丁的完美結合。', image: 'images/blueberry_pudding_chiffon_cake_1779176124630.png' },
    { name: '焦糖肉鬆戚風', price: '$210', desc: '鹹甜獨特風味，焦糖與肉鬆的奇妙碰撞。', image: 'images/caramel_pork_floss_chiffon_cake_1779176147162_1779781325753.png' },
  ],
  '鹹食料理': [
    { name: '微辣蒜香蝦蝦麵', price: '$280', desc: '鮮蝦義大利麵，蒜味微辣。', image: 'images/spicy_garlic_shrimp_pasta_1779176401431.png' },
    { name: '蛋沙拉脆皮胖堡', price: '$150', desc: '脆脆的現烤麵包搭配鹹甜的蛋沙拉。', image: 'images/egg_salad_crispy_burger_1779176419001.png' },
    { name: '太陽蛋牛肋咖哩飯', price: '$320', desc: '慢燉牛肋搭配半熟太陽蛋之濃郁咖哩。', image: 'images/curry_rice_with_sunnyside_egg_1779176438477.png' },
  ]
};

document.addEventListener('DOMContentLoaded', () => {
  const categorySelection = document.getElementById('category-selection');
  const itemSelection = document.getElementById('item-selection');
  const menuItemsGrid = document.getElementById('menu-items-grid');
  const backBtn = document.getElementById('back-to-categories');
  
  const modal = document.getElementById('menu-modal');
  const modalContent = document.getElementById('modal-content');
  const closeModalBtn = document.getElementById('close-modal');

  // Render Categories
  categorySelection.innerHTML = menuCategories.map(cat => `
    <button
      class="category-btn h-64 bg-white rounded-3xl shadow-sm flex flex-col items-center justify-center gap-4 text-2xl font-serif text-brand-wood hover:bg-brand-wood hover:text-white transition-colors"
      data-category="${cat.name}"
    >
      <i data-lucide="${cat.icon}" class="w-12 h-12"></i>
      ${cat.name}
    </button>
  `).join('');

  if (window.lucide) window.lucide.createIcons();

  // Category Click
  document.querySelectorAll('.category-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const catName = btn.getAttribute('data-category');
      showCategoryItems(catName);
    });
  });

  // Back Button
  backBtn.addEventListener('click', () => {
    itemSelection.classList.add('hidden');
    categorySelection.classList.remove('hidden');
  });

  function showCategoryItems(categoryName) {
    const items = menuItems[categoryName] || [];
    
    menuItemsGrid.innerHTML = items.map((item, idx) => `
      <button
        class="item-btn bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition-shadow text-left"
        data-index="${idx}"
        data-category="${categoryName}"
      >
        <div class="h-48 bg-brand-milk-tea/30 rounded-xl mb-4 overflow-hidden">
          <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover" />
        </div>
        <h3 class="text-xl font-bold text-brand-coffee mb-2">${item.name}</h3>
        <p class="text-brand-wood font-medium">${item.price}</p>
      </button>
    `).join('');

    document.querySelectorAll('.item-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-category');
        const idx = btn.getAttribute('data-index');
        openModal(menuItems[cat][idx]);
      });
    });

    categorySelection.classList.add('hidden');
    itemSelection.classList.remove('hidden');
  }

  // Modal Logic
  function openModal(item) {
    document.getElementById('modal-title').textContent = item.name;
    document.getElementById('modal-price').textContent = item.price;
    document.getElementById('modal-desc').textContent = item.desc;
    document.getElementById('modal-image').src = item.image;
    
    modal.classList.remove('hidden');
    // slight delay for transition
    setTimeout(() => {
      modal.classList.remove('opacity-0');
      modalContent.classList.remove('scale-95');
    }, 10);
  }

  function closeModal() {
    modal.classList.add('opacity-0');
    modalContent.classList.add('scale-95');
    setTimeout(() => {
      modal.classList.add('hidden');
    }, 300);
  }

  closeModalBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
});
