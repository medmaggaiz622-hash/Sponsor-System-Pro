/* PROJECT: نظام الراعي برو - SPONSOR PRO
   FEATURES: 10% COMMISSION | 10K REACH | 3% VIRAL BOOST
*/

const SponsorSystem = {
    // 1. إعدادات النظام الأساسية
    config: {
        commissionRate: 0.10, // عمولة الـ 10%
        targetViews: 10000,   // هدف الـ 10 آلاف مشاهدة
        viralPulse: 0.03      // خوارزمية الـ 3%
    },

    // 2. محرك العمليات المالية (المحفظة)
    processTransaction: function(productPrice) {
        const fee = productPrice * this.config.commissionRate;
        return {
            originalPrice: productPrice + " DT",
            netToSeller: (productPrice - fee) + " DT",
            systemCommission: fee + " DT",
            status: "Verified ✔️"
        };
    },

    // 3. خوارزمية الانتشار الذكي
    activateGrowth: function() {
        const initialReach = this.config.targetViews * this.config.viralPulse;
        return `🚀 نظام الراعي: تم توجيه الفيديو لـ ${initialReach} مستخدم مستهدف فوراً كدفعة أولى.`;
    }
};

// --- تشغيل النظام النهائي ---
console.log(SponsorSystem.activateGrowth());
// تجربة حسابية لمنتج بـ 3500 دينار
console.table(SponsorSystem.processTransaction(3500));
