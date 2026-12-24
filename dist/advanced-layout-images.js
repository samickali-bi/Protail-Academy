'use strict';
const lessonImages={
  "حمل و کار در ارتفاع": "extra-culture-image91.jpeg"
};
for(const group of COURSE)for(const slide of group.slides)if(Object.hasOwn(lessonImages,slide[0]))slide[2]=lessonImages[slide[0]];
