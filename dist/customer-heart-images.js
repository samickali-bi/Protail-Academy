'use strict';
const lessonImages={
  "تجربه از برخورد آغاز می‌شود": "extra-customer-heart-image15.jpeg",
  "پاسخ کامل و ساده": "extra-customer-heart-image32.jpeg",
  "گوش دادن و حفظ آرامش": "extra-customer-heart-image25.jpeg",
  "ابراز همدلی و عذرخواهی": "extra-customer-heart-image30.jpeg",
  "یادگیری از شکایت": "extra-customer-heart-image45.jpeg"
};
for(const group of COURSE)for(const slide of group.slides)if(Object.hasOwn(lessonImages,slide[0]))slide[2]=lessonImages[slide[0]];
