# The triple calculation at order twenty

**Erdős 677 · Two length-seven configurations · 30 December 2026 · Research draft**

Fix the positive seventh roots of either $(5/4,5/2,6/5,15/4)$ or $(6,12,6/5,60)$. Use $K$, $R_p=\mathbb Q(\alpha_p)$ and $T_p$ as in [SHELL20.md](SHELL20.md). Each $T_p$ keeps exponent four at $p$ and uses the other three exponents from nine upwards, through total degree 50. It includes every earlier output in that range.

**Result.** For $p=2,3,4$ and both lists, the $R_p$-linear map $T_p$ has full row rank **75,460** on 77,438 inputs. This is a joint calculation with the earlier outputs retained. Consequently [SHELL20.md, §4](SHELL20.md) gives
$$
 \dim_{\mathbb Q} J_{20}(W_{28})=5779\cdot343=1\,982\,197.
$$
This is the full formal image. The obstruction in [TWENTY.md, §1](TWENTY.md) makes 28 the **latest** possible start. [RANKS20.md](RANKS20.md) also determines the ranks at starts 29 and 30.

## 1. The matrix and its dual

After deleting the passive index $p$, index the three active variables locally by $0,1,2$ in increasing order. Their degrees are $(31,32,32)$. At a start $a_i$, put $c_i=d_i-2a_i$. Use the powers $0\le e_i\le\min(6,c_i)$. A negative cap precludes that input. There are $\binom{22}{3}=1540$ output cells $a_i\ge9$, $\sum a_i\le46$, each with 49 scalar coordinates. In each input the unshifted passive powers from zero through six supply the whole field $R_p$ by rational combinations.

Use the Faber change of [LAYERS.md, §2](LAYERS.md) in the three active variables. It is triangular on this simplex by coordinatewise increase of exponents. The output change is triangular with invertible diagonal as well. Reduce at $P=72661$ as in [APEX19.md, §1](APEX19.md). The principal roots for the first three original indices are the least positive roots modulo $P$. The fourth is their prescribed product or quotient. Write $r_i$ for the active roots and $s_i$ for their signs from $(1,1,\epsilon,-1)$ with the passive index omitted. Fix the passive phase at zero. The active phases satisfy
$$
 s_0 b_0+s_1 b_1+s_2 b_2=0\bmod 7 .
$$
Let $\omega$ be the seventh root of unity used by the verifier, different from one. The one-variable coefficient at shift $d$ is
$$
 \sum_{l=0}^d F_{e_i,l}F_{c_i-e_i,d-l}
        r_i^{e_i-2l}\omega^{(e_i-2l)b_i}.
$$
Here $F_{k,l}$ is the unscaled table of [APEX19.md](APEX19.md). The code stores triples of shift, character frequency modulo seven and scalar. It multiplies three such series and discards outputs of active degree above 46. A frequency vector $w$ has key
$$
 (w_0-s_0s_2w_2,\ w_1-s_1s_2w_2)\bmod7.
$$
The 49 distinct characters form a basis, since $P\ne7$ and all seven roots are present.

Seek a functional $X$ on these output cells annihilating every input. Its entries are the values on the 49 characters in each cell. Each input gives one scalar equation, the sum of its coefficients times the corresponding values of $X$. Full rank is equivalent to triviality of this system.

## 2. Solving from the inside out

Start with all three exponents at least 13. This gives 5,880 unknowns and 3,070 equations. Solve these directly in the character basis. To enlarge the box, lower one threshold by one. Call its index $i$ and call the other two $j,k$ in cyclic order. The new input equations have the exponent at $i$ equal to the new threshold. The old equations have no contribution in the new cells, since no shift decreases an exponent.

All seven powers at $i$ are available at these thresholds, which range from 12 to 9. Take a pair input at $j,k$. For each $e=0,\ldots,6$ at $i$ first calculate the contribution $B_e$ from **positive** shifts at $i$. It only involves already expressed variables. In the verifier the inner sum contracts the one-variable shifted series against $X$ with the two pair frequencies fixed. The next sum weights this by the pair series. The result is a linear form in the previous parameters.

Combine the seven equations with coefficients
$$
 \frac{(r_i\omega^h)^{-e}}7,\qquad h=0,\ldots,6.
$$
At shift zero these give the indicator $1_{b_i=h}$. For a fixed $h$ the new unknowns in a cell are
$$
 Y_{h,a}=X(1_{b_i=h}\omega^{a b_j}),\qquad 0\le a<7.
