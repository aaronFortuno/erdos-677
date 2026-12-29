# Why the same pair selectors cannot fill order twelve

**Erdős 677 · Length seven · Research note for review · 29 December 2026**

## Statement and scope

Take either example of [DUAL.md](DUAL.md). Extend rational scalars to $L=K(\zeta_7)$, keeping all 343 components. Start with **all** of $W_{47}$ after this extension. Add every family of the following type.

* Choose two active variables. At the two passive indices choose nonnegative exponents $x,y$ and target phases, in increasing index order.
* Fix $n$ drops. Use the individual selectors of [DUAL.md, §3](DUAL.md), prescribing the phase indicators through drop $n-1$, with the full seven powers available at each step. Include the order-$n$ corrections in the output.
* For $E=50-x-y$ take every active combination starting at sums $E-n$ through $E$ whose prefix below $E$ vanishes at the seven compatible phases.

Allow all $L$-linear combinations of these outputs. The resulting space at layer 50 has dimension at most **319,480** over $L$. Consequently its $J_{12}=B_8D^4$ image has **codimension at least 20,090 in the 339,570-dimensional target**. Scalar extension preserves dimension, so this also bounds the dimension of any rational subspace whose extension lies in this construction. This is a limitation of the indicated construction. It gives no upper bound for the full rational image of $W_{45}$ or $W_{46}$ via $J_{12}$ beyond the separate field obstructions already established. In particular, coupled cancellation between different passive choices before individual active prefixes have vanished is outside the hypothesis.

## 1. Only 24 families need consideration

Starts with $n\le3$ already lie in the initial space. The full-selector requirement at a passive index $r$ with exponent $x$ is $d_r-2x\ge 6+2(n-1)$. Thus $x\le14-n$ for an even degree and $x\le13-n$ for the odd degree.

For an active pair containing the first index this gives $E\ge22+2n$ and $E-n\ge22+n$. For any other active pair it gives $E\ge23+2n$ and $E-n\ge23+n$. If $n\ge6$ the active inputs are therefore among the 99 inputs starting at sums at least 28, or the 70 starting at sums at least 29, respectively. Their evaluations below sums 32 or 33, respectively, are injective by [TWELFTH.md, §2](TWELFTH.md). This applies to every passive choice by conjugacy. Thus the active kernel is zero. For $n=4,5$, the same argument applies when $E$ exceeds 31 or 32 at four drops, or exceeds 32 or 33 at five drops, respectively.

The table exhausts the remaining possibilities. Counts are per passive phase choice. The column $b$ is the active kernel dimension (inputs minus prefix rank). At four drops, $b'$ is the kernel dimension on the subset of inputs with starts one step later. At five drops we use only the trivial deduction zero.

| Active indices | $n$ | $(x,y)$ | Families | Inputs / prefix rank | $b$ | Later inputs / rank | $b'$ | Added at most per choice |
|---|---:|---|---:|---:|---:|---:|---:|---:|
| $(1,j)$ | 4 | $(10,10)$ | 3 | 344 / 175 | 169 | 197 / 105 | 92 | 77 |
| $(1,j)$ | 4 | $(9,10),(10,9)$ | 6 | 199 / 147 | 52 | 99 / 81 | 18 | 34 |
| $1<i<j$ | 4 | $(9,10)$ | 3 | 276 / 168 | 108 | 150 / 98 | 52 | 56 |
| $1<i<j$ | 4 | $(8,10),(9,9)$ | 6 | 151 / 140 | 11 | 70 / 66 | 4 | 7 |
| $(1,j)$ | 5 | $(9,9)$ | 3 | 199 / 189 | 10 | | 0 | 10 |
| $1<i<j$ | 5 | $(8,9)$ | 3 | 151 / 150 | 1 | | 0 | 1 |

The last row includes two more families than the order-eleven verifier. Run `node pair-lift.mjs` for the exact characteristic-zero active ranks by the character and integer method of [TWELFTH.md, §3](TWELFTH.md). The later subsets are precisely the three-drop systems at the same $E$. Their original four-drop prefix has a zero initial block and the remaining conditions coincide with the three-drop prefix. A truncated active degree cutoff excludes starts above $E$, which cannot affect the output.

## 2. Passing to the quotient by the original space

For $n=4$, every member of the later kernel in the table has total start at least 47, even after multiplication by the selectors. It vanishes through layer 49 at all evaluations by construction. Its output therefore belongs to the scalar extension of $W_{47}$, whether or not its final value is zero. This statement concerns the same four-drop selectors throughout. Terms starting beyond 50 can be dropped.

The map of each active kernel into the quotient by this initial space consequently has rank at most $b-b'$. There are 49 choices of passive phases per family. Summing upper bounds is valid without independence or disjointness assumptions. The increase in dimension is at most
$$
 49(3\cdot77+6\cdot34+3\cdot56+6\cdot7+3\cdot10+3\cdot1)=33222.
$$
Add the exact 286,258 dimensions from [LAYERS.md](LAYERS.md) and subtract from $990\cdot343$. This proves the claim without relying on any modular deficiency. Allowing extra terms in a passive selector starting at relative order $n$ or later would only change the final layer by inputs starting at 50 or later, already covered by $W_{47}$.
