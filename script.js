const products = [
    // إلكترونيات
    {
        id: 1,
        title: "حقيبة ظهر Fjallraven - Foldsack No. 1",
        price: 109.95,
        description: "حقيبة الظهر المثالية للاستخدام اليومي والمشي في الغابة. قم بتخزين جهاز الكمبيوتر المحمول (حتى 15 بوصة) في الجيب المبطّن، واستمتع بحقيبة ظهر عملية وأنيقة. مصنوعة من مواد عالية الجودة ومقاومة للماء.",
        category: "electronics",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: { rate: 3.9, count: 120 },
        inStock: true
    },
    {
        id: 2,
        title: "لوحة مفاتيح ميكانيكية للألعاب",
        price: 89.99,
        description: "لوحة مفاتيح ميكانيكية مصممة خصيصاً للألعاب، بمفاتيح RGB قابلة للتخصيص واستجابة سريعة. مثالية للاعبين المحترفين.",
        category: "electronics",
        image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: { rate: 4.3, count: 187 },
        inStock: true
    },
    {
        id: 3,
        title: "ماوس ألعاب لاسلكي",
        price: 64,
        description: "ماوس ألعاب متطور بدقة 16000 DPI، مزود بتقنية RGB قابلة للتخصيص وإطارات معدنية متينة. يتميز باستجابة فائقة السرعة وتصميم مريح للاستخدام الطويل. يدعم الشحن السريع وبطارية تدوم حتى 50 ساعة من الاستخدام المتواصل.",
        category: "electronics",
        image:"https://images.unsplash.com/photo-1527814050087-3793815479db?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: { rate: 3.3, count: 203 },
        inStock: true
    },
    {
        id: 4,
        title: "لابتوب ديل XPS 13",
        price: 1299.99,
        description: "لابتوب ديل XPS 13 بشاشة 13.4 بوصة بدقة 4K، معالج Intel Core i7، وذاكرة RAM 16GB. مثالي للعمل والترفيه.",
        category: "electronics",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: { rate: 4.7, count: 189 },
        inStock: true
    },
    {
        id: 5,
        title: "سماعات سوني WH-1000XM4",
        price: 349.99,
        description: "سماعات رأس لاسلكية مع إلغاء ضجيج متقدم، صوت عالي الجودة، ومدة بطارية تصل إلى 30 ساعة.",
        category: "electronics",
        image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: { rate: 4.8, count: 425 },
        inStock: true
    },
    {
        id: 6,
        title: "آيفون 14 برو",
        price: 999.99,
        description: "هاتف آيفون 14 برو بشاشة 6.1 بوصة، كاميرا متطورة، ومعالج A16 Bionic. أداء استثنائي وتصميم أنيق.",
        category: "electronics",
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: { rate: 4.6, count: 312 },
        inStock: true
    },
    {
        id: 7,
        title: "ساعة أبل الذكية Series 8",
        price: 399.99,
        description: "ساعة أبل الذكية Series 8 بشاشة Retina دائري، تتبع صحي متقدم، ومقاومة للماء. مصممة للأناقة والأداء.",
        category: "electronics",
        image: "https://images.unsplash.com/photo-1551816230-ef5deaed4a26?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: { rate: 4.4, count: 278 },
        inStock: true
    },
    {
        id: 8,
        title: "كاميرا كانون EOS R5",
        price: 3899.99,
        description: "كاميرا كانون EOS R5 الاحترافية بدقة 45 ميجابكسل، تصوير فيديو 8K، وتصوير مستمر سريع. مثالية للمحترفين.",
        category: "electronics",
        image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: { rate: 4.9, count: 156 },
        inStock: true
    },
    // ملابس رجالية
    {
        id: 9,
        title: "تيشيرت رجالي أنيق",
        price: 22.3,
        description: "تيشيرت قطني عالي الجودة بتصميم أنيق يناسب جميع المناسبات. مريح للارتداء اليومي ومتين يتحمل الغسيل المتكرر. متوفر بعدة ألوان تناسب جميع الأذواق.",
        category: "men's clothing",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: { rate: 4.1, count: 259 },
        inStock: true
    },
    {
        id: 10,
        title: "سترة قطنية رجالية",
        price: 55.99,
        description: "سترة قطنية رجالية دافئة ومريحة، مثالية لفصلي الربيع والخريف. تتميز بتصميم عصري يناسب المناسبات المختلفة. تحتوي على جيوب متعددة لتخزين أغراضك الشخصية.",
        category: "men's clothing",
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: { rate: 4.7, count: 500 },
        inStock: false
    },
    {
        id: 11,
        title: "بنطال جينز مريح",
        price: 15.99,
        description: "بنطال جينز كلاسيكي مريح ومتين، مصنوع من قماش دينيم عالي الجودة. يناسب جميع الأجسام ويحافظ على شكله بعد الغسيل المتكرر.",
        category: "men's clothing",
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: { rate: 2.1, count: 430 },
        inStock: true
    },
    {
        id: 12,
        title: "بدلة رجالية كلاسيكية",
        price: 199.99,
        description: "بدلة رجالية أنيقة بتصميم كلاسيكي، مثالية للمناسبات الرسمية والعمل. مصنوعة من صوف عالي الجودة مع تفاصيل دقيقة.",
        category: "men's clothing",
        image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: { rate: 4.3, count: 178 },
        inStock: true
    },
    {
        id: 13,
        title: "جاكيت جلد طبيعي",
        price: 299.99,
        description: "جاكيت جلد طبيعي فاخر بتصميم عصري، يوفر الدفء والأناقة في نفس الوقت. مصنوع يدوياً بجودة عالية.",
        category: "men's clothing",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: { rate: 4.6, count: 94 },
        inStock: true
    },
    {
        id: 14,
        title: "قميص رسمي رجالي",
        price: 45.99,
        description: "قميص رسمي أنيق مصنوع من قماش قطني مصري عالي الجودة. مثالي للعمل والمناسبات الرسمية.",
        category: "men's clothing",
        image: "https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: { rate: 4.2, count: 267 },
        inStock: true
    },
    // ملابس رجالية إضافية
    {
        id: 27,
        title: "جاكيت رياضي رجالي",
        price: 79.99,
        description: "جاكيت رياضي مريح وعصري، مثالي للأنشطة الرياضية والاستخدام اليومي. مصنوع من مواد تسمح بتمرير الهواء.",
        category: "men's clothing",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: { rate: 4.4, count: 112 },
        inStock: true
    },
    {
        id: 28,
        title: "بنطال رياضي رجالي",
        price: 49.99,
        description: "بنطال رياضي مريح ومرن، مثالي للتمارين الرياضية والأنشطة اليومية. مصنوع من مواد عالية الجودة.",
        category: "men's clothing",
        image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: { rate: 4.3, count: 98 },
        inStock: true
    },
    // مجوهرات
    {
        id: 15,
        title: "سوار John Hardy النسائي",
        price: 695,
        description: "سوار فاخر من الذهب والفضة مستوحى من الأساطير القديمة. تصميم فريد يناسب المناسبات الخاصة ويضيف لمسة من الأناقة إلى إطلالتك.",
        category: "jewelery",
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: { rate: 4.6, count: 400 },
        inStock: true
    },
    {
        id: 16,
        title: "خاتم ذهب صلب",
        price: 168,
        description: "خاتم أنيق من الذهب الصلب بتصميم عصري وجذاب. مثالي كهدية أو للارتداء اليومي. يناسب جميع الأذواق ويضيف لمسة من الفخامة.",
        category: "jewelery",
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: { rate: 3.9, count: 70 },
        inStock: true
    },
    {
        id: 17,
        title: "خاتم خطوبة ومودة",
        price: 9.99,
        description: "خاتم خطوبة رومانسي مصنوع من الذهب الأبيض المطلي. تصميم كلاسيكي ينبض بالحب والأناقة، مثالي لتقديمه في مناسبات الخطوبة والزواج.",
        category: "jewelery",
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: { rate: 3, count: 400 },
        inStock: false
    },
    {
        id: 18,
        title: "أقراط Owl مثقوبة",
        price: 10.99,
        description: "أقراط فريدة على شكل بومة، مصنوعة من الفولاذ المقاوم للصدأ ومطلية بالذهب الوردي. تصميم جذاب يناسب جميع الأوقات.",
        category: "jewelery",
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: { rate: 1.9, count: 100 },
        inStock: true
    },
    // ملابس نسائية
    {
        id: 19,
        title: "بلوزة نسائية صيفية",
        price: 29.99,
        description: "بلوزة نسائية خفيفة ومريحة، مصنوعة من قماش قطني عالي الجودة. مثالية للأجواء الدافئة والمناسبات العادية. متوفرة بعدة ألوان زاهية.",
        category: "women's clothing",
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: { rate: 4.2, count: 134 },
        inStock: true
    },
    {
        id: 20,
        title: "فستان صيفي أنيق",
        price: 39.99,
        description: "فستان صيفي خفيف ومريح، مصنوع من قماش قطني عالي الجودة. مثالي للارتداء في الأجواء الدافئة والمناسبات الخاصة. متوفر بعدة ألوان زاهية.",
        category: "women's clothing",
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: { rate: 4.5, count: 89 },
        inStock: true
    },
    {
        id: 21,
        title: "بلوزة نسائية كلاسيكية",
        price: 29.95,
        description: "بلوزة أنيقة بتصميم كلاسيكي يناسب العمل والمناسبات الرسمية. مصنوعة من مواد عالية الجودة ومريحة للارتداء. تتميز بتفاصيل دقيقة وأنيقة.",
        category: "women's clothing",
        image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: { rate: 4.2, count: 120 },
        inStock: true
    },
    {
        id: 22,
        title: "جاكيت جينز نسائي",
        price: 45.99,
        description: "جاكيت جينز عصري ومتين، مثالي لفصلي الربيع والخريف. يتميز بتصميم أنيق يناسب مختلف الإطلالات. مصنوع من دينيم عالي الجودة.",
        category: "women's clothing",
        image: "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: { rate: 4.0, count: 75 },
        inStock: true
    },
    {
        id: 23,
        title: "تنورة قلم نسائية",
        price: 34.99,
        description: "تنورة أنيقة بتصميم قلم كلاسيكي، مثالية للعمل والمناسبات الرسمية. مصنوعة من مواد عالية الجودة وتحافظ على شكلها. تناسب مختلف القوام.",
        category: "women's clothing",
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: { rate: 4.3, count: 95 },
        inStock: true
    },
    {
        id: 24,
        title: "معطف شتوي نسائي",
        price: 89.99,
        description: "معطف شتوي دافئ وأنيق، مصمم لحمايتك من البرد مع الحفاظ على الأناقة. مثالي لفصل الشتاء والمناسبات الخاصة. مزود بقلنسوة وقفل سحاب.",
        category: "women's clothing",
        image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: { rate: 4.7, count: 68 },
        inStock: true
    },
    {
        id: 25,
        title: "كنزة صوف نسائية",
        price: 42.50,
        description: "كنزة صوف دافئة ومريحة، مثالية للأجواء الباردة. مصنوعة من صوف طبيعي عالي الجودة. تصميم أنيق يناسب مختلف الإطلالات.",
        category: "women's clothing",
        image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: { rate: 4.4, count: 82 },
        inStock: true
    },
    {
        id: 26,
        title: "بنطلون جينز نسائي",
        price: 38.75,
        description: "بنطلون جينز مريح وعصري، مصنوع من دينيم مرن عالي الجودة. يناسب مختلف المناسبات ويتميز بتصميم يبرز الأناقة.",
        category: "women's clothing",
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: { rate: 4.1, count: 105 },
        inStock: true
    }
];

