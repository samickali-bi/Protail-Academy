'use strict';
const lessonImages={
  "پلانوگرام و اجرای واقعی": "extra-advanced-layout-image43.png",
  "نمایش کالاهای مکمل": "extra-culture-image169.png"
};
for(const group of COURSE)for(const slide of group.slides)if(Object.hasOwn(lessonImages,slide[0]))slide[2]=lessonImages[slide[0]];
