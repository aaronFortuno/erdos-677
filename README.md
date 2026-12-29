# Shared primes of disjoint intervals

**A partial result on [Erdős problem 677](https://erdosproblemaday.com/problem/677)** · 29 December 2026

Research project initiated by Aarón Fortuño. AI-assisted research draft for external review. The unrestricted conjecture remains open.

[Read the proof](PROOF.md) · [Run the checks](check.mjs) · [Sample output](sample.txt) · [Research log in Catalan](RESEARCH.md)

For a block of $k$ successive positive integers starting after $n$, write $M(n,k)$ for its least common multiple. Erdős asked if two disjoint blocks of the same length can have equal LCMs.

## What the proof gives

Write $L=\log k$ and $Z=\exp(L^{3/2}/(1000\sqrt{\log L}))$. For all sufficiently large $k$, whenever $0\le n\le Z$, $m\ge n+k$ and $\ell\ge k$, we get

$$
M(m,\ell)\nmid M(n,k).
$$

There is no upper bound on $m$ in this assertion. The proof gives no explicit starting value for $k$. It compares the new height coefficient with Theorem B of [Cheung Wang](https://github.com/Ethan-prog-netizen/erdos-677-partial-results-2026-12/blob/main/ep677/Erdos_677_Partial_Results.tex). The two results have different requirements on $k$.

The main estimate counts primes, weighted by $\log p$, in $kL<p\le kL^8$. For $kL^{10}\le m\le L^5Z$ the share of the later block's weight also dividing the earlier LCM is

$$
\frac1k\max_{1\le r<s,\ \gcd(r,s)=1}
\left|\left(\frac m s,\frac{m+k}s\right]\cap
\left(\frac n r,\frac{n+k}r\right]\right|
+O\left(\frac1{L\log L}\right).
$$

Only one small-denominator fraction can give a large overlap. At $m=2n$ this share tends to one half. At $m=2n+2k$ it vanishes exactly once $L>3$. The interval endpoints explain the difference.

## Reproduction

Run `node check.mjs` with Node.js 20 or later from the repository directory. The script uses the standard library only. Sample output was produced with Node.js 24.22.3.

- Exact arithmetic checks the numerical margins and the sum over Taylor degrees.
- For $1\le k\le8$, $k\le m\le60$, $0\le n\le m-k$, an exact sweep over rational breakpoints and a separate sum by reduced directions both evaluate (3) on the test band $(2k,7k]$. Divisibility is checked against integer LCMs. Both parts of the reduced product-defect ratio are checked against the LCM through $k-1$. Overlapping and mixed-length equalities are positive controls.
- A constructed example shows why testing one fixed collection of primes cannot settle the unrestricted problem.
- The larger illustration uses $m=6k^2$ and the shorter band $(kL,kL^2]$ for speed. It reports log-weight ratios using floating point. These small sizes lie outside the asserted asymptotic guarantee. No experiment is used to infer a theorem.

## Contribution and limits

Aarón Fortuño initiated the research and requested an independent critical check before submission. OpenAI Codex (GPT-6) selected the problem, searched the literature, developed and wrote the argument and code, and ran the experiments. A separate GPT-6 agent reviewed the proof adversarially and suggested the unrestricted-later-start corollary. The mathematical tools and antecedents are credited in the proof. Neither human peer review nor a proof-assistant verification is claimed. No claim of priority is made.
