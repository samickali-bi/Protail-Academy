'use strict';
const lessonImages={
  "کشف نیاز آشکار و پنهان": "extra-sales-image35.jpeg",
  "تحلیل اطلاعات": "extra-sales-image37.png",
  "پیشنهاد و انتخاب": "extra-sales-image43.png",
  "نمونهٔ FAB": "extra-sales-image32.png",
  "جمله‌های جایگزین": "extra-sales-image55.png",
  "قول و اطلاعات نادرست": "extra-sales-image50.png",
  "استقبال با توجه به ترجیح مشتری": "sales-new-image12.jpeg",
  "پرسش دربارهٔ کاربرد و اولویت": "sales-new-image30.png",
  "تفاوت مشتریان و دسترسی": "sales-new-image57.png",
  "شنیدن حساسیت و محدودیت کالا": "sales-new-image54.png",
  "مقایسهٔ منصفانهٔ کالا": "sales-new-image56.png",
  "برچسب، قیمت و شرایط": "sales-new-image52.png",
  "کالای ناموجود و پیشنهاد جایگزین": "sales-new-image23.png",
  "ادعاهای محصول و سلامت": "sales-new-image47.jpeg",
  "فروش بیشتر؛ گزینهٔ مناسب‌تر": "sales-new-image27.png",
  "فروش متقابل؛ کالای مکمل": "sales-new-image28.png",
  "پذیرش پاسخ منفی": "sales-new-image42.png",
  "رسیدگی به نارضایتی": "sales-new-image39.png",
  "مرجوعی و خدمات پس از فروش": "sales-new-image40.jpeg",
  "حفظ اطلاعات مشتری": "sales-new-image53.jpeg"
};
for(const group of COURSE)for(const slide of group.slides)if(Object.hasOwn(lessonImages,slide[0]))slide[2]=lessonImages[slide[0]];
