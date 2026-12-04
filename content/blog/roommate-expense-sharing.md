---
title: "How to Split Rent, Bills and Groceries with Flatmates in India (2026 Guide)"
slug: roommate-expense-sharing
target_keyword: roommate expense sharing
secondary_keywords: split rent with flatmates, how to split electricity bill with roommates, PG expense sharing, flatmate expense tracker app
meta_description: "A simple, fair system to split rent, electricity, WiFi, groceries and maid salary with flatmates in India, plus a monthly settle-up routine that ends the 'kal de dunga' problem."
status: draft (2026-11-26), owner review pending
word_count: ~1,100
---

# How to Split Rent, Bills and Groceries with Flatmates in India

Living with flatmates is the cheapest way to live in Bangalore, Pune, Gurgaon or Mumbai. It is also the fastest way to discover who in your flat says "kal de dunga" and means "never".

Most flat fights are not about big money. They are about ₹340 of milk nobody wrote down, an electricity bill that jumped because one person runs the AC all night, or a WiFi recharge one person has paid for six months in a row.

This guide gives you a fair system that works for 2 to 6 flatmates, and a 10-minute monthly routine to keep it clean.

## Step 1: Agree on the rules before the first bill

Sit together once (chai works) and decide these five things. Write them in your flat's WhatsApp group so nobody can "forget" later.

1. **Rent split:** equal, or by room size?
2. **Variable bills:** electricity, gas, water. Equal by default, with an agreed exception for heavy users.
3. **Fixed services:** WiFi, maid, cook, society maintenance.
4. **Groceries:** shared kitty items vs personal items.
5. **Settle-up date:** one fixed day every month. The 1st works well because rent is due anyway.

The rules matter more than the tool. A fair rule that everyone agreed to beats a perfect formula someone imposed.

## Step 2: Split rent fairly

**Equal rooms, equal rent.** If the rooms are similar, split equally and move on.

**Different rooms, different rent.** If one room has an attached bathroom or a balcony, split by shares instead. A simple way: give each room a weight.

| Room | Weight | Share of ₹30,000 rent |
|---|---|---|
| Master bedroom (attached bath) | 4 | ₹12,000 |
| Room 2 | 3 | ₹9,000 |
| Room 3 | 3 | ₹9,000 |

Total weight is 10, so each point is ₹3,000. Agree on the weights once and use them every month.

**Security deposit:** note who paid how much on day one. When someone moves out, that record saves an argument.

## Step 3: Split electricity, gas and water

Electricity is where most flat fights start, especially in summer.

- **Default:** split equally.
- **AC exception:** if one person runs an AC much more than others, agree on a fixed extra amount or a higher share (for example 1.5 shares instead of 1). Do not try to calculate units per room every month; nobody will keep doing that.
- **Gas cylinder and water cans:** equal, whoever books them adds the expense the same day.

## Step 4: WiFi, maid, cook and maintenance

These are fixed and shared, so split them equally. The common mistake is that one person keeps paying them on their own card or UPI and nobody records it. After a few months that person is owed thousands and feels awkward asking.

Rule: **whoever pays, logs it the same day.** No exceptions.

## Step 5: Groceries without the drama

Groceries are tricky because some things are shared (milk, bread, oil, atta, cleaning supplies) and some are personal (protein powder, someone's special coffee).

- **Shared items:** split equally between everyone in the flat.
- **Personal items:** the buyer keeps them, nothing to split.
- **Mixed bills:** when one person brings back a bill with both, split it item by item. Shared items go to everyone, personal items go to the person who asked for them.

That last point fixes the classic "mera bhi le aana" problem. If your flatmate asks you to pick up their stuff, it goes on their share, not the flat's.

## Step 6: The 10-minute monthly settle-up

On your fixed date:

1. Make sure every bill of the month is logged.
2. Check the balances: who has paid more, who has paid less.
3. Settle with UPI. Don't send one amount to every flatmate. Pay the person you owe, and you're done.
4. Start the new month at zero.

Settle every month, even if the amounts are small. Small dues that roll over for three months become big dues and bad feelings.

## Tools: spreadsheet or app?

**A shared Google Sheet** works if everyone updates it. It's free and flexible, but it doesn't remind anyone, and on a phone it's painful to edit.

**An expense-splitting app** is easier day to day: add a bill in a few seconds, see balances instantly, and settle up. Popular options include Splitwise, Tricount, Settle Up and a few Indian apps.

**Full disclosure:** we built SplitPe, a free Android app made in India, for exactly this. Here is how the steps above map to it:

- Create a group with the **Home** type for your flat.
- Expense categories for **Rent, Bills and Groceries** (plus Food, Taxi and more), so the monthly chart shows where the money went.
- Split **equally, by exact amount, by percentage, by shares** (for room weights or the AC exception), or **item by item** (for mixed grocery bills).
- **Attach a photo of the bill** to any expense.
- Add a flatmate who isn't on the app yet and still include them in splits.
- Send a **payment reminder with one tap**, so you don't have to write the awkward message yourself.
- **Settle up with any UPI app** straight from the balance screen.

SplitPe has no subscription and no Pro plan. It's ad-supported: you get 5 free expenses a day, and a short ad unlocks 5 more. For most flats that is plenty, since you log a few bills a day at most.

[Download SplitPe on Google Play](https://play.google.com/store/apps/details?id=com.raotechnologies.splitpe&referrer=utm_source%3Dwebsite%26utm_medium%3Dblog)

Whatever you use, the habit is what matters: log the same day, settle on a fixed date.

## Quick answers

**Should rent always be split equally?**
Only if the rooms are similar. Use shares when one room is clearly bigger or has an attached bathroom.

**How do we handle a flatmate who never pays on time?**
Make the settle-up date a flat rule, not a personal request. When the rule says "1st of every month", a reminder feels routine, not personal.

**What if someone moves out mid-month?**
Settle their share up to the move-out date, including their part of fixed bills for that month, and return the deposit as agreed on day one.

**Do we split the maid and cook equally if one person eats out most days?**
Maid, yes. Cook is worth discussing: some flats split the cook by the number of meals each person takes.

---
*Internal links (when `/blog` is live): [Best Free Splitwise Alternative in India](./splitwise-alternative-india.md) · [How to Split Trip Expenses with Friends](./split-trip-expenses-with-friends.md)*

*Fact check (2026-11-26, app code): Home group type `src/screens/groups/CreateGroupScreen.js`; Rent/Bills/Groceries categories `src/utils/expenseCategories.js`; split methods, bill photo attach, placeholder contacts, one-tap reminder, UPI settle confirmed in Day 3–5 reports. No recurring expenses and no CSV export in the app, so the post does not claim them.*

*Update 2026-11-30: v1.5.0 code mein recurring expenses aa gaye (Weekly/Monthly, `src/utils/recurrence.js`; app khulne pe add hote hain). Play pe 1.5.0 live + crash-free confirm hone ke baad is post mein "Fixed monthly bills (rent, WiFi, house help) ko Repeat: Monthly pe daalo" section jodna. CSV export ab bhi nahi.*
