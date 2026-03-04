/* 1. for циклы: Сандарды 2-еселеп шығару */
for (let i = 1; i <= 10; i++) {
    console.log(i * 2);
  }
  
  /* 2. while циклы: 1-ден 100-ге дейінгі қосынды */
  let sum = 0;
  let num = 1;
  while (num <= 100) {
    sum += num;
    num++;
  }
  console.log("1-ден 100-ге дейінгі қосынды:", sum);
  
  /* 3. do...while циклы: 1-ден 20-ға дейінгі жұп сандардың көбейтіндісі */
  let product = 1;
  let j = 2;
  do {
    if (j % 2 === 0) {
      product *= j;
    }
    j++;
  } while (j <= 20);
  console.log("Жұп сандардың көбейтіндісі:", product);
  
  /* 4. break операторы: 0-ден бастап, 7-ге жеткенде тоқтау */
  let k = 0;
  while (true) {
    if (k === 7) {
      break;
    }
    console.log(k);
    k++;
  }
  
  /* 5. continue операторы: 0-ден 10-ға дейін, 4 пен 8-ді өткізіп кету */
  for (let m = 0; m <= 10; m++) {
    if (m === 4 || m === 8) {
      continue;
    }
    console.log(m);
  }
  