# The exact starting layer at order 22

**Erdős 677 · Two length-seven configurations · Computer-assisted research draft**

Use each list $(5/4,5/2,6/5,15/4)$ and $(6,12,6/5,60)$ separately. The [statement and definitions](ALTERNATING.md) fix the rational layer spaces $W_a$, the degree-343 field $K$ and $J_{22}=B_{18}D^4$. Here the jet multiplicity after differentiation is $m=19$.

**Theorem.** For each list the largest sufficient start at order 22 is **24**. More precisely,
$$
 J_{22}(W_{24})=F=J_{22}(V_{50}),\qquad
 \dim_{\mathbb Q} F=7694\cdot343=2\,639\,042,
$$
$$
 \dim_{\mathbb Q} J_{22}(W_{25})\le7693\cdot343=2\,638\,699.
$$
This extends the exact alternating pattern through order 22. It does not improve the arithmetic collision bound. The exact rank at 25 is not determined here.

## 1. Necessity and choice of support

The array has $6\binom{21}{3}=7980$ coordinates over $K$. Its unrestricted image has dimension $R(46,19)=7694$ by [FORMAL-JETS.md, §3](FORMAL-JETS.md). The 286 intrinsic dependencies are already excluded from the target. At start 25, [PATTERN.md, §§1–4, 7](PATTERN.md) bounds all pair sums by 42. The even-order obstruction gives an additional defect of at least one over $K$, even for the containing space. Nesting excludes all larger starts as well.

For sufficiency choose minima $\mu=(3,3,4,4)$. Minima $(3,4,4,4)$ would give raw rank at most $R(35,23)=7331$. With the new minima the raw rank test permits $R(36,23)=7760$. The available coefficients still have to be proved sufficient over $\mathbb Q$.

## 2. Attainability

In degree $50-n$ take
$$
 v\ge\mu,\qquad v_i+n\le M_i,\quad M=(32,33,33,33),
 \qquad v_i+v_j+n\le40\quad(i<j).
$$
[TRIPLE22.md, §§1–5](TRIPLE22.md) supplies arbitrary $K$ coefficients on this region, simultaneously for $0\le n\le26$, with rational inputs starting at 24. The new face $v_2=3$ uses all 179,046 rows of the joint map over $\mathbb Q(\alpha_2)$. In each list the dual calculation reduces to 13,461 constraints with rank 10,851 on 10,851 parameters. Cells outside the desired region are set to zero. Positive shifts are dealt with by low leading powers and then the base of [TWENTYONE.md](TWENTYONE.md). Set the output at degree 24 to zero when applying [STRIPS22.md, §1](STRIPS22.md).

Write $x=v_1+\max_{i>1}v_i$ and $y=\max_{1<i<j}(v_i+v_j)$. By [STRIPS22.md, §§2–4](STRIPS22.md) the preceding base implies that $J_{22}(W_{24})$ contains the entire projected $K$-span for $\mu$ and $(x,y)\le(42,43)$ componentwise. Up to sums 42 and individual maxima 33 the coefficients are free before projection. For sum 43 the pair calculation supplies the first thirteen Taylor coefficients with vanishing prefix. The remaining binary difference, after common monomials are removed, is a multiple of the thirteenth power of the restricted linear form. Lifting it via the linear and quadratic forms through the six points gives a raw zero of multiplicity 23 modulo the smaller support. Four derivatives leave multiplicity at least 19. This last assertion concerns projected images, without assuming that all terminal coefficients are freely available.

## 3. Projection

Use [Core22.cs](Core22.cs) at the prime 72,661 and the principal specialization for each list. The first five batches impose $v_i\le M_i$ and all batches use $v\ge\mu$. The new strips in the next two rows use active exponents at least seven. The ranks are cumulative modular lower bounds over $K$ and are the same in both computations.

| Added positions | Monomials so far | Rank |
|---|---:|---:|
| $x,y\le40,\ v_2\ge4$ | 7,534 | 6,954 |
| $x,y\le40,\ v_2=3$ | 7,911 | 7,262 |
| Remaining with $x,y\le41$ | 8,371 | 7,524 |
| $y=42,\ x\le41$ | 8,546 | 7,617 |
| $x=42,\ y\le42$ | 8,666 | 7,680 |
| $v_2+v_3=43,\ (v_1,v_4)=(3,4)$ | 8,696 | 7,693 |
| $v_2+v_4=43,\ (v_1,v_3)=(3,4)$ | 8,726 | 7,694 |

The last three ranks are exact by the two upper bounds in [STRIPS22.md, §5](STRIPS22.md) and the formal dimension. In particular both added strips matter for this construction. The comparison with a single strip keeps all other pair sums at most 42. It makes no claim that every possible construction must use these same two pairs. Three extra batches in the code add the two splits for pair $(3,4)$ and four endpoints with first active exponent six. The rank remains 7,694.

These lower bounds use the recurrence of [JET-RANK.md, §3](JET-RANK.md), with the same unit denominators as at order 21. For a jet coefficient $h_\beta$ at chart point $z$, differentiation of a homogeneous form of current degree $d$ gives
$$
 (d-|\beta|)h_\beta+
 \sum_{i=1}^{3}(1-z_i)(\beta_i+1)h_{\beta+e_i}.
$$
Let $P$ denote the operator with coefficients $|\beta|h_\beta+\sum_i(z_i-1)(\beta_i+1)h_{\beta+e_i}$. The four factors $d-P$ for $d=50,49,48,47$ commute. The code applies $P-d$ in the opposite order, giving four sign changes and the same product. After each step one can discard the highest Taylor order because a single step uses only the current and next orders. Delayed sums during elimination have fewer than 8,000 pivot contributions bounded by $72661^2$ each. The modular minor lifts to characteristic zero. Section 2 allows every $K$-coefficient in the projection, so the resulting lower bound is rational, establishing the theorem.

## 4. Reproduction

In addition to the earlier certificates cited in [TWENTYONE.md](TWENTYONE.md), [PATTERN.md](PATTERN.md) and [NEXTEDGES.md](NEXTEDGES.md), run

~~~powershell
pwsh -NoProfile -File .\VerifyTriple22.ps1 -Sign 1 -Passive 2 -Start 24 -Threads 3
pwsh -NoProfile -File .\VerifyTriple22.ps1 -Sign -1 -Passive 2 -Start 24 -Threads 3
node .\strip-supports22.mjs
node .\strips22.mjs
node .\core22.mjs
pwsh -NoProfile -File .\VerifyCore22.ps1
~~~

[core22.mjs](core22.mjs) independently enumerates the support and compares 53,200 Taylor entries with direct differentiation by the product rule at two test points. This small check does not repeat the large elimination. For the latter read the cumulative ranks in the table for each sign. The large reductions have not been independently repeated by a human or a proof assistant.
