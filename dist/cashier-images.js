'use strict';
const lessonImages={
  "ظاهر، بهداشت و مهارت‌های ارتباطی": "extra-cashier-image70.png",
  "حریم خصوصی و تمرکز": "extra-cashier-image131.png",
  "شناسهٔ کالا و خود بارکد": "extra-cashier-image18.png",
  "انواع بارکد خطی": "extra-cashier-image24.png",
  "بارکد خطی در برابر دوبعدی": "extra-cashier-image21.png",
  "ساختار برچسب وزن‌دار": "extra-cashier-image25.png",
  "تفاوت کالای بسته‌بندی ثابت و متغیر": "extra-layout-image47.jpeg",
  "اسکن و کنترل": "extra-cashier-image124.jpeg",
  "کالاهای وزنی": "extra-cashier-image30.jpeg",
  "بستن صندوق و تحویل اقلام": "extra-cashier-image56.jpeg"
};
for(const group of COURSE)for(const slide of group.slides)if(Object.hasOwn(lessonImages,slide[0]))slide[2]=lessonImages[slide[0]];
