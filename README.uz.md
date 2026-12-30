# tidy-chats

**Claude Code plagini: chatlarni haqiqiy ishga qarab nomlaydi, kontekst to‘lmasdan tugamagan ishni saqlaydi va eskilarini faqat ruxsatingiz bilan arxivlaydi.**

![Chapda "continue", "push it" degan chatlar ro‘yxati, o‘ngda o‘sha chatlar "Shop: checkout page redesign" kabi tushunarli nomlar bilan.](assets/before-after.png)

[English](README.md)

U chatlaringizni o‘qiydi, keyin siz bilan birga qadam-baqadam ishlaydi:

1. **Topadi:** qaysi chat to‘lgan, tugagan yoki nomidan tushunib bo‘lmaydi.
2. **Nomlaydi:** haqiqiy ishga qarab, masalan `Do‘kon: to‘lov sahifasi dizayni`.
3. **Tugamagan ishni saqlaydi:** bir betlik `DAVOM.md` yozadi va uni kod bilan solishtiradi. Yangi chat ishni shu fayldan davom ettiradi.
4. **Arxivlaydi:** faqat siz rozi bo‘lganlarini. Hech narsa o‘chmaydi.

Faqat kompyuteringizda turgan ishni ham aytadi: commit qilinmagan o‘zgarishlar, push qilinmagan commitlar, buzilgan git papkasi.

## O‘rnatish

Claude Code’da yozing:

```text
/plugin marketplace add behruzbuilds/tidy-chats
/plugin install tidy-chats@tidy-chats
```

Keyin yangi chat ochib, "chatlarimni tartibla" deng. [Node.js](https://nodejs.org) 18 yoki yangirog‘i kerak. Git bo‘lmasa ham ishlaydi.

## Qayerda ishlaydi

| | Kompyuter ilovasi | Terminal |
|---|---|---|
| To‘lgan va noaniq chatlarni topish | Ha | Ha |
| `DAVOM.md` yozish | Ha | Ha |
| Nomlash va arxivlash | Claude o‘zi qiladi | Ro‘yxat beradi, o‘zingiz qilasiz |

## Maxfiylik

- Skript `~/.claude/projects` dagi chatlarni faqat o‘qiydi. Hech narsa yozmaydi va internetga chiqmaydi.
- U chiqargan matn, Claude o‘qigan har qanday fayl kabi, Claude bilan chatingizga tushadi. Ichida boshqa chatlaringizdan qisqa parchalar bo‘ladi.
- Ko‘p uchraydigan kalit, token va parollar yashiriladi. Filtr ba’zilarini o‘tkazib yuborishi mumkin, faqat unga ishonib qolmang.

## Cheklovlar

- Chat faylida kontekst hajmi yozilmaydi, shuning uchun "to‘lgan" degani taxminiy hisob.
- Chat faylining tuzilishi Claude Code’ning ichki ishi, u o‘zgarishi mumkin.
- Bu 0.1 versiya, hozircha faqat bitta Windows kompyuterida, 84 ta haqiqiy chatni topish va moslashtirishda sinalgan. Arxivlash qadami plagin orqali boshidan oxirigacha hali sinalmagan.

MIT litsenziyasi.