// الحصول على العناصر
const productsContainer = document.getElementById('products-container');
const filterButtons = document.querySelectorAll('.filter-btn');
const cartNotification = document.getElementById('cartNotification');
const cartIcon = document.getElementById('cartIcon');
const cartSidebar = document.getElementById('cartSidebar');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const exitCartBtn = document.getElementById('exitCartBtn');
const cartContent = document.getElementById('cartContent');
const orderSuccess = document.getElementById('orderSuccess');
const continueShopping = document.getElementById('continueShopping');
const productModal = document.getElementById('productModal');
const modalTitle = document.getElementById('modalTitle');
const modalImage = document.getElementById('modalImage');
const modalCategory = document.getElementById('modalCategory');
const modalPrice = document.getElementById('modalPrice');
const modalRating = document.getElementById('modalRating');
const modalDescription = document.getElementById('modalDescription');
const modalAddToCart = document.getElementById('modalAddToCart');
const modalClose = document.getElementById('modalClose');
const closeModal = document.getElementById('closeModal');

// سلة التسوق
let cart = [];
let currentProductId = null;

// تهيئة Typed.js
const typed = new Typed('#typed-subtitle', {
    strings: [
        'اكتشف أحدث المنتجات بأسعار تنافسية وعروض حصرية',
        'تشكيلة واسعة من الملابس والإلكترونيات والمجوهرات',
        'جودة عالية وأسعار مناسبة للجميع',
        'تسوق بثقة واستمتع بتجربة فريدة'
    ],
    typeSpeed: 50,
    backSpeed: 30,
    backDelay: 2000,
    loop: true,
    showCursor: true,
    cursorChar: '|'
});

