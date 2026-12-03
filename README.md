# One Pan, One Perfect Omelette

This repo is my entry for the make.fun competition
"One Pan, One Perfect Omelette"
(slug `u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93`).
The challenge: write one complete omelette recipe as plain text —
exact amounts, step-by-step cooking with times and heat, two
variations and three tips for a fluffy, golden omelette that never
turns rubbery.

## The entry

> THE PERFECT ONE-PAN OMELETTE (serves 1)
>
> You need: 3 eggs, 1 tbsp butter, 1 tbsp milk, 1/4 tsp salt,
> a pinch of pepper, 30g grated cheddar, 1 tbsp chopped chives.
>
> 1. Whisk eggs, milk, salt and pepper for 20 seconds until just mixed.
> 2. Melt butter in a 20cm non-stick pan over medium heat, 1 minute,
>    until foaming but not brown.
> 3. Pour in eggs. Stir gently with a spatula for 20 seconds, then
>    leave to set for 30 seconds.
> 4. Scatter cheese and chives over one half. Fold the other half
>    over, cook 30 seconds more, then slide onto a plate.
>    Total: 3 minutes.
>
> VARIATIONS: (1) Mushroom & Swiss — sauté 50g sliced mushrooms for
> 2 minutes before the eggs, swap cheddar for Swiss. (2) Smoked salmon
> & dill — swap cheese for 30g salmon and dill, skip the extra salt.
>
> TIPS: (1) Pull the pan off the heat 10 seconds early — residual heat
> finishes it, so it stays fluffy, never rubbery. (2) Medium-low heat
> keeps it golden, never brown. (3) Serve at once; an omelette waits
> for no one.

## Why this recipe

Three eggs, one pan, three minutes: everything a beginner needs is
measured, timed and in order, with no guessing about heat or doneness.
The variations stay workable in an ordinary home kitchen, and the
tips explain the two things that make or break an omelette — pulling
it off the heat early so it finishes fluffy instead of rubbery, and
keeping the heat low enough to stay golden.

## How the program writes it out

`main.ts` holds the recipe in a single constant and checks it first:
it must be UTF-8 text of 1–1000 characters, not only white space.
If that check fails, the program throws an error and writes nothing.
Otherwise it creates the output directory — `$MAKEFUN_OUTPUT_DIR`
when that variable is set, `/output` when it is not — and writes
exactly the recipe, plus a trailing newline, to `entry.txt` inside
it. No other files are produced.

Run it with Node 22 and no dependencies:

```sh
node main.ts
```
