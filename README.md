# Shared primes of disjoint intervals

**Partial results on [Erdős problem 677](https://erdosproblemaday.com/problem/677)** · 30 December 2026

Research project initiated by Aarón Fortuño. AI-assisted research draft for external review. The unrestricted conjecture remains open.

[Alternating layers and verification guide](ALTERNATING.md) · [Order 22](TWENTYTWO.md) · [Order 21](TWENTYONE.md) · [Alternating starts](PATTERN.md) · [Boundary at orders 22–25](NEXTEDGES.md) · [Rational obstruction at start 45](RATIONAL-45.md) · [Repairing five-drop families](REPAIRS.md) · [Coupled selectors and the order-twelve quotient](COUPLED.md) · [Full rational rank at order eleven](DUAL.md) · [Exact field ranks at order twelve](CUBIC.md) · [Starting layers through order eighteen](CEILINGS.md) · [Limit of the pair construction](PAIR-LIMIT.md) · [Order eleven within 58](JET-RANK.md) · [The common plane in all orders](FORMAL-JETS.md) · [Order twelve and pairs](TWELFTH.md) · [Exact layer ranks and the order-eleven quotient](LAYERS.md) · [Rational rank at order ten](TENTH-RANK.md) · [Field ranks at order eleven](ORDER-ELEVEN.md) · [The conic at order nine](NINTH.md) · [Three ranks at order ten](TENTH.md) · [Four ratios, shorter intervals](FOUR-AFFINE.md) · [Six chains and their limits](FOUR-CHAINS.md) · [First partial layer](FOUR-JETS.md) · [Eight by completing the fourth group](EIGHT.md) · [Nine in wider unions](ELEVEN.md) · [Seven disjoint triples](COVER.md) · [Shifted gcds](SHIFT.md) · [Three per short interval](POLYNOMIAL.md) · [Seventeen in wider intervals](KERNEL.md) · [Three progressions](PROGRESSIONS.md) · [Two chains](DIAGONAL.md) · [Three ratios](TRIPLES.md) · [Local counts](AFFINE.md) · [All lengths from seven](BANDS.md) · [Why a rational replacement fails](ANCHOR.md) · [Joint certificate](JOINT.md) · [Length seven](SEVEN.md) · [Rank verifier](seven.mjs) · [First proof](PROOF.md) · [Density theorem](DENSITY.md) · [Density checks](density.mjs) · [Run the checks](check.mjs) · [Sample output](sample.txt) · [Research log in Catalan](RESEARCH.md)

For a block of $k$ successive positive integers starting after $n$, write $M(n,k)$ for its least common multiple. Erdős asked if two disjoint blocks of the same length can have equal LCMs.

## Length seven, how many collisions can occur near one another?

A collision means $M(n,7)=M(m,7)$ with $0\le n$ and $m\ge n+7$. The table restricts the first centre $X=n+4$ only. The upper bounds apply to **all** collisions in the indicated interval or union combined. They do not give examples.

| Range of first centres | Lower cutoff for $N$ | Maximum proved here |
|---|---:|---:|
| $[N,N+N^{1/28200}]$ | $2^{10^8}$ | 3 |
| Width $N^{1/28500}$ at **every** $aN$, integer $1\le a\le N^{1/10000000}$ | $2^{10^8}$ | 3 |
| Width $N^{1/29000}$ at **every** $aN$, integer $1\le a\le N^{1/5000000}$ | $2^{10^8}$ | 3 |
| Width $N^{1/30000}$ at **every** $aN$, integer $1\le a\le N^{1/2000000}$ | $2^{10^8}$ | 3 |
| Width $N^{3/8}$ at 3,200,001 starts in [equation (2)](EIGHT.md), $D=5046800001$ | $2^{10^8}$ | 8 |
| Width $N^{2/5}$ at $N,469N/345,678N/345$ | $2^{10^8}$ | 8 |
| $[N,N+N^{41/100}]$ | $2^{10^8}$ | 8 |
| Width $N^{2/3}$ at $N,153N/122,188N/122,219N/122$ | $2^{10^8}$ | 14 |
| $[N,N+N^{33/40}]$ | $2^{10^8}$ | 17 |
| Width $N^{81/100}/4$ at $N,7N/4,23N/12$ | $2^{10^8}$ | 17 |
| $[N,N+N^{169/200}]$ | $2^{650000000}$ | 17 |

[A simultaneous four-point proof](FOUR-AFFINE.md) improves the width for the bound of **three** from $N^{1/38000}$ to $N^{1/28200}$ for a single interval. Separating the leading polynomial from the correction also gives the three families of intervals at multiples of $N$. The fourth row already includes $2^{50}$ separate intervals at the initial threshold. The proof uses the independence of the algebraic functions in [the earlier polynomial argument](POLYNOMIAL.md).

The earlier note limits all centres $h(L)$ together to three collisions for one integer $L\ge2^{10^8}$, where $h$ ranges over positive-leading integer polynomials of degree 1 through 400 with sum of absolute coefficients at most 21.

[Seven disjoint triples](COVER.md) give the bound of **14** at width $N^{2/3}$. They partition the 21 available labels. Each triple must omit at least one member. Overlapping triples first brought the bound to **12** at width $N^{3/8}$.

[Four groups of ratios](ELEVEN.md) improve **12 to 9** and extend the width to $N^{2/5}$. The first fourteen new exclusions give 11. Further ranks allow a direct count of $2+2+2+3$. Sharper denominator and column estimates permit the larger unions in the table. The bound also applies to the single interval $[N,N+N^{2/5}]$.

[Completing the fourth group](EIGHT.md) lowers **9 to 8** throughout those unions and gives eight at width $N^{41/100}$ for one interval. For each of seven product triples, the proof recovers 47 omitted coordinates using two restrictions of the polynomial and its behaviour at the roots of $F$. All 21 additional matrices have full retained rank modulo 31. If eight collisions occur, four ratios must satisfy one of two exact product identities.

[Six chains](FOUR-CHAINS.md) give 1,440 recoverable conditions in a four-point trial of degree nine, for either product type. The missing-monomial tests stop helping at the first viable sizes of the specified dimension count. [At the first partial layer](FOUR-JETS.md) the six chains together cannot recover any retained equation by tests on derivatives through order eight alone. [At order nine](NINTH.md), a conic forces one missing direction over the radical field. A cancellation in the previous layer restores it. For each of the two test quadruples the exact rational rank rises from 114,905 to 115,248, so these ninth-order tests alone cannot recover a central condition either. The bound at width $N^{41/100}$ remains eight.

[At order ten](TENTH.md), the ranks of the spans over the radical field rise from 484 to 494 to 504 as two preceding layers are admitted. This holds for all 2,790 ordered quadruples. [The rational certificate](TENTH-RANK.md) proves rank **172,872** on 187,173 independent inputs for the two test quadruples. The projected data are arbitrary in both cases, so the tenth-order tests alone cannot recover a central condition.

[At order eleven](ORDER-ELEVEN.md) the two examples have field ranks 555, 632, 710 and 720 as we admit monomials starting one layer earlier at each step. The [exact rational layer dimensions](LAYERS.md) are 136,178, 163,562, 220,563 and 286,258. The [rational lower bound](JET-RANK.md) for start 47 is 246,902 out of 246,960 in both cases. [Testing the missing directions](DUAL.md) proves **full rational rank 246,960 at start 46** for both examples. Two four-drop families suffice in addition to the earlier rows. Whether start 47 suffices over the rationals remains open.

[The common plane](FORMAL-JETS.md) gives an exact formula for the formal quotient in every order. The first formal defect in that quotient occurs at order 19. [At order twelve](TWELFTH.md) the two examples require a start at 45 or earlier to span all 990 projected coordinates over the radical field. Layer 45 suffices for this field span. [A cubic](CUBIC.md) gives exact field ranks **982, 985, 990** at starts 47, 46, 45. [Over the rationals](RATIONAL-45.md), even the entire start-45 space misses **at least 189 dimensions**. Its rank lies between **339,353 and 339,381** out of 339,570. [The full-rank construction](FULL-TWELVE.md) proves sufficiency at start 44 and an unprojected dimension of at least 392,686.

[The order-twelve quotient](LAYER-44.md) was the first step at start 44. Its 1,372 projected coordinates are attainable, and the earlier construction gave at least 315,581 full projected coordinates. On the entire start-47 space the projection loses at most 14 dimensions out of 286,258. Run `node layer-44.mjs` and `pwsh -NoProfile -File ./VerifyInterior.ps1 -Threads 4` for those checks.

### Rational interpolation for the two length-seven test configurations

For $(5/4,5/2,6/5,15/4)$ and $(6,12,6/5,60)$ the latest sufficient starts are now exact through order twenty-two. A larger start allows fewer inputs. These are ranks of projected linear systems. The count of at most eight collisions in a single interval of width $N^{41/100}$ is unchanged.

| Order | Start | Rational rank | Target | At the next larger start |
|---:|---:|---:|---:|---:|
| [12](FULL-TWELVE.md) | 44 | 339,570 | 339,570 | 339,353–339,381 |
| [13](FULL-THIRTEEN.md) | 43 | 452,760 | 452,760 | [451,388](W44-THIRTEEN.md) |
| [14](HIGHER.md) | 40 | 588,588 | 588,588 | 588,245 |
| [15](HIGHER.md) | 39 | 749,112 | 749,112 | at most 747,740 |
| [16](HIGHER.md) | 36 | 936,390 | 936,390 | at most 936,047 |
| [17](FACES.md) | 35 | 1,152,480 | 1,152,480 | at most 1,151,108 |
| [18](Tangent18.md) | 32 | 1,399,440 | 1,399,440 | 1,399,097 |
| [19](APEX19.md) | 31 | 1,677,956 | 1,677,956 | 1,654,289–1,676,584 |
| [20](RANKS20.md) | 28 | 1,982,197 | 1,982,197 | 1,981,854 |
| [21](TWENTYONE.md) | 27 | 2,304,960 | 2,304,960 | 2,302,559–2,303,588 |
| [22](TWENTYTWO.md) | 24 | 2,639,042 | 2,639,042 | at most 2,638,699 |

The [three coordinate faces](FACES.md) give the final 3,430 dimensions at both orders 17 and 18. The target is the rank on unrestricted degree-50 forms. At [order 19](NINETEEN.md) the raw output array has four dependencies over the radical field even on this formal space. The [first coordinate face](APEX19.md) closes the full gap at start 31. See [the interior computation](INTERIOR19.md), [a second upper bound](RAW19.md) and [the exact all-five rational ranks](FIVE19.md) for what happens if each terminal exponent is required to be at least five.

At [order 20](RANKS20.md) the array has 35 intrinsic dependencies. The [pair sums of 41](PAIRS41.md) and the [three additional faces](SHELL20.md) fill the formal image at start 28. The [triple calculation](TRIPLE20.md) uses 4,357 free parameters and 6,335 equations in each of six tests. Start 29 falls short by exactly 343 rational dimensions and start 30 by 1,372. At start 31 the remaining uncertainty is at most 686. The [restricted images](ASYMMETRY20.md) also exhibit a rational codimension of 147 inside one field span. The next-start obstructions use [pair ceilings](CEILINGS.md) and the ranks on transverse jets in [NINETEEN.md](NINETEEN.md) and [TWENTY.md](TWENTY.md).

At [order 21](TWENTYONE.md) a first exponent of three suffices together with the [two types of boundary strips](STRIPS21.md). A dual reduction leaves 8,848 equations on 7,105 parameters and proves surjectivity on 112,700 outputs in each configuration. At start 28 the rational defect is between 1,372 and 2,401.

The [alternating pattern](PATTERN.md) $a_*(k)=68-2k+(k\bmod 2)$ is exact for orders 12–22. The upper bound on the latest sufficient start extends through order 25. At order 26 the argument gives only $a\le17$ and the pattern would require $a\le16$. The [next boundary calculations](NEXTEDGES.md) give a sufficient criterion with hypotheses on the rest of the image. At [order 22](TWENTYTWO.md) the [new face](TRIPLE22.md) supplies 179,046 outputs over the passive field. The [pair strips](STRIPS22.md) raise the projection rank from 7,680 through 7,693 to 7,694 over the radical field. Start 24 gains at least 343 rational dimensions over start 25.

For the new certificates, run the following in a fresh PowerShell 7 process with Node.js 24 available.

~~~powershell
pwsh -NoProfile -File .\VerifyBox.ps1
node .\box-crosscheck.mjs
node .\order13.mjs
node .\W44.mjs
pwsh -NoProfile -File .\VerifyBox.ps1 -Triple16
node .\higher.mjs
node .\higher.mjs --second
pwsh -NoProfile -File .\VerifyFaces.ps1
pwsh -NoProfile -File .\VerifyFaces.ps1 -Second
node .\Tangent18.mjs
node .\Tangent18.mjs --second
node .\Tangent18.mjs --projection
pwsh -NoProfile -File .\VerifyFaces18.ps1
pwsh -NoProfile -File .\VerifyJetRank.ps1 -Stage Ceilings -Threads 2
pwsh -NoProfile -File .\VerifyJetRank.ps1 -Stage Nineteen -Threads 2
pwsh -NoProfile -File .\VerifyFaces18.ps1 -Order19
pwsh -NoProfile -File .\VerifyApex.ps1
pwsh -NoProfile -File .\VerifyApex.ps1 -PairsOnly
node .\Five19.mjs
node .\wide20.mjs
pwsh -NoProfile -File .\VerifyWide.ps1
# See RANKS20.md for the other order-20 tests.
node .\supports21.mjs
pwsh -NoProfile -File .\VerifyTriple21.ps1 -Threads 4
node .\strips21.mjs
node .\strips21.mjs --second
pwsh -NoProfile -File .\VerifyOrder21.ps1
pwsh -NoProfile -File .\VerifyFuture.ps1 -Threads 3
node .\pattern.mjs
pwsh -NoProfile -File .\VerifyEdges.ps1 -Threads 3
node .\nextedges.mjs
pwsh -NoProfile -File .\VerifyTriple22.ps1 -Sign 1 -Passive 2 -Threads 3
pwsh -NoProfile -File .\VerifyTriple22.ps1 -Sign -1 -Passive 2 -Threads 3
node .\strip-supports22.mjs
node .\strips22.mjs
node .\core22.mjs
pwsh -NoProfile -File .\VerifyCore22.ps1
~~~

Separate AI agents checked the order-twelve and order-thirteen arguments, including the additional boundary calculation, and reviewed the extension through sixteen. Further AI reviews checked the coordinate faces, the composition of the order-eighteen certificates, the upper bounds at order nineteen and the additional exterior relations in the first-face calculation without independently rerunning all the large calculations. At order twenty, AI reviews checked the phase transformations, linear elimination, support restrictions, raw upper bounds and combination of pair contributions. They did not independently repeat all six large rank calculations. Separate AI checks of order 21 and the order-22 gain covered the proofs, the passage to rational inputs and independent counts of the matrix sizes. These reviews did not repeat the large eliminations. The new results remain research drafts without human or proof-assistant verification.

### Earlier partial constructions

[Even all full pair selectors](PAIR-LIMIT.md) together with the entire space from start 47 leave a codimension of at least **20,090** in the rational target at order twelve. [Coupling the passive variables](COUPLED.md) gives at least **307,027** dimensions from start 46 and **325,318** from start 45 before projection, for both examples. [Adding independent starts at 49](REPAIRS.md) raises the start-45 lower bound to **328,552**. [After projection](COUPLED.md#6-testing-the-six-full-families-in-the-quotient), six families supply at least **1,155** dimensions in a 1,372-dimensional quotient. The entire start-45 space supplies at most **1,183** in this quotient. All 96 separately constrained families together with the whole start-46 space still miss **at least 49** rational dimensions. [Further necessary starting layers](CEILINGS.md) for orders 13 through 18 are 43, 40, 39, 36, 35, 32 or earlier, respectively.

[The shifted gcd proof](SHIFT.md) extends the range of the bound of **17** by using three common divisors in one of the pairs. The two modular calculations have rank 62,391 on 62,400 basis elements.

[The earlier spacing argument](KERNEL.md) reduced 18 to **17** on wider intervals. The fourth disjoint triple is $(5/3,10/3,20/3)$. The proof uses a lower bound for each common divisor, a rank calculation in seven coordinates for the extra terms and a norm estimate for the largest interval. See the [three successful rank checks](https://github.com/aaronFortuno/erdos-677/actions/runs/52527126862).

The upper bound over **all starts** remains **21**, using an external finite exclusion below the initial threshold. No such input is needed for the local statements. [Section 5 of the polynomial note](POLYNOMIAL.md) explains why all our restrictions on first centres combined still leave room for 21 labels, even with compatible elementary defect residues. It does not construct solutions to the equations.

### Earlier interval bounds

For $N\ge2^{10^8}$ the [geometric progression argument](PROGRESSIONS.md) gives **at most 18** disjoint equal-LCM pairs with first centres $X=n+4$ in

$$
[N,N+2^{-1050000}N^{11/14}].
$$

In particular the bound holds on $[N,N+N^{31/40}]$. Each of $(5/4,5/2,5)$, $(3/2,3,6)$ and $(15,30,60)$ must miss at least one ratio. The nine ratios are distinct. One modular calculation works for all three progressions. A further exclusion in §5 treats other specified directions.

The [earlier two-chain argument](DIAGONAL.md) gives **at most 20** pairs in the shorter interval

$$
[N,N+2^{-600000} N^{4/7}].
$$

This earlier interval contains $[N,N+N^{13/23}]$. The three ratios 3, 5 and 15 cannot all occur there. The proof uses two exact chains of polynomial equations to explain 47 dependent conditions in an interpolation calculation. It also gives a sufficient target for a global improvement using the additional ratio $5/3$. The target remains open.

For the same $N$ consider the much shorter intervals $[N,N+N^{1/40000}]$ of possible **first centres** $X=n+4$. The [affine spacing argument](AFFINE.md) rules out simultaneous occurrence of ratios 3, 5 and 15 in any one such interval. This extends to 152 triples of labels. Combining it with the earlier length-seven theorem gives the following local upper bounds.

| Number of intervals, with arbitrary starts above the cutoff | Maximum number of collisions in their union |
|---:|---:|
| 1 | 8 |
| 2 | 15 |
| 3 | 19 |

The [triple argument](TRIPLES.md) also gives necessary approximate relations among the log heights and excludes certain very widely separated triples. The previous numerical bounds in this section are included to trace the earlier arguments.

## Arbitrary lengths and the isolated-point problem

For each length $k\ge7$, group candidate pairs by the ratio of the two products of the entries. [The fourth note](BANDS.md) proves that for each ratio there are at most

$$
4\big(\lceil10\log_2 k\rceil+\lceil\log_2(32k)\rceil\big)
$$

collisions with $2n+k+1\ge 2^{60}k^5$. For sufficiently large $k$ the bound holds over all starts by the earlier height exclusion. The number of possible ratios grows with $k$. The proof uses a determinant for comparable sizes and a Wronskian for very different sizes.

[The method note](ANCHOR.md) explains why substituting an independent rational approximation for a second point fails over a specific range of denominator sizes. It gives separate arithmetic and interpolation obstructions, with the two relevant ranges for length seven. The [supplement](JOINT.md) proves the independence of two specific divisor classes for all 22 ratios. This closes the equality case of the Taylor cancellation argument even when using both functions together. It does not exclude an isolated collision.

## Length seven, at most one large point per ratio

For $F(x)=x(x^2-1)(x^2-4)(x^2-9)$ the [third note](SEVEN.md) proves a count on the 22 candidate curves $F(Y)=rF(X)$. For each ratio there is at most one integral point with $Y>X\ge 2^{100\,000\,000}$. The ratios 2 and 4 have at most one such point between them. Using either previously reported finite exclusion by Julsgaard or Cheung Wang below that threshold gives at most **21 disjoint equal-LCM pairs in total** at length seven. We did not rerun their searches. We have no example, and the argument cannot exclude the first point on a curve.

## Almost every starting point, all lengths at once

The [second note](DENSITY.md) bounds the number of integers $0\le n\le X$ for which **any** disjoint later block of equal or greater length can have the same LCM as a block starting at $n+1$. The upper bound is

$$
O\left(\frac{X}{\log X\,\log\log X}\right).
$$

Thus outside one set of density zero every length works simultaneously. No explicit finite percentage follows. The proof uses rational spacing, a variance bound for prime powers and a count on strictly concave curves. It is independent of the exponential-sum argument below.

## A height bound for every starting point in range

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

Run `node density.mjs` to check the second note. It tests product defects and concavity, rational spacing and LCM coverage on 14,976 block pairs, and covariance on 720 choices of two prime powers and a window length. Finite tests use small integer cutoffs to produce shared factors. A separate floating-point illustration measures the variation of the truncated sum at $X=4{,}000{,}000$.

For the third note run `node seven.mjs`. It verifies 266 full-rank assertions by exact modular elimination. See [seven-output.txt](seven-output.txt). The finite calculation applies to a whole range of ratios of logarithmic heights.

For the fourth note run `node bands.mjs`. It verifies 448 strict coefficient inequalities with arbitrary-precision integers and recomputes the count table for lengths eight, nine and ten. That table uses a previously reported finite search as input. The sign certificate is independent of it.

For the method note run `node boundary.mjs` to check the conics and quartics used in the single-function argument, which takes torsion-freeness from Julsgaard. For a self-contained certificate of the stronger joint result run `node joint.mjs`. It checks one prime per ratio, lifting section calculations modulo the square of that prime. It does not assume any previously reported point counts. Add `--controls` to check that the verifier also recognizes zero and a dependent pair.

Run `node triples.mjs` for the two triple notes. The script checks numerical inequalities, enumerates the projective triples and subsets in two ways and checks unions of up to three subsets. The analytic proofs are in the notes.

Run `node diagonal.mjs` for the arithmetic checks in the [wider-interval proof](DIAGONAL.md). For the main rank certificate run `pwsh -NoProfile -File ./VerifyDiagonal.ps1` with 64-bit PowerShell 7.6. For the second prime in §5 repeat in a fresh process with `-SecondPrime`. Each matrix occupies about 1.90 GB plus working storage. Both runs reported full rank 41,897. The small arithmetic checks alone do not verify the ranks.

Run `node progressions.mjs` for arithmetic checks and `pwsh -NoProfile -File ./VerifyProgressions.ps1` in a fresh 64-bit PowerShell 7.6 process for the [progression certificate](PROGRESSIONS.md). The latter needs about 2.98 GB of matrix storage plus working memory. It reported rank 54,439 modulo 11. The separate `ProbeChain.ps1` experiment in the research log is expected to encounter a deficient panel. It is not part of this certificate.

For [FOUR-AFFINE.md](FOUR-AFFINE.md) run `node four-affine.mjs`. For [FOUR-CHAINS.md](FOUR-CHAINS.md) run `node four-chains.mjs` and `node four-degrees.mjs`. For [FOUR-JETS.md](FOUR-JETS.md) run `node four-jets.mjs` and `node four-boxes.mjs`. Adding `--pivots` to the chain command emits explicit recoverable coordinates for two examples. These checks use small matrices of constraints on a formal layer.

For [NINTH.md](NINTH.md) and [TENTH.md](TENTH.md) use `node tenth-counts.mjs` and `pwsh -NoProfile -File ./VerifyNinth.ps1` in a fresh 64-bit PowerShell 7.6 process. The two rational rank certificates use a reduced matrix of 9,303 by 8,050 entries. No full four-point auxiliary matrix is built.

For [TENTH-RANK.md](TENTH-RANK.md) run `node tenth-family.mjs` and `pwsh -NoProfile -File ./VerifyTenth.ps1 -Threads 7`. The two large eliminations run in sequence. Each uses a 24,576 by 24,094 array, about 2.37 GB plus working storage. For [ORDER-ELEVEN.md](ORDER-ELEVEN.md) run `node order-eleven.mjs`. For [LAYERS.md](LAYERS.md) run `pwsh -NoProfile -File ./VerifyLayers.ps1` with Node.js available. This checks both examples sequentially.

For [COUPLED.md](COUPLED.md) run `pwsh -NoProfile -File ./VerifyCoupled.ps1` after the layer checks. The command verifies the active ranks, rational prefix bounds, all 96 modular increments per example in [coupled.tsv](coupled.tsv) and the extra extreme splits. Run `pwsh -NoProfile -File ./VerifyJetRank.ps1 -Stage Boundary -Threads 4` for the quotient calculation and the twelve repaired families. For [RATIONAL-45.md](RATIONAL-45.md) also run `node cubic-count.mjs`. The endpoint checks are part of `node pair-lift.mjs --coupled`.

For [JET-RANK.md](JET-RANK.md) use `pwsh -NoProfile -File ./VerifyJetRank.ps1 -Stage Quotient` and `pwsh -NoProfile -File ./VerifyJetRank.ps1 -Stage Full -Threads 8`. The full calculation packs 36,512 by 35,728 residues in about 2.77 GB, plus working space. For [FORMAL-JETS.md](FORMAL-JETS.md) and [TWELFTH.md](TWELFTH.md) use `pwsh -NoProfile -File ./VerifyJetRank.ps1 -Stage Twelve`. All three stages use the prefix rank certified by `VerifyLayers.ps1` for the layer calculations.

For the [dual verification](DUAL.md) see the two-stage commands in §5 of that note. Use `node cubic-count.mjs`, `node pair-lift.mjs` and the `Ceilings` and `Relaxed` stages of `VerifyJetRank.ps1` for the [cubic argument](CUBIC.md), [pair limits](PAIR-LIMIT.md) and [higher orders](CEILINGS.md).

Run `node kernel.mjs` to check the arithmetic for [KERNEL.md](KERNEL.md) and [POLYNOMIAL.md](POLYNOMIAL.md). For the three ranks use `pwsh -NoProfile -File ./VerifyKernel.ps1 -Case Original`, then repeat with `Odd` and `Fourth`, each in its own 64-bit PowerShell 7.6 process. Allow about 4.1 GB for the largest matrix plus working storage. Only the wider-interval argument needs these three ranks.

For [SHIFT.md](SHIFT.md) run `node shift.mjs`, then `pwsh -NoProfile -File ./VerifyShift.ps1 -Group I` and repeat with `-Group II`. Each needs about 4 GB of matrix storage. For [COVER.md](COVER.md) run `node cover.mjs` and `pwsh -NoProfile -File ./VerifyCover.ps1`. The latter runs 16 cases, using prime 37 for case 6 and prime 31 for the rest. The large eliminations require a 64-bit PowerShell 7.6 process. Sample checks alone do not prove the ranks.

For [ELEVEN.md](ELEVEN.md) run `node eleven.mjs`, `node remaining.mjs` and `pwsh -NoProfile -File ./VerifyEleven.ps1`. The latter runs 39 matrices sequentially, with about 307 MB each plus working storage. New case 26 is a separate failed control and is omitted by default.

For [EIGHT.md](EIGHT.md) run `node eight.mjs`, `node remaining.mjs` and `pwsh -NoProfile -File ./VerifyEight.ps1 -PrimeMode 31`. The two matrix sizes use about 512 and 307 MB each plus working storage. [remaining.mjs](remaining.mjs) checks the count and the extra condition on four labels. [eight.mjs](eight.mjs) includes a separate exploratory dimension count for four points.

## Contribution and limits

Aarón Fortuño initiated the research and requested an independent critical check before submission. OpenAI Codex (GPT-6) selected the problem, searched the literature, developed and wrote the argument and code, and ran the experiments. A separate GPT-6 agent reviewed the proof adversarially and suggested the unrestricted-later-start corollary. Two further independent GPT-6 reviews checked the density theorem, including one fresh review of its final argument. For length seven, separate GPT-6 reviewers examined the finite interpolation and the large-separation proof. The first reproduced all ranks by a different recurrence. The second identified a degree bound and a resultant normalization now corrected in the proof. Three additional GPT-6 reviews covered the real analysis, the large-height argument and the rational approximation obstruction. A further GPT-6 review checked the joint certificate and prompted an explicit rationality hypothesis in the statement. Four additional GPT-6 reviews covered the triple construction, multiplicity estimates, projective incidence argument and affine spacing. They prompted a correction to a scaling factor in a verifier inequality and an investigation of unions of intervals. Two GPT-6 reviewers separately examined the coefficient argument and the rank code. Their checks included the 47 omissions, the error bounds and an independent comparison of 2,765,202 matrix entries per prime. They suggested the exact ratio comparison for the two chains and a sharper spacing estimate. Two further GPT-6 reviews covered the geometric progressions, including a separate series calculation on seven complete matrix rows and small tests of both elimination paths. Three further GPT-6 reviewers covered the new ranks and code, coefficient bounds, polynomial families and short intervals. A reviewer proposed the argument using rotations at infinity and the extension to four points. The resulting proofs were checked separately, including the weighted coefficient count. Three additional GPT-6 reviewers checked the shifted and covering arguments, the switch of prime, sample matrix entries and the combinatorics. One proposed the direct proof of the bound of 12 from the twenty exclusions. Another checked it separately. For the bound of nine, separate AI reviewers checked the height estimates, the four-group argument, the matrix generation and the subset counts. The reviews of the new certificates used sample rows and did not repeat the large eliminations. For eight, independent AI checks covered the two restrictions, omitted rows, height estimates, enumeration and numerical code. A compatibility issue with the older small probe was found and corrected. Independent AI reviews of the four-point notes checked the coefficient boxes, analytic bounds, chain orientations, modular witnesses, unequal-degree counts and the first partial layer. For orders nine and ten, one reviewer checked the conic, interpolation, cancellations and dimension counts. A second reproduced both rational ranks and all order-nine field certificates by a separate computation. For order ten, the latter checked the implementation and compared entries in the two examples without independently repeating the full family of eliminations. For the subsequent rational order-ten result, independent checks covered the two full support lists, 12,096 projection entries, split transforms and synthetic tests of both elimination paths. The two large residual ranks have not been independently repeated. Another reviewer reproduced the order-eleven field ranks at a different prime. Two further reviews of the layer calculation checked the basis change and quotient argument, reproduced both stacks modulo 10,009, independently verified the selected 720 columns modulo 1,013 and compared sparse elimination against 1,500 small dense tests. The large exact eliminations have not been independently repeated in full. Two additional adversarial reviews examined the rank lifting, 23,040 Taylor entries, the packed elimination including skipped columns, the formal quotient and the active pairs. They identified two roots carried over from a different prime in an early order-twelve test. The roots and the associated output vector were corrected and both examples rerun. The large order-eleven matrices have not been independently repeated. Three further AI reviews checked the dual argument, selector corrections, exact field-rank proof and starting-layer obstructions. They independently checked the small pair ranks, the two corrections separately and 4,642 Taylor coefficients. A separate review of the coupled rank argument checked the lifting, Faber table, family counts and seven sample modular prefix calculations per example. It prompted a corrected bound on row lengths. The same reviewer checked the quotient lifting, the cubic obstruction and the disjointness argument for the other splits, without repeating the large eliminations. The review of the repairs contributed a second construction from layer 48. Independent review of the full start-45 obstruction included verification of the six endpoint ratios with a separate recurrence, the pair ceilings, the smaller fields and the intersections. The mathematical tools and antecedents are credited in the notes. Neither human peer review nor a proof-assistant verification is claimed. No claim of priority is made.
