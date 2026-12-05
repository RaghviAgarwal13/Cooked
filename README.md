# Cooked

A site for the night before an exam. You tell it when your exam is and which chapters you still haven't revised, and it tells you how cooked you are.

Live: (https://cooked-dun.vercel.app/)

## Why I made this

I feel like this is an interesting site that can make you keep track of the position you are in while preparing for an exam. It can tell you whether you are ready or you are cooked and it can motivate you to prepare well. It can be like a reality check.

## How to try it

Set an exam time a few hours from now, add four or five chapters to the checklist, and tick a couple off. Then drag the panic slider and watch what changes.

## What it does

- **Countdown** to your exam, with a name and date you set.
- **Revision checklist** with a progress bar.
- **Am I cooked?** gives a verdict from Chilled to Cooked, based on how much time you have against how much you still need.
- **Panic meter.** You set it yourself, and the whole page changes colour and mood with it. It also shows what your checklist and time left suggest, so you can see if you're panicking too much or too little.It can also change according to the topics left.
- **Game plan.** Shows the next chapter to do, a line from the coach based on your verdict, a snack suggestion based on panic and time of night, and the time you should stop studying if you want to sleep.
- **Focus timer.** A pomodoro with focus and break modes. The "Start focusing" button in the game plan starts it for you.
- Light and dark mode.

## How the verdict works

Hours needed is the number of unfinished chapters times the hours you say each one takes (1.5 by default). The ratio is hours left divided by hours needed.

| Ratio | Verdict |
|---|---|
| 1.5 or more | Chilled |
| 1 to 1.5 | Fine, stay focused |
| 0.6 to 1 | Slightly toasted |
| under 0.6 | Cooked |

If your panic is 8 or higher, the verdict moves one step worse.

The reality check on the panic meter uses the verdict from before that panic adjustment. I did it this way because otherwise panic would affect the verdict, and the verdict would then affect the suggested panic.

The sleep check is the exam time minus 6 hours of sleep and 1.5 hours to get ready. That gives the time to stop studying.

## A few things I'd point out

- **Theming.** The wrapper div has two attributes, `data-theme` (light or dark) and `data-panic` (calm, tense or storm). Each of the six combinations sets the same CSS variables, so components just use those colours and work in every combination without extra code.
- **The timer.** It stores the time it should end and works out what's left from the clock on every tick. Subtracting one second per tick drifts when the browser slows down background tabs.
- **No backend.** Everything is saved in the browser through one hook, `useLocalStorage`. I left out a server on purpose to get the logic right first.

## Built with

React, Vite and Tailwind CSS v4. Deployed on Vercel.

## Run it locally

```
npm install
npm run dev
```

## What I'd do next

- Accounts and a database, so your data follows you between devices. Only the `useLocalStorage` hook would need to change.
- A chart of how panic changes over the night.
- Replace the emojis with a proper icon set.