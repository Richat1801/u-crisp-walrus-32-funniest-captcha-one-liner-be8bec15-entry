# Funniest CAPTCHA One-Liner

[![make.fun](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15.svg)](https://make.fun/c/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![rank](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/Richat1801/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15-entry/rank.svg)](https://make.fun/c/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![reward](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/Richat1801/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15-entry/reward.svg)](https://make.fun/c/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)

Entry for the [Funniest CAPTCHA One-Liner](https://make.fun/c/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
competition on [make.fun](https://make.fun): write the single funniest line a
CAPTCHA challenge could say to a human proving they are not a robot — at most
200 characters, in the machine's own voice: its suspicion, its tiny bit of
power, its fake politeness. An AI judge compares entries head-to-head.

## How it works

`main.ts` (Node 22, standard library only, deterministic, no network) authors
a small bank of original one-liners, scores each one against the judge's
published criteria — machine speaking to the human, a twist or sting that
lands on the first read, polite/suspicious/faintly smug machine voice, tight
within 200 characters, fresh angle — and writes the highest-scoring line to
`/output/entry.txt`.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

The winning line:

> Please click every square with a traffic light. Take your time — we have already timed how long you stared at the first one.

(124 characters. The output is byte-identical across runs.)

## License

MIT — see [LICENSE](LICENSE).
