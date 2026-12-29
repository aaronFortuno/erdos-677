# Repairing five-drop families with independent starts at layer 49

**Erdős 677 · Length seven · Research note for review · 29 December 2026**

## Statement

For both quadruples of [COUPLED.md](COUPLED.md),
$$
 \dim_{\mathbb Q}W_{45}\ge328552.
$$
This strengthens the bound of 325,318 before projection. We now allow cancellation between an extreme family and **additional independent starts at layer 49**. These starts have different passive sums. The obstruction for the separate prefixes does not apply to this enlargement.

## 1. Paying for the residual at its final position

Take one of the twelve families omitted from the rational lower bound in [COUPLED.md, §3](COUPLED.md). Let $i<j$ be the active indices, $E=50-x-y$ and write $a,b$ for their earliest starts, so $a+b=E-5$. Use the passive series there. The ordinary prefix leaves a rational kernel of dimension $49(199-189)=490$ or $49(151-150)=49$, according as $i=1$ or $i>1$.

Only one passive series can have a nonzero term at drop four. The extra equations in degree 49 are therefore at active exponents $(a,b)$ and the following shifted passive exponents. At each position allow all raw Faber inputs **starting there** at layer 49. Their leading values span exactly the indicated numbers of radical coordinates. The five entries are in order of increasing $a$, running from 11 to 15 for $i=1$ and from 12 to 16 otherwise.

| Active indices | $E$ | $(x,y)$ | Shifted passive exponents | Available dimensions |
|---|---:|---|---|---|
| $(1,j)$ | 32 | $(10,8)$ | $(14,8)$ | 245, 343, 343, 343, 294 |
| $(1,j)$ | 32 | $(8,10)$ | $(8,14)$ | 245, 343, 343, 343, 294 |
| $1<i<j$ | 33 | $(9,8)$ | $(13,8)$ | 294, 343, 343, 343, 294 |
| $1<i<j$ | 33 | $(7,10)$ | $(7,14)$ | 245, 343, 343, 343, 245 |

For a start vector $\ell$ take $0\le e_k\le\min(6,d_k-2\ell_k)$. Count distinct triples $(e_1+e_4,e_2+e_4,e_3+\epsilon e_4)$ modulo seven. Each gives one power-basis line with nonzero rational coefficient. The relation between the four radicals has all four weights nonzero. Thus all representatives of a fixed class form a line of seven choices, and each unavailable exponent excludes one choice. In the three interior positions there are at most six exclusions in total. The endpoint counts follow by enumeration in [pair-lift.mjs](pair-lift.mjs).

At the first position for $i=1$ and both endpoints for $i>1$, **the residual is already zero**. At that earliest start the allowed numbers of powers in the original four factors, in active then passive order, are $(7,1,7,7)$ or $(1,7,7,7)$. These 343 leading powers are independent since fixing one exponent selects a unique representative of each radical class. Vanishing of the first ordinary layer forces all their coefficients to be zero. No other earliest position contributes to the same residual, which uses no active drop.

For $i=1$ at most $343-294=49$ equations remain on the 490-dimensional ordinary kernel. At least 441 dimensions therefore admit a repair. For $i>1$ all 49 dimensions admit one. A rational linear choice of repairs is available by choosing one preimage per supported basis line. There are no earlier costs. The degree-50 terms from these new inputs are part of the output.


## 2. Why the last endpoint is zero

In fact for $i=1$ the ordinary prefix itself forces the coefficients at $(15,12)$ to vanish. Group the leading values at this start into $A,B\in K$ for $e_1=0,1$ respectively. Read the ordinary prefix at $(15,12)$ and $(16,12)$, with the original passive exponents unchanged. It gives
$$
 A+B=0,\qquad 14(A+\alpha_1^{-2}B)=0.
$$
Indeed at the second position the only possible start is $(15,12)$. The first active exponent is at most 15, the second is at most 12 for a contribution there, and their starting sum is at least 27. The remaining degree at index 1 is one, so the first Faber drop is on $X_1$ or $Y_1$, respectively. Both equations are strictly below the active target 32. Since $\alpha_1^{-2}\ne1$, both values vanish. Within either group the other three powers range independently from zero to six and give a basis multiplied by a fixed nonzero scalar. Thus every input coefficient at this position vanishes.

Consequently **every** element of the ordinary kernel lifts with starts at 49 alone. A second proof using more freedom is recorded below because it gives an explicit cancellation at a deficient position.

### Alternative repair at layer 48

Even without using the second equation above, the apparent 49-dimensional obstruction could be removed. Order the indices as $(1,j,k,l)$ where $k$ is the passive index with start 10. Only $(15,12,14,8)$ at layer 49 remains to be treated. Use a further start $(14,12,14,8)$ at layer 48 with degrees $(3,8,4,16)$.

Write $s=(1,1,\epsilon,-1)$ in the original order and put $\sigma=s_k$, $\gamma=\alpha_1\alpha_k^\sigma$. We have $\gamma\in R=\mathbb Q(\alpha_j,\alpha_l)$ by the radical relation. The degree of $R$ is 49 since $K=R(\alpha_k)$ has degree 343 and a single seventh root increases degree by at most seven. Thus
$$
 K=\bigoplus_{d\bmod7} R\alpha_k^d .
