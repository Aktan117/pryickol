#1
name = input("сенің есімің кім:")
print("сәлем ", name, "! бүгін паитынды еске түсіретін жақсы күн!")

#2
san = int(input("тез келген сан:"))
if san % 2 == 0:
    print("бул жуп сан")
else:
    print("бул таұқ сан")

#3
nambers = [12, 5, 8, 19, 3, 20, 11]
drt = []
for n in nambers:
    if n > 10:
        drt.append(n)
print(f"10-нан үлкен сандар: {drt}")