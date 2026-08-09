#1
ast = [2, 5, 10, 15, 20, 25, 30, 35]
sih = []
ulk = []
for n in ast:
    if n < 20:
        sih.append(n)
else:
        ulk.append(n)
print({sih})
print({ulk})

#2
jas = int(input("жасыңызыды енгізіңіз:"))
if jas < 7:
     print("тегін!")
elif 7 <= jas <= 18:
     print("50% жеңілдік")
else:
     print("500тг")

#3
a = int(input("a"))
b = int(input("b"))
c = int(input("c"))
if a == b == c:
     print("тең қабырғалы")
elif a == b:
     print("тең бүиірлі")
else:
     print("әртүрлі қабырғалы")

#4
a = int(input("a"))
b = int(input("b"))
c = int(input("c"))
D = (b**2-4 * a * c)
if D > 0:
     print("2түбір бар")
elif D == 0:
     print("1түбір бар")
else:
     print("түбір жоқ")

#5
kun = int(input("апта кунің номері:"))
if kun == 6 or kun == 7:
     print("демалыс")
elif 1 <= kun <= 5:
     print("жумыс күні")
else:
     print("қате сан")

#6
hi = int(input("тез келген сан"))
if hi %3 == 0 and hi % 5 == 0:
     print("ғажасып сан")
elif hi % 3:
     print("3-ке бөлінді")
elif hi % 5:
     print("5-ке бөлінді")
else:
     print("қарапаиым сан")

#7
a = int(input("a"))
b = int(input("b"))
c = int(input("c"))
if a > b and a > c:
     print(a)
elif b > a and b > c:
     print(b)
else:
     print(c)

#8
a = int(input("a"))
b = int(input("b"))
c = int(input("c"))
if a + b >c and a + c > b and b + c > a:
     print("мұндаи ушбурыш жасауға болады")
else:
     print("мундаи ушбурыш болмаиды")

#9
ua = int(input("уақыты енгіз"))
if ua < 1:
     print("тегін")
elif 1 <= ua <= 3:
     print("500тг")
elif 3 <= ua <= 6:
     print("1000тг")
else:
     print("2000тг")

#10
lo = input("login:")
pa = int(input("parol:"))
if lo == "admin" and pa == 12345:
     print("қош келдіңіз қожаиын")
else:
     print("парол қате")

#11
pi = int(input("пин кот енгіз:"))
ba = 50000
if pi == 1999:
     print(f"сіздің шотыңызда {ba} бар")
ti = int(input("қанша ақшаалғың келеді"))
if ti > ba:
     print("ақша жеткіліксіз")
elif ti < 0:
     print("қате сума")
elif ti > 0:
     ba = ba - ti
     print(f"ақша берілді, қалдық {ba}тг")
else:
     print("кірүге тиым салынады")

#12
sas = 10
san = 0
while san != sas:
     san = int(input("сан тап:"))
     if san > sas:
          print("кішірек сан жаз:")
     elif san < sas:
          print("үлкенірек сан жаз")
     else:
          print("қутықтаимын таптың")

#13
while True:
     kosu =input("+,-,*,/,stop")
     asd = int(input())
     aias = int(input())
     if kosu == "stop":
          break
     elif kosu == "+":
          print(f"жауап:{asd + aias}")
     elif kosu == "-":
          print(f"жауап:{asd - aias}")
     elif kosu == "*":
          print(f"жауап:{asd * aias}")
     elif kosu == "/":
          print(f"жауап:{asd / aias}")
     else:
          print("қате амал")

#14
tot = [0]
while True:
     sikl = input("тещ келген сан енгіз егер exit сөзін жасаң тоқтаиды:")
     if sikl == "exit":
          tot.appand(sikl)
          print(f"кәзіргі қосынды:{tot}")
     elif sikl == "exit":
          print("сау бол")
          break
     
#15
bu = int(input("бутын сан енгіз:"))
but = int(input("бутын сан енгіз:"))
buta = int(input("бутын сан енгіз:"))
if bu * but <= bu * buta and bu * but >= but * buta:
     print(bu * but)
elif bu * but < bu * buta and bu * buta >= but *buta:
     print(bu * buta)
else:
     print(but * buta)

#16
jsa = int(input("жасыңды нгіз:"))
Truea = input("true or folse")
if Truea == "True":
     if jsa < 7:
          print("тегін")
     elif 7 <= jsa <= 18:
          print("50% жеңілдік 25тг(50тг)")
     else:
          print("50% жеңілдік 50тг(100тг)")
elif Truea == "folse":
     if jsa < 7:
          print("тегін")
     elif 7 <= jsa <= 18:
          print("50тг")
     else:
          print("100тг")
else:
     print("қате жауап")

#17