$$
For given powers $(e_1,e_k)$ the leading products span the entire summand $d=e_k-\sigma e_1$ using **rational** coefficients, since $e_j,e_l$ each run from zero to six. At the deficient layer-49 position the ranges $0\le e_1\le1$, $0\le e_k\le4$ miss just $d=5$ when $\sigma=1$ and $d=6$ when $\sigma=-1$.

Choose $A$ arbitrarily in this missing summand. In the table a difference of two pairs means to take a rational combination with the indicated leading value at the first pair and subtract one with the same leading value at the second. The last column gives the resulting first drops at coordinates 1 and $k$, divided by 14.

| $\sigma$ | Difference of $(e_1,e_k)$ | Leading value used | First drops divided by 14 |
|---|---|---|---|
| $+1$ | $(2,0)-(3,1)$ | $A$ | $(A,-\alpha_k^{-2}A)$ |
| $+1$ | $(1,4)-(0,3)$ | $B=-\alpha_k^{-2}A$ | $(\alpha_1^{-2}B,-B)$ |
| $-1$ | $(2,4)-(3,3)$ | $A$ | $(A,-A)$ |
| $-1$ | $(1,0)-(0,1)$ | $B=-\alpha_k^2 A$ | $(\alpha_1^{-2}B,-\alpha_k^{-2}B)$ |

The prescribed values lie in the claimed summands by direct substitution for $d$. The first-drop formula at degree $b$ and power $e$ multiplies the leading value by $14({\bf1}_{b-e=1}+\alpha^{-2}{\bf1}_{e=1})$. For either sign the two differences have zero leading term, zero combined drop at $k$, and drop
$$
 14(1-\gamma^{-2})A
$$
at index 1. This covers the whole missing summand since $r_1r_k^\sigma\ne1$ in the two examples. The other drops land at $(14,13,14,8)$ and $(14,12,14,9)$. The complements of the four allowed exponent intervals there have total size five at each position, so all 343 classes are available for the layer-49 repair. These choices can be made rationally and linearly. Every ordinary kernel element now lifts.

## 3. Independence of the resulting forms

Project the final layer onto the positions with passive exponents exactly $(x,y)$ and active sum $E$. No repair or positive passive drop contributes there. This projection is injective on the original ordinary kernel. Indeed split the passive leading powers into phase indicators as in [COUPLED.md, §3](COUPLED.md). For each passive choice the active evaluations **through** sum $E$ are injective on all 199 or 151 inputs. To check this, [pair-lift.mjs](pair-lift.mjs) sets an artificial active target $E+1$ and six drops. The earliest sum stays $E-5$, and there are no active starts above 31 or 32 respectively. All seven evaluations are kept through degree $E$. The prefix rank modulo 72,661 equals the number of inputs for every active pair and sign. This proves injectivity in characteristic zero at the principal passive choice and hence at all choices by conjugacy. The triangular Faber change has the same vanishing test.

Use the particular subspace credited in [COUPLED.md, §§2–4](COUPLED.md), which omits all twelve families here. Its projection to each of these twelve sets of extreme positions is zero. Indeed $W_{47}$ and the four-drop families obey the stricter pair bounds, the other five-drop families have either a smaller active sum or a different passive split, and their mixed sums are at most 31. The same separation holds between distinct repaired families. A layer-48 repair has all pair sums at most $14+14+2=30$. A layer-49 repair has mixed sums at most $14+16+1=31$, passive sum at most 23 and active sum at most $E-4$. Consequently the twelve projected blocks give independent contributions modulo the credited space. We obtain
$$
 325318+6\cdot490+6\cdot49=328552.
$$

Run `node pair-lift.mjs --coupled` in addition to the checks in [COUPLED.md](COUPLED.md).

## 4. What survives in the quotient

In the quotient by $S$ of [COUPLED.md, §5](COUPLED.md) only the ordinary active output at sum $E$ remains. All repair terms belong to the pair bounds, as do terms with a positive passive drop in the initial products. We have proved that the whole ordinary kernel is available in this quotient. We may therefore apply the same passive splitting and the same active change of basis as in [COUPLED.md, §6](COUPLED.md). No incomplete phase indicator is assumed to be a full selector. We use the Vandermonde change only on the ordinary part after lifting it.

Run `pwsh -NoProfile -File ./VerifyJetRank.ps1 -Stage Boundary -Threads 4`. The first six blocks are the original families. [Boundary.cs](Boundary.cs) then tests the twelve repaired families with all 343 components. Each of the six with $E=32$ has individual modular rank 343, and each of the six with $E=33$ has individual modular rank 49. The cumulative modular rank stays at **1,155** throughout the twelve additions in both examples. This does not prove that the cumulative rational rank stays unchanged. The separate [rational obstruction](RATIONAL-45.md) bounds it by 1,183 even with the whole space $W_{45}$.