// دالة لعرض المنتجات
function displayProducts(filter = 'all') {
    productsContainer.innerHTML = '';
    
    // إضافة تأثير التحميل
    const loadingElement = document.createElement('div');
    loadingElement.className = 'loading';
    loadingElement.innerHTML = 'جاري تحميل المنتجات <div class="spinner"></div>';
    productsContainer.appendChild(loadingElement);
    
    // محاكاة وقت التحميل
    setTimeout(() => {
        productsContainer.innerHTML = '';
        
        let filteredProducts = products;
        if (filter !== 'all') {
            filteredProducts = products.filter(product => product.category === filter);
        }
        
        let delay = 0;
        filteredProducts.forEach(product => {
            // إنشاء عنصر المنتج
            const productElement = document.createElement('div');
            productElement.className = 'product-card';
            productElement.style.animationDelay = `${delay}ms`;
            delay += 100;
            
            // إنشاء محتوى المنتج
            let productContent = `
                <div class="product-image-container">
                    <img src="${product.image}" alt="${product.title}" class="product-image">
            `;
            
            // إضافة شارة إذا كان السعر أقل من 50
            if (product.price < 50) {
                productContent += `<div class="product-badge">عرض خاص</div>`;
            }
            
            productContent += `</div>
                <div class="product-info">
                    <h3 class="product-title">${product.title}</h3>
                    <div class="product-category">${product.category}</div>
                    <p class="product-description">${product.description}</p>
                    <div class="product-price">${product.price}</div>
                    <div class="product-rating">
                        <span class="rating-stars">${'★'.repeat(Math.round(product.rating.rate))}${'☆'.repeat(5 - Math.round(product.rating.rate))}</span>
                        <span class="rating-count">(${product.rating.count} تقييم)</span>
                    </div>
            `;
            
            // تطبيق الشروط
            // الشرط 1: إذا كان السعر أقل من 100 أو المنتج اسمه "سترة قطنية رجالية"
            if (product.price < 100 || product.title === "سترة قطنية رجالية") {
                productContent += `<div class="special-offer">عرض خاص</div>`;
            }
            
            // الشرط 2: إذا كان المنتج غير متوفر
            if (!product.inStock) {
                productContent += `<div class="out-of-stock"><i class="fas fa-times-circle"></i> غير متوفر حالياً</div>`;
            }
            
            // استخدام switch case حسب الفئة
            let categoryOffer = '';
            let categoryClass = '';
            switch (product.category) {
                case "men's clothing":
                    categoryOffer = '🧥 خصم 20% على الملابس';
                    categoryClass = 'mens-clothing';
                    break;
                case "electronics":
                    categoryOffer = '💻 ضمان سنة كاملة';
                    categoryClass = 'electronics';
                    break;
                case "jewelery":
                    categoryOffer = '💎 شحن مجاني';
                    categoryClass = 'jewelery';
                    break;
                case "women's clothing":
                    categoryOffer = '👚 عرض خاص على الملابس النسائية';
                    categoryClass = 'womens-clothing';
                    break;
                default:
                    categoryOffer = '🎁 منتج جديد!';
                    categoryClass = 'other-category';
                    break;
            }
            
            productContent += `<div class="category-offer ${categoryClass}">${categoryOffer}</div>`;
            
            // إضافة أزرار الإجراءات
            productContent += `
                <div class="product-actions">
                    <button class="btn btn-primary" onclick="addToCart(${product.id})" ${!product.inStock ? 'disabled' : ''}>
                        <i class="fas fa-shopping-cart"></i> ${product.inStock ? 'أضف إلى السلة' : 'غير متوفر'}
                    </button>
                    <button class="btn btn-secondary" onclick="showProductDetails(${product.id})">
                        <i class="fas fa-info-circle"></i> التفاصيل
                    </button>
                </div>
            `;
            
            // إغلاق عنصر المنتج
            productContent += `</div></div>`;
            
            // إضافة المحتوى إلى عنصر المنتج
            productElement.innerHTML = productContent;
            
            // إضافة المنتج إلى الحاوية
            productsContainer.appendChild(productElement);
        });
    }, 800);
}

