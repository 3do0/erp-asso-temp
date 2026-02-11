/* ==========================================
   Charity Template - Main JavaScript
   Alpine.js Components & Interactions
   ========================================== */

document.addEventListener('alpine:init', () => {

  /* ---- Donation Cart Store (localStorage) ---- */
  Alpine.store('cart', {
    items: JSON.parse(localStorage.getItem('donationCart') || '[]'),

    get count() {
      return this.items.length;
    },

    get total() {
      return this.items.reduce((sum, item) => sum + item.amount, 0);
    },

    add(item) {
      this.items.push({
        id: Date.now(),
        program: item.program,
        icon: item.icon,
        amount: item.amount
      });
      this.save();
    },

    remove(id) {
      this.items = this.items.filter(item => item.id !== id);
      this.save();
    },

    clear() {
      this.items = [];
      this.save();
    },

    save() {
      localStorage.setItem('donationCart', JSON.stringify(this.items));
    }
  });

  /* ---- Search Modal Component ---- */
  Alpine.data('searchModal', () => ({
    open: false,
    query: '',

    openSearch() {
      this.open = true;
      document.body.style.overflow = 'hidden';
      this.$nextTick(() => {
        const input = this.$refs.searchInput;
        if (input) input.focus();
      });
    },

    closeSearch() {
      this.open = false;
      document.body.style.overflow = '';
      this.query = '';
    },

    submitSearch() {
      if (this.query.trim()) {
        alert('البحث عن: ' + this.query);
        this.closeSearch();
      }
    }
  }));

  /* ---- Navigation Component ---- */
  Alpine.data('navigation', () => ({
    mobileOpen: false,
    scrolled: false,
    init() {
      window.addEventListener('scroll', () => {
        this.scrolled = window.scrollY > 50;
      });
    },
    toggleMobile() {
      this.mobileOpen = !this.mobileOpen;
    },
    closeMobile() {
      this.mobileOpen = false;
    }
  }));

  /* ---- Counter Animation Component ---- */
  Alpine.data('counter', (target = 0, duration = 2000) => ({
    current: 0,
    target: target,
    started: false,
    init() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !this.started) {
            this.started = true;
            this.animateCounter(duration);
          }
        });
      }, { threshold: 0.3 });
      observer.observe(this.$el);
    },
    animateCounter(dur) {
      const start = performance.now();
      const step = (timestamp) => {
        const progress = Math.min((timestamp - start) / dur, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        this.current = Math.floor(eased * this.target);
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          this.current = this.target;
        }
      };
      requestAnimationFrame(step);
    },
    get formatted() {
      return this.current.toLocaleString('ar-SA');
    }
  }));

  /* ---- Quick Donate Modal Component ---- */
  Alpine.data('quickDonateModal', () => ({
    open: false,
    step: 1,

    // Step 1
    category: '',
    categoryIcon: '',

    // Step 2
    amount: null,
    customAmount: '',
    presetAmounts: [50, 100, 200, 500, 1000, 2000],

    // Step 3
    name: '',
    phone: '',
    email: '',
    paymentMethod: 'card',

    programs: [
      { name: 'كفالة الأيتام', icon: 'fa-heart' },
      { name: 'سقيا الماء', icon: 'fa-droplet' },
      { name: 'التعليم والتدريب', icon: 'fa-graduation-cap' },
      { name: 'الإغاثة العاجلة', icon: 'fa-truck-medical' },
      { name: 'الأضاحي والعقيقة', icon: 'fa-hand-holding-heart' },
      { name: 'الإسكان الخيري', icon: 'fa-house' },
      { name: 'تبرع عام', icon: 'fa-hands-holding-heart' },
    ],

    openModal() {
      this.open = true;
      document.body.style.overflow = 'hidden';
    },

    closeModal() {
      this.open = false;
      document.body.style.overflow = '';
      setTimeout(() => this.reset(), 300);
    },

    reset() {
      this.step = 1;
      this.category = '';
      this.categoryIcon = '';
      this.amount = null;
      this.customAmount = '';
      this.name = '';
      this.phone = '';
      this.email = '';
      this.paymentMethod = 'card';
    },

    selectCategory(name, icon) {
      this.category = name;
      this.categoryIcon = icon;
    },

    selectAmount(amt) {
      this.amount = amt;
      this.customAmount = '';
    },

    get selectedAmount() {
      return this.amount || (this.customAmount ? parseInt(this.customAmount) : 0);
    },

    canNext() {
      if (this.step === 1) return this.category !== '';
      if (this.step === 2) return this.selectedAmount >= 10;
      if (this.step === 3) return this.name.trim() !== '' && this.phone.trim() !== '';
      return false;
    },

    nextStep() {
      if (this.canNext() && this.step < 3) this.step++;
    },

    prevStep() {
      if (this.step > 1) this.step--;
    },

    addToCart() {
      this.$store.cart.add({
        program: this.category,
        icon: this.categoryIcon,
        amount: this.selectedAmount
      });
      this.closeModal();
    },

    submit() {
      alert('شكراً لتبرعك بمبلغ ' + this.selectedAmount + ' ر.س لبرنامج ' + this.category);
      this.closeModal();
    }
  }));

  /* ---- Cart Page Component ---- */
  Alpine.data('cartPage', () => ({
    donorName: '',
    donorPhone: '',
    donorEmail: '',
    paymentMethod: 'card',
    isRecurring: false,
    wantReceipt: false,
    isAnonymous: false,
    get items() {
      return this.$store.cart.items;
    },
    get count() {
      return this.$store.cart.count;
    },
    get total() {
      return this.$store.cart.total;
    },
    get isEmpty() {
      return this.$store.cart.count === 0;
    },
    removeItem(id) {
      this.$store.cart.remove(id);
    },
    clearAll() {
      this.$store.cart.clear();
    },
    checkout() {
      alert('جاري التحويل لبوابة الدفع...');
    },
    formatAmount(n) {
      return n.toLocaleString('ar-SA');
    }
  }));

  /* ---- Store Cases Filter Component ---- */
  Alpine.data('storeCases', () => ({
    activeTab: 'all',
    cases: [
      { id: 1, title: 'علاج طفل مريض بالقلب', category: 'medical', excerpt: 'طفل يبلغ من العمر 5 سنوات يحتاج لعملية قلب مفتوح عاجلة.', icon: 'fa-heart-pulse', target: 80000, collected: 52000, image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=600&q=80', customAmount: '', favorited: false },
      { id: 2, title: 'منحة دراسية جامعية', category: 'education', excerpt: 'طالب متفوق يحتاج دعماً لإكمال دراسته الجامعية في الطب.', icon: 'fa-graduation-cap', target: 45000, collected: 31000, image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80', customAmount: '', favorited: false },
      { id: 3, title: 'ترميم منزل أسرة محتاجة', category: 'housing', excerpt: 'أسرة مكونة من 7 أفراد تعيش في منزل متهالك يحتاج ترميماً عاجلاً.', icon: 'fa-house-crack', target: 120000, collected: 78000, image: 'https://images.unsplash.com/photo-1460317442991-0ec209397118?w=600&q=80', customAmount: '', favorited: false },
      { id: 4, title: 'إغاثة متضررين من الفيضانات', category: 'relief', excerpt: 'توفير مواد إغاثية عاجلة للأسر المتضررة من الفيضانات.', icon: 'fa-truck-medical', target: 200000, collected: 145000, image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=600&q=80', customAmount: '', favorited: false },
      { id: 5, title: 'عملية جراحية لمسنّة', category: 'medical', excerpt: 'مسنّة تحتاج عملية استبدال مفصل الركبة لتستعيد حركتها.', icon: 'fa-hospital', target: 65000, collected: 20000, image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80', customAmount: '', favorited: false },
      { id: 6, title: 'تجهيز فصل دراسي', category: 'education', excerpt: 'تجهيز فصل دراسي متكامل لمدرسة في منطقة نائية.', icon: 'fa-chalkboard', target: 35000, collected: 28000, image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&q=80', customAmount: '', favorited: false },
    ],
    setTab(tab) { this.activeTab = tab; },
    get filteredCases() {
      if (this.activeTab === 'all') return this.cases;
      return this.cases.filter(c => c.category === this.activeTab);
    },
    progress(c) {
      return Math.min(Math.round((c.collected / c.target) * 100), 100);
    },
    formatNum(n) {
      return n.toLocaleString('ar-SA');
    },
    toggleFavorite(c) {
      c.favorited = !c.favorited;
    },
    shareCase(c) {
      if (navigator.share) {
        navigator.share({ title: c.title, text: c.excerpt, url: window.location.href });
      }
    },
    addToCart(c) {
      const amount = c.customAmount ? parseInt(c.customAmount) : Math.min(100, c.target - c.collected);
      if (amount > 0) {
        this.$store.cart.add({ program: c.title, icon: c.icon, amount: amount });
        c.customAmount = '';
      }
    }
  }));

  /* ---- Zakat Calculator Component ---- */
  Alpine.data('zakatCalculator', () => ({
    cash: 0,
    gold: 0,
    silver: 0,
    stocks: 0,
    trade: 0,
    debtsOwed: 0,
    debtsYouOwe: 0,
    nisab: 3500,

    parseNum(v) { return parseFloat(v) || 0; },
    get totalWealth() {
      return this.parseNum(this.cash) + this.parseNum(this.gold) + this.parseNum(this.silver) + this.parseNum(this.stocks) + this.parseNum(this.trade) + this.parseNum(this.debtsOwed) - this.parseNum(this.debtsYouOwe);
    },
    get zakatAmount() {
      return this.totalWealth >= this.nisab ? Math.round(this.totalWealth * 0.025) : 0;
    },
    get isAboveNisab() {
      return this.totalWealth >= this.nisab;
    },
    formatNum(n) {
      return Math.abs(n).toLocaleString('ar-SA');
    },
    payZakat() {
      if (this.zakatAmount > 0) {
        this.$store.cart.add({ program: 'زكاة المال', icon: 'fa-calculator', amount: this.zakatAmount });
      }
    }
  }));

  /* ---- Programs Filter Component ---- */
  Alpine.data('programsFilter', () => ({
    activeTab: 'all',
    programs: [
      { id: 1, title: 'كفالة الأيتام', category: 'social', excerpt: 'برنامج متكامل لرعاية الأيتام وتوفير احتياجاتهم الأساسية والتعليمية.', icon: 'fa-heart' },
      { id: 2, title: 'بناء المساجد', category: 'education', excerpt: 'المساهمة في بناء وصيانة المساجد في المناطق المحتاجة.', icon: 'fa-mosque' },
      { id: 3, title: 'سقيا الماء', category: 'health', excerpt: 'حفر الآبار وتوفير المياه النظيفة للمجتمعات المحتاجة.', icon: 'fa-droplet' },
      { id: 4, title: 'الإغاثة العاجلة', category: 'emergency', excerpt: 'الاستجابة السريعة للكوارث والأزمات الإنسانية.', icon: 'fa-truck-medical' },
      { id: 5, title: 'التعليم والتدريب', category: 'education', excerpt: 'برامج تعليمية وتدريبية لتمكين الشباب والأسر.', icon: 'fa-graduation-cap' },
      { id: 6, title: 'العيادات الصحية', category: 'health', excerpt: 'توفير الرعاية الصحية الأولية في المناطق النائية.', icon: 'fa-stethoscope' },
      { id: 7, title: 'الأضاحي والعقيقة', category: 'social', excerpt: 'توزيع الأضاحي على الأسر المحتاجة في المواسم.', icon: 'fa-hand-holding-heart' },
      { id: 8, title: 'الإسكان الخيري', category: 'social', excerpt: 'بناء وترميم المساكن للأسر ذات الدخل المحدود.', icon: 'fa-house' },
    ],
    setTab(tab) {
      this.activeTab = tab;
    },
    get filteredPrograms() {
      if (this.activeTab === 'all') return this.programs;
      return this.programs.filter(p => p.category === this.activeTab);
    }
  }));

  /* ---- Volunteer Form Component ---- */
  Alpine.data('volunteerForm', () => ({
    name: '', nationalId: '', birthDate: '', gender: '',
    phone: '', email: '', region: '', city: '', education: '',
    fields: [], availability: [], notes: '',
    regions: ['الرياض','مكة المكرمة','المدينة المنورة','المنطقة الشرقية','القصيم','عسير','تبوك','حائل','الحدود الشمالية','الجوف','نجران','الباحة','جازان'],
    submit() {
      if (this.name && this.phone && this.email && this.nationalId) {
        alert('شكراً لتسجيلك في برنامج التطوع! سنتواصل معك قريباً.');
        this.reset();
      } else {
        alert('يرجى تعبئة جميع الحقول المطلوبة');
      }
    },
    reset() {
      this.name = ''; this.nationalId = ''; this.birthDate = ''; this.gender = '';
      this.phone = ''; this.email = ''; this.region = ''; this.city = '';
      this.education = ''; this.fields = []; this.availability = []; this.notes = '';
    }
  }));

  /* ---- Beneficiary Form Component ---- */
  Alpine.data('beneficiaryForm', () => ({
    nationalId: '', name: '', birthDate: '', gender: '',
    maritalStatus: '', familyMembers: 0, phone: '', region: '', city: '',
    housingType: '', rentAmount: 0, incomeSource: '', monthlyIncome: 0,
    helpTypes: [], description: '',
    regions: ['الرياض','مكة المكرمة','المدينة المنورة','المنطقة الشرقية','القصيم','عسير','تبوك','حائل','الحدود الشمالية','الجوف','نجران','الباحة','جازان'],
    submit() {
      if (this.nationalId && this.name && this.phone) {
        alert('تم إرسال طلبك بنجاح! سيتم التواصل معك بعد دراسة الحالة.');
        this.reset();
      } else {
        alert('يرجى تعبئة جميع الحقول المطلوبة');
      }
    },
    reset() {
      this.nationalId = ''; this.name = ''; this.birthDate = ''; this.gender = '';
      this.maritalStatus = ''; this.familyMembers = 0; this.phone = ''; this.region = '';
      this.city = ''; this.housingType = ''; this.rentAmount = 0; this.incomeSource = '';
      this.monthlyIncome = 0; this.helpTypes = []; this.description = '';
    }
  }));

  /* ---- Satisfaction Survey Component ---- */
  Alpine.data('satisfactionSurvey', () => ({
    type: '',
    generalRating: 0,
    serviceRating: 0,
    processRating: 0,
    responseRating: 0,
    recommend: '',
    notes: '',
    selectType(t) {
      this.type = t;
    },
    submit() {
      if (this.generalRating === 0 || this.serviceRating === 0 || this.processRating === 0 || this.responseRating === 0 || !this.recommend) {
        alert('يرجى إكمال جميع الحقول المطلوبة');
        return;
      }
      alert('شكراً لمشاركتك! تقييمك يساعدنا في التحسين والتطوير.');
      this.resetForm();
      this.type = '';
    },
    resetForm() {
      this.generalRating = 0;
      this.serviceRating = 0;
      this.processRating = 0;
      this.responseRating = 0;
      this.recommend = '';
      this.notes = '';
    }
  }));

  /* ---- Gift Donation Component ---- */
  Alpine.data('giftDonation', () => ({
    program: '',
    amount: 0,
    donorName: '',
    donorPhone: '',
    recipientName: '',
    recipientPhone: '',
    message: '',
    submit() {
      if (!this.program || !this.amount || !this.donorName || !this.donorPhone || !this.recipientName || !this.recipientPhone) {
        alert('يرجى إكمال جميع الحقول المطلوبة');
        return;
      }
      alert(`تم إهداء تبرع بمبلغ ${this.amount} ر.س لـ ${this.recipientName}`);
      // يمكن إضافة منطق الدفع هنا
    }
  }));

  /* ---- Recurring Donation Component ---- */
  Alpine.data('recurringDonation', () => ({
    program: '',
    amount: 0,
    frequency: 'monthly',
    name: '',
    phone: '',
    email: '',
    submit() {
      if (!this.program || !this.amount || !this.name || !this.phone || !this.email) {
        alert('يرجى إكمال جميع الحقول المطلوبة');
        return;
      }
      const frequencyText = {
        monthly: 'شهرياً',
        quarterly: 'ربع سنوي',
        semiannual: 'نصف سنوي',
        annual: 'سنوياً'
      };
      alert(`تم الاشتراك بنجاح! سيتم خصم ${this.amount} ر.س ${frequencyText[this.frequency]}`);
    }
  }));

  /* ---- Contact Form Component ---- */
  Alpine.data('contactForm', () => ({
    name: '',
    email: '',
    phone: '',
    subject: '',
    messageType: '',
    message: '',
    submit() {
      if (!this.name || !this.email || !this.subject || !this.message) {
        alert('يرجى تعبئة جميع الحقول المطلوبة');
        return;
      }
      alert('شكراً لتواصلك معنا! سنرد عليك في أقرب وقت ممكن.');
      this.reset();
    },
    reset() {
      this.name = '';
      this.email = '';
      this.phone = '';
      this.subject = '';
      this.messageType = '';
      this.message = '';
    }
  }));

  /* ---- AI Chatbot Component ---- */
  Alpine.data('chatbot', () => ({
    isOpen: false,
    isTyping: false,
    userMessage: '',
    messages: [],

    toggleChat() {
      this.isOpen = !this.isOpen;
      if (this.isOpen && this.messages.length === 0) {
        // Initial greeting already shown in HTML
      }
    },

    sendMessage() {
      if (!this.userMessage.trim()) return;

      // Add user message
      this.messages.push({
        text: this.userMessage,
        isUser: true,
        time: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })
      });

      const question = this.userMessage.toLowerCase();
      this.userMessage = '';

      // Show typing indicator
      this.isTyping = true;

      // Simulate bot response
      setTimeout(() => {
        this.isTyping = false;
        this.messages.push({
          text: this.getBotResponse(question),
          isUser: false,
          time: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })
        });

        // Scroll to bottom
        this.$nextTick(() => {
          const container = this.$refs.messagesContainer;
          container.scrollTop = container.scrollHeight;
        });
      }, 1000 + Math.random() * 1000);

      // Scroll to bottom
      this.$nextTick(() => {
        const container = this.$refs.messagesContainer;
        container.scrollTop = container.scrollHeight;
      });
    },

    sendQuickMessage(message) {
      this.userMessage = message;
      this.sendMessage();
    },

    getBotResponse(question) {
      // Simple response logic
      if (question.includes('تبرع') || question.includes('تبرع')) {
        return 'يمكنك التبرع بسهولة من خلال الضغط على زر "تبرع الآن" في الأعلى، أو زيارة صفحة متجر الجمعية. نوفر عدة طرق دفع آمنة ومشفرة. 💳';
      } else if (question.includes('تطوع') || question.includes('متطوع')) {
        return 'رائع! يمكنك التسجيل كمتطوع من خلال صفحة التطوع. املأ النموذج وسنتواصل معك قريباً. نحن سعداء بانضمامك! 🤝';
      } else if (question.includes('برامج') || question.includes('مشاريع')) {
        return 'لدينا العديد من البرامج: كفالة الأيتام، كسوة الشتاء، سقيا الماء، الإغاثة العاجلة، وغيرها. يمكنك الاطلاع على جميع البرامج من قائمة "البرامج" في الأعلى. 📋';
      } else if (question.includes('تواصل') || question.includes('اتصال')) {
        return 'يمكنك التواصل معنا عبر:\n📞 الهاتف: 920 000 000\n📧 البريد: info@alkhair.org.sa\n💬 واتساب: اضغط على أيقونة واتساب\nأو زر صفحة "تواصل معنا" 📞';
      } else {
        return 'شكراً لتواصلك! يمكنني مساعدتك في معرفة المزيد عن التبرعات، التطوع، برامجنا، أو التواصل معنا. ما الذي تحتاج المساعدة فيه؟ 😊';
      }
    }
  }));

});

/* ---- Scroll to Top ---- */
document.addEventListener('DOMContentLoaded', () => {
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    });
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});

/* ---- AOS Init (called from HTML) ---- */
function initAOS() {
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 700,
      offset: 80,
      once: true,
      easing: 'ease-out-cubic'
    });
  }
}
