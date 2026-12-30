# A rational asymmetry at order twenty

**Erdős 677 · Two length-seven configurations · Research draft**

Use $K$, $P(u,B)$ and $J=J_{20}$ from [UPPER20.md](UPPER20.md). Thus the cap on pairs through index 1 is 40, and $B$ is the other cap. Write $S(u,B)=W_{28}\cap P(u,B)$, imposing the minima and caps on the terminal form only. For either ordered list, the following are exact ranks.

| Minima | $B$ | $\dim_K J(P(u,B))$ | $\dim_{\mathbb Q}J(S(u,B))$ |
|---|---:|---:|---:|
| 5555 | 40 | 4,951 | 1,698,193 |
| 4555 | 41 | 5,313 | 1,822,359 |
| 5455 | 40 | 5,277 | 1,810,011 |
| 5455 | 41 | 5,290 | 1,814,323 |
| 4455 | 40 | 5,595 | 1,919,085 |
| 4455 | 41 | 5,642 | 1,935,206 |

The first two rows use only [TWENTY.md](TWENTY.md) and [PAIRS41.md](PAIRS41.md). The last four use full rank of $T_2$ in [SHELL20.md](SHELL20.md), the triple test of [TRIPLE20.md](TRIPLE20.md). No full triple at index 3 or 4 is required.

In particular, allowing exponent four at index 2 alone gives an image of rational codimension **147** in its $K$-span. It is not a $K$-vector space. Allowing four at index 1 alone gives the full containing image. At $B=41$ the caps already hold on $W_{28}$. Even without the triple test the extraction below gives the upper bound $1\,814\,323$ for the rational rank at 5455.

## 1. Interior images

The raw multiplicity-21 and projected kernels coincide on $P(4455,41)$ by [SHELL20.md, §3](SHELL20.md), using the 5,642 projection and the matching raw upper bound. This applies to every subspace below. For minima 5555 one can alternatively use the 5,313 projection on $P(4555,41)$. The space $P(5555,40)$ is $t^{5555} V_{30}$, so its rank is $R(30,21)=4951$.

For $P(5455,40)$ remove the common factor $t^{5455}$. In $V_{31}$ the remaining forms must vanish on the three coordinate lines with active pairs $13,14,34$. Indeed any pair through 2 already leaves at least ten powers on its complement. Put $I=(L,Q,G)$ as in [UPPER20.md, §2](UPPER20.md). The raw kernel in $V_{31}$ is $L^{11}(I^{10})_{20}$. We show that imposing the three line restrictions costs at most 36 in raw rank.

Given a degree-31 form, seek a raw kernel element matching its three line restrictions. First require divisibility by $L^{11}$ on each line, at most 33 conditions. After division the three degree-20 restrictions still agree at common vertices, since $L$ is nonzero there. At step $r=0,\ldots,9$, subtract $Q^{10-r}U_r$ from the current restrictions and divide by $L$, choosing a common degree-$r$ form $U_r$ to make the subtraction vanish at the three zeros of $L$. These marks are distinct and collinear in $V(L,t_2)$, with $Q$ nonzero. The three required values of $U_r$ cost at most two conditions for $r=0$, one for $r=1$, and none thereafter by binary interpolation. All choices can be made linearly. The remaining degree-10 restrictions agree at the vertices and lift to a common $U_{10}$ by matching monomial coefficients. Thus
$$
 L^{11}\sum_{r=0}^{10} L^r Q^{10-r}U_r
$$
gives the required kernel element subject to at most $33+2+1$ conditions. This proves a rank of at least $5313-36=5277$, matching [UPPER20.md](UPPER20.md).

Both images are attainable over the rationals. For either set of minima, reduce any monomial $t^v$ exceeding the individual maxima $(32,33,33,33)$ at index $i$ by subtracting
$$
 L^{21} t^{v-21e_i}/L_i^{21},
$$
where $L_i$ is the coefficient of $t_i$. This is a raw zero. The reduced exponent before expansion is at least 12, so all minima and all complementary lower sums of ten persist. Each other exponent after expansion is at most $50-33-4-5+21=29$. The offending exponent strictly decreases. Iteration leaves only monomials freely available in $\mathcal R_1$ for 5555 or $\mathcal R_2$ for 5455, by [SHELL20.md, §1](SHELL20.md) under the stated triple hypothesis.

## 2. A single additional line

With minima 5455 the only possible sum 41 is on pair 34, with passive exponents $(5,4)$ on indices 1 and 2. The extraction and rank test of [PAIRS41.md, §2](PAIRS41.md) apply verbatim to this split. The active prefix kernel has dimension 88 over $\mathbb Q(\alpha_1,\alpha_2)$, and the first thirteen Taylor coefficients detect it injectively. Its full $88\cdot49=4312$ rational dimensions are attainable. Indeed all positive passive shifts lie in $\mathcal R_2$ by [SHELL20.md, §3](SHELL20.md), and full $T_2$ lets us cancel them **through the terminal layer**.

In any relation modulo $J(P(5455,40))$ the corresponding degree-31 raw zero has zero restrictions on lines 13 and 14. In the expansion of §1 this forces $U_0=0$ at the two marks, hence identically. Then $U_1$ vanishes at those two marks, hence at the third by collinearity. On line 34 the restriction is therefore divisible by $L^{13}$. The first thirteen Taylor coefficients all vanish, proving independence of the 4,312 rational dimensions modulo the interior. This gives
$$
 5277\cdot343+4312=1\,814\,323 .
$$
The $K$-span gains at least $\lceil4312/343\rceil=13$ dimensions, reaching the upper bound 5,290. Its rational codimension over the attained space is $13\cdot343-4312=147$. The ambient rank 5,290 also follows independently of $T_2$ by taking the thirteen monomials with $v_3=7,\ldots,19$ on this split. After removing $t^{5455}$ their restrictions in the chart $t_4=1$ are thirteen consecutive powers starting with the second. They span the thirteen Taylor coefficients at the nonzero mark.

## 3. Both faces

By [SHELL20.md, §§3–4](SHELL20.md), full $T_2$ supplies rank 5,631 in units of 343 for the mixed space $P(4555,41)+P(5455,40)$, and 5,642 after adding the split $(5,4)$. Dropping the first-face sums of 41 from the mixed space loses at most $5313-5277=36$ units by [PAIRS41.md](PAIRS41.md). The resulting sum $P(4555,40)+P(5455,40)=P(4455,40)$ is therefore attained in projection at rank at least 5,595, matching the upper bound.