// دالة إضافة إلى السلة
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // التحقق إذا كان المنتج موجود بالفعل في السلة
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    // تحديث واجهة السلة
    updateCartUI();
    
    // إظهار إشعار
    cartNotification.querySelector('span').textContent = `تمت إضافة "${product.title}" إلى سلة التسوق`;
    cartNotification.classList.add('show');
    
    setTimeout(() => {
        cartNotification.classList.remove('show');
    }, 3000);
}

// دالة تحديث واجهة السلة
function updateCartUI() {
    // تحديث عدد العناصر في السلة
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // تحديث محتوى السلة
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #7f8c8d;">سلة التسوق فارغة</p>';
        cartTotal.textContent = 'المجموع: $0';
        return;
    }
    
    let totalPrice = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        totalPrice += itemTotal;
        
        const cartItemElement = document.createElement('div');
        cartItemElement.className = 'cart-item';
        cartItemElement.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="cart-item-image">
            <div class="cart-item-details">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">$${item.price} x ${item.quantity}</div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">
                <i class="fas fa-trash"></i>
            </button>
        `;
        
        cartItems.appendChild(cartItemElement);
    });
    
    cartTotal.textContent = `المجموع: $${totalPrice.toFixed(2)}`;
}

// دالة إزالة من السلة
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

// دالة عرض تفاصيل المنتج في Modal
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    currentProductId = productId;
    
    // تعبئة البيانات في الـ Modal
    modalTitle.textContent = product.title;
    modalImage.src = product.image;
    modalImage.alt = product.title;
    modalCategory.textContent = product.category;
    modalPrice.textContent = `$${product.price}`;
    modalDescription.textContent = product.description;
    
    // إضافة التقييم
    modalRating.innerHTML = `
        <span class="rating-stars">${'★'.repeat(Math.round(product.rating.rate))}${'☆'.repeat(5 - Math.round(product.rating.rate))}</span>
        <span class="rating-count">(${product.rating.count} تقييم)</span>
    `;
    
    // تحديث حالة زر الإضافة إلى السلة
    modalAddToCart.disabled = !product.inStock;
    modalAddToCart.innerHTML = `<i class="fas fa-shopping-cart"></i> ${product.inStock ? 'أضف إلى السلة' : 'غير متوفر'}`;
    
    // إظهار الـ Modal
    productModal.style.display = 'flex';
}

// دالة إتمام الشراء
function completePurchase() {
    if (cart.length === 0) {
        alert('سلة التسوق فارغة!');
        return;
    }
    
    // إخفاء محتوى السلة وإظهار رسالة النجاح
    cartContent.style.display = 'none';
    orderSuccess.style.display = 'block';
}

// إضافة مستمعي الأحداث لأزرار التصفية
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // إزالة الفئة النشطة من جميع الأزرار
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // إضافة الفئة النشطة للزر المختار
        button.classList.add('active');
        // تصفية المنتجات
        displayProducts(button.dataset.filter);
    });
});

// إضافة مستمعي الأحداث للسلة
cartIcon.addEventListener('click', () => {
    cartSidebar.classList.add('open');
});

closeCart.addEventListener('click', () => {
    cartSidebar.classList.remove('open');
});

checkoutBtn.addEventListener('click', completePurchase);

exitCartBtn.addEventListener('click', () => {
    cartSidebar.classList.remove('open');
});

continueShopping.addEventListener('click', () => {
    // إعادة تعيين السلة
    cart = [];
    updateCartUI();
    
    // إعادة عرض محتوى السلة وإخفاء رسالة النجاح
    cartContent.style.display = 'block';
    orderSuccess.style.display = 'none';
    
    // إغلاق السلة
    cartSidebar.classList.remove('open');
});

// إضافة مستمعي الأحداث للـ Modal
modalAddToCart.addEventListener('click', () => {
    if (currentProductId) {
        addToCart(currentProductId);
        productModal.style.display = 'none';
    }
});

modalClose.addEventListener('click', () => {
    productModal.style.display = 'none';
});

closeModal.addEventListener('click', () => {
    productModal.style.display = 'none';
});

// إغلاق الـ Modal عند النقر خارج المحتوى
productModal.addEventListener('click', (e) => {
    if (e.target === productModal) {
        productModal.style.display = 'none';
    }
});

// عرض المنتجات عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    displayProducts();
    updateCartUI();
});