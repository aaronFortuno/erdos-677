# Regions with all exponents at least four at starts 29, 30 and 31

**Erdős 677 · Two length-seven configurations · Research draft**

Fix either ordered list of [TWENTY.md](TWENTY.md). Use the rational inputs and field $K$ of [LAYERS.md](LAYERS.md). For $a\le50$, let $\mathcal U_a$ be the set of monomials $t^v$ of degree $50-n$, $0\le n\le50-a$, with
$$
 4\le v_i,\qquad v_i+n\le M,\qquad
 v_i+v_j+n\le \begin{cases} A&i=1,\\ B&i>1 \end{cases}
 \quad(i<j).
$$
The individual bounds apply at all indices. Use the rows below.

| Start $a$ | $M$ | $A$ | $B$ | Positions in all layers | Positions at 50 |
|---:|---:|---:|---:|---:|---:|
| 31 | 30 | 38 | 39 | 50,355 | 6,294 |
| 30 | 31 | 39 | 39 | 55,055 | 6,630 |
| 29 | 32 | 39 | 40 | 58,982 | 6,895 |

[TRIPLE20.md](TRIPLE20.md) proves the triple hypothesis below for both lists. The projection calculations and resulting ranks are in [RANKS20.md](RANKS20.md).

**Reduction.** Suppose the three blocks $T_p$ for $p=2,3,4$ in [SHELL20.md, §1](SHELL20.md) have full rank for the list in question. Then every coefficient in $\mathcal U_{31}$ and $\mathcal U_{29}$ can be prescribed in $K$ by rational inputs, with zero elsewhere through degree 50. The same holds for $\mathcal U_{30}$ given the additional two-index tests in §2 below. In particular, setting the earlier layers to zero gives the full $K$-span of the terminal monomials inside $W_a$. This statement concerns the support before projection by jets.

Each region is closed under increasing any exponent through total degree 50. Hence a series starting in the region stays there. Use the label convention of [HIGHER.md, §1](HIGHER.md). At threshold $b$ set $f_i=\min(v_i,b)$ and call $i$ active if $f_i=b$. A change of label by a shift strictly increases the sum of the labels. If $q=50-\sum_i f_i$, the blocks below with $h$ active indices have the full lists of nonnegative $h$-tuples of excesses with sums from $\max(0,q-(50-a))$ through $q$. The finite checks in [w29shell.mjs](w29shell.mjs) compare every list and verify the closure and containment assertions.

A test for an interval of excess sums also covers a smaller maximum by projecting away higher targets. If the required minimum is smaller than the tested one, set those missing low totals first in increasing order and then correct the higher ones. All seven leading powers are available at these low starts and at every passive index, so the leading coefficients span $K$ by radical independence.

## 1. Starts 31 and 29

Impose first $v_i\ge5$ at $i=2,3,4$, still allowing four at index 1. This entire smaller region is available by [APEX19.md, §3](APEX19.md) at start 31 and [TWENTY.md, §3](TWENTY.md) at start 29. The new positions are the three disjoint faces $v_p=4$, $p=2,3,4$. A second exponent four would force the complementary pair sum plus $n$ to be 42. On a given face the odd index 1 has exponent at least $46-B$ and the remaining two even indices at least $46-A$, by the same complementary calculation. Any positive shift at $p$ therefore enters the smaller region.

| Start | Earlier region, all layers | Earlier region, terminal | Per new face, all layers | Per new face, terminal |
|---:|---:|---:|---:|---:|
| 31 | 42,735 | 5,400 | 2,540 | 298 |
| 29 | 48,257 | 5,767 | 3,575 | 376 |

At start 31 use threshold nine. At start 29 use threshold eight, passing to nine if the three indices other than $p$ are all active. The passive exponent four is included in $f$. The following table gives all blocks on a single new face.

| Start | Threshold | Active indices | $q$ | Blocks |
|---:|---:|---|---:|---:|
| 31 | 9 | One | 21 | 3 |
| 31 | 9 | Odd and one even | 20 | 2 |
| 31 | 9 | Both even | 20 or 21 | 2 |
| 31 | 9 | All three | 19 | 1 |
| 29 | 8 | One | 24 | 3 |
| 29 | 8 | Odd and one even | 23 | 2 |
| 29 | 8 | Both even | 23 or 24 | 2 |
| 29 | 9 | One | 21 | 3 |
| 29 | 9 | Two | 20 | 3 |
| 29 | 9 | All three | 19 | 1 |

Use the threshold-eight tests from [Wide20.cs](Wide20.cs) at start 29. They cover excess sums 3 through 24 for singletons and even pairs and 2 through 23 for pairs through index 1. At nine, [Tangent18.mjs](Tangent18.mjs) covers 3 through 21 for singletons, 2 through 20 for all pairs, and 2 through 21 for even pairs. The projection and low-start rule above covers every required variant.

At both starts the remaining triple has thresholds $(9,9,9)$ and all excess sums zero through 19. The lowest total degree is $4+9+9+9=31$. Thus this block is exactly $T_p$ including its entire prefix. Solve each face in increasing label order, finishing with its triple. Then use the earlier region to correct positive shifts at the passive indices and to supply its own desired coefficients.

## 2. Start 30

Here we subdivide all four indices together. Begin at eight. If at least three indices are active, move to nine. The following counts are over the entire region.

| Threshold | Active indices | $q$ | Blocks |
|---:|---|---:|---:|
| 8 | One | 21 through 23 | 40 |
| 8 | Pair through 1 | 20 through 23 | 30 |
| 8 | Other pair | 20 through 23 | 30 |
| 9 | None | 18 through 20 | 9 |
| 9 | One | 17 through 21 | 52 |
| 9 | Two | 16 through 20 | 54 |

With no active indices all coefficients are free by the passive powers. The singletons and even pairs at eight use the start-29 tests of §1, since the maximum needed is 23 and the minimum is at most three. At nine the same tests as in §1 apply.

For a pair through 1 at threshold eight the required new test takes bases $(8,8)$, active degrees $(31,32)$ and excess sums 3 through 23. The two remaining indices supply the degree-49 passive field by their leading powers. The active power caps at the bases are $(15,16)$. There are $47\cdot51-6\cdot49=2103$ input columns over the passive field and
$$
 7\sum_{d=3}^{23}(d+1)=2058
$$
rows. Use the full row rank test of [Layers20.cs](Layers20.cs) on each pair through 1. This one test per pair suffices for all the indicated variants. The earlier test with excesses 2 through 23 by itself would not justify dropping the inputs at excess two.

After the 215 outer blocks have been set, 26,240 positions have at least three active indices at nine. They all belong to $\mathcal U_{31}$. Indeed the label sum is at least 31, each individual exponent plus $n$ is at most $50-4-9-9=28$, and each pair sum plus $n$ is at most $50-4-9=37$. Since $\mathcal U_{31}\subset\mathcal U_{30}$, prescribe the remaining corrections there and zero on all its other positions. This leaves every previously set outer position unchanged.

## 3. Reproduction

Run the earlier tests in [APEX19.md](APEX19.md), [TWENTY.md](TWENTY.md) and [SHELL20.md](SHELL20.md), including the separate full triple verification for the hypothesis of the reduction. The additional commands are

~~~powershell
node .\w29shell.mjs
pwsh -NoProfile -File .\VerifyLayers20.ps1
~~~

The JavaScript check handles only the supports and the ranges required of the small tests. The PowerShell command includes the new rank checks for start 30. Projection ranks on the resulting terminal families are a separate step.