$$
Thus a pair coefficient with frequencies $(t,l)$ contributes its scalar times
$$
 \omega^{-s_ks_i h l}Y_{h,t-s_ks_jl}.
$$
The remaining term of the equation is the indicated combination of the seven $B_e$. Solve the seven systems separately, retaining **every** compatibility equation. Recover the old character convention on the new cells using
$$
 X(\omega^{t b_j+l b_k})=\sum_{h=0}^6
       \omega^{-s_ks_i h l} Y_{h,t-s_ks_jl}.
$$
There is no second factor of $1/7$. These 49 characters cover all keys because the omitted phase $b_i$ is fixed by the other two.

For any system $M x+b=0$, the routine named Solve reduces each left side against previous normalized pivots. It applies the same operations to the expressions for $b$. With no pivot left, the resulting expression must vanish. With a new pivot, it normalizes both parts. Back substitution in decreasing pivot index supplies a new parameter at every nonpivot column. This parameterization is bijective subject to the stored equations. Earlier constraints need not be imposed until the end. In particular no numerical assumption about the dimensions of intersections among different slices enters this construction.

## 3. Counts and rank certificate

The following counts occur for each of the six maps. The last two columns count accumulated parameters and equations before the final reduction. Their difference must equal the number of outputs minus the number of inputs at each step.

| Lower bounds | Outputs | Inputs | Parameters | Equations |
|---|---:|---:|---:|---:|
| 13,13,13 | 5,880 | 3,070 | 2,810 | 0 |
| 12,13,13 | 8,085 | 4,862 | 3,223 | 0 |
| 12,13,12 | 10,780 | 6,990 | 3,790 | 0 |
| 12,12,12 | 14,014 | 10,049 | 3,965 | 0 |
| 11,12,12 | 17,836 | 13,752 | 4,084 | 0 |
| 11,12,11 | 22,295 | 17,938 | 4,357 | 0 |
| 11,11,11 | 27,440 | 23,398 | 4,357 | 315 |
| 10,11,11 | 33,320 | 29,698 | 4,357 | 735 |
| 10,11,10 | 39,984 | 36,628 | 4,357 | 1,001 |
| 10,10,10 | 47,481 | 45,175 | 4,357 | 2,051 |
| 9,10,10 | 55,860 | 54,758 | 4,357 | 3,255 |
| 9,10,9 | 65,170 | 65,118 | 4,357 | 4,305 |
| 9,9,9 | 75,460 | 77,438 | 4,357 | 6,335 |

The final 6,335 expressions are evaluated on **all** 4,357 basis vectors, in groups of 32 for efficiency. Row reduction gives the following ranks modulo 72,661.

| Passive index | First list | Second list |
|---:|---:|---:|
| 2 | 4,357 | 4,357 |
| 3 | 4,357 | 4,357 |
| 4 | 4,357 | 4,357 |

Thus $X=0$ in every case. The computation amounts to a nonzero maximal minor of each original map after scalar extension and reduction. Indeed the 49 phase evaluations split the power basis over the passive field at the indicated prime, and the character and input changes are invertible. The series use only unit denominators there. A nonzero minor lifts to characteristic zero. In particular full row rank is obtained over $R_p$, without lifting any particular modular kernel vector.

## 4. Verification

Run the earlier tests in [SHELL20.md](SHELL20.md), then in a fresh PowerShell 7 process run

~~~powershell
pwsh -NoProfile -File .\VerifyTriple20.ps1 -Threads 6
~~~

[Triple20.cs](Triple20.cs) uses the helpers in [Faces18.cs](Faces18.cs). The flags `-Sign 1`, `-Sign -1`, `-Passive 2`, `-Passive 3` and `-Passive 4` select subsets. The `-Quick` option omits the rank certificate. Use fewer threads to reduce memory consumption.

In the initial solve a coefficient receives at most $\binom{13}{6}$ reduced terms and 5,880 pivot updates. The pair systems use at most $\binom{23}{4}$ products and 1,470 updates. The program checks fewer than 100,000 terms per linear expression. The last reduction has at most 4,357 pivots. Delayed sums of these products are bounded by $100000P^2<2^{53}$. Triple products with residues less than $P$ fit in signed 64-bit arithmetic. Thus the vectorized arithmetic works on exact integers.

The object being certified is the interpolation image of the specified lists. These results do not lower the arithmetic collision bound. The work is a computational research draft for independent review.
