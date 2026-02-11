# GitHub ga yuklash bo'yicha qo'llanma

Loyihangiz allaqachon Git bilan tayyorlangan (`git init`, `git add`, `git commit` qilingan). Endi uni GitHub repozitoriyangizga yuborish kerak.

Quyidagi qadamlarni **terminalda** (VS Code oynasidagi pastki qismda) bajaring:

### 1-qadam: Yuklash (Push)

Terminalga ushbu buyruqni yozib `Enter` bosing:

```bash
git push -u origin main
```

### 2-qadam: Autentifikatsiya (Kirish)

Buyruqni bosgandan so'ng, ikki xil holat bo'lishi mumkin:

**A varianti (Oson):**
Ekranda yoki brauzerda **"Sign in with your browser"** (Brauzer orqali kirish) oynasi ochiladi.
1. O'sha tugmani bosing.
2. Brauzerda GitHub profilingizga kiring va ruxsat bering ("Authorize").
3. Muvaffaqiyatli o'tgach, terminalda yuklash boshlanadi.

**B varianti (Parol so'rasa):**
Agar terminalda `Username for 'https://github.com':` deb so'rasa:
1. **GitHub username**ingizni yozing (`tolibzokir881-crypto`) va `Enter` bosing.
2. **Password** so'raganda: Bu yerga oddiy parolingiz emas, balki **Personal Access Token** kiritilishi kerak (chunki GitHub oddiy parolni qabul qilmaydi).

**Token olish (agar kerak bo'lsa):**
1. GitHub > Settings > Developer settings > Personal access tokens > Tokens (classic).
2. "Generate new token" -> "repo" huquqini belgilang -> "Generate token".
3. Tokenni nusxalab, terminaldagi Password joyiga tashlang (yozayotganda ko'rinmaydi) va `Enter` bosing.

---

Agar hammasi to'g'ri bo'lsa, terminalda quyidagicha yozuv chiqadi:
`Branch 'main' set up to track remote branch 'main' from 'origin'.`

Tabriklayman! Loyihangiz muvaffaqiyatli yuklandi. Repozitoriyangizni tekshirib ko'ring:
https://github.com/tolibzokir881-crypto/personal-link-hub
