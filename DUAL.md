# The 58 missing directions and the simultaneous pair test

**Erdős 677 · Length seven · Research note for review · 29 December 2026**

## Result

For the ordered example $(5/4,5/2,6/5,15/4)$ of [LAYERS.md](LAYERS.md), put $J=J_{11}=B_7 D^4$. The rational ranks now satisfy
$$
 \dim_{\mathbb Q} J(W_{46})=246960,\qquad
 246902\le \dim_{\mathbb Q} J(W_{47})\le246960.
$$
Thus the actual rational image fills $K^{720}$ as soon as starts at 46 are allowed. As $W_{48}$ has dimension only 220,563, the latest sufficient start is **either 46 or 47**. It remains open whether $J(W_{47})$ fills the target over $\mathbb Q$. At 72,661 the rank of the reduced map $JH$ on the kernel of the reduced prefix for start 47 is exactly 246,902, including all ungrouped rows.

By [FORMAL-JETS.md](FORMAL-JETS.md), after restriction of scalars the projection therefore fills the formal quotient at order eleven. Chain data alone up through this order cannot establish a saving of central equations via that quotient in these examples. This does not assert independence of all the original equations.

### Rank gains

For this example the following table records the rank gained by each family separately over the compressed space $V$ of §1, always in reduction. Passive indices are in increasing order and $E=50-x-y$. Each input count and prefix rank is per passive root choice. Variable indices start at one.

| Active indices | Passive exponents $(x,y)$ | Drops $n$ | $E$ | Inputs | Exact and reduced prefix rank | Gain |
|---|---|---:|---:|---:|---:|---:|
| $(1,j)$, $j>1$ | $(10,10)$ | 4 | 30 | 344 | 175 | 0 |
| $(1,j)$, $j>1$ | $(9,10)$ or $(10,9)$ | 4 | 31 | 199 | 147 | 40 |
| $1<i<j$ | $(9,10)$ | 4 | 31 | 276 | 168 | 0 |
| $1<i<j$ | $(8,10)$ or $(9,9)$ | 4 | 32 | 151 | 140 | 54 |
| $(1,j)$, $j>1$ | $(9,9)$ | 5 | 32 | 199 | 189 | 58 |
| $(3,4)$ | $(8,9)$ | 5 | 33 | 151 | 150 | 49 |

Among the four-drop families take $(1,2),(1,3),(1,4)$ in that order with passive exponents $(9,10)$. The successive cumulative gains are 40, 54 and 58. These three gains are checked again using just the unswapped four-drop families. Swapping the passive exponents in any one of these families adds nothing once its original version has been included in this order. The three original tests at $(10,10)$ alone would have missed this completion. The five-drop results provide further checks.

In fact two four-drop families suffice. Use the following six samples in order,
$
 (1,2),(1,3),(1,4)\text{ at }(9,10),\qquad
 (2,3),(2,4),(3,4)\text{ at }(8,10).
$
For two distinct samples the joint gain is 58 if both are in the second triple or if the two active pairs are disjoint. In every other case the joint gain is 54. For example, $(2,3)$ and $(2,4)$ together suffice, as do $(1,2)$ and $(3,4)$. The gain spaces for $(1,2)$ and $(1,3)$ each have dimension 40, intersect in dimension 26 and together give exactly the 54-dimensional gain space for $(2,3)$, by the three pairwise ranks. This describes the reduction at this prime.

The second example $(6,12,6/5,60)$ has the same compressed rank and the 58 vectors were generated. Its final dual check is **pending verification** after loss of the local connection. The explicit gains in the driver are checks to be tested for that case. No full rational rank is asserted here for it.

## 1. Recovering a full annihilator

Use the prime $p=72661$, reduced split basis, prefixes, pivot order and compression of [JET-RANK.md](JET-RANK.md). All dual computations in §§1–3 are over this finite field. The projected coordinates have dimension $720\cdot343=246960$. The internal rows give 211,232 pivots. In the quotient of dimension 35,728, the 36,512 grouped external rows give 35,670 more pivots. Write $V$ for the resulting subspace before taking the quotient, of dimension 246,902.

[PackedRank.cs](PackedRank.cs) can now save each normalized pivot in its consumed row after computing all deferred updates to its tail. [JetDual.cs](JetDual.cs) assigns the 58 standard vectors in increasing order to the nonpivot columns. For a normalized row with pivot $i$ and tail $b_j$ it sets
$$
 v_i=-\sum_{j>i} b_j v_j
$$
in reverse pivot order. The resulting 35,728 rows of length 58 give the values of 58 functionals in quotient coordinates. The file records the sign, the two dimensions, the 58 free indices and these rows as little-endian 32-bit integers. [DualTransport.cs](DualTransport.cs) checks the identity submatrix, so the functionals are independent. It applies the same recurrence to the internal echelon rows, with these values at their unoccupied slots. This gives functionals on the full target, expressed in the basis of 720 projected monomials with 343 radical coefficients each.

## 2. Testing every external pivot separately

For basis monomial $j$, let $a_j(f)$ be the vector of functional values on its $z^f$ multiple, with $f\in(\mathbb Z/7)^3$. Let $\omega=18372$. Define
$$
 g_j(h)=343^{-1}\sum_f a_j(f)\omega^{-h\cdot f}.
$$
These are the values on the monomial at evaluation $h$ alone. The code checks the forward transform back to every original $a_j(f)$. For any other monomial $k$, solve for its projected coordinates $b_{jk}(h)$ in the 720-element basis at evaluation $h$, exactly as for [JET-RANK.md](JET-RANK.md). The functional values on that component and on the radical multiples, respectively, are
$$
 U_k(h)=\sum_j b_{jk}(h) g_j(h),\qquad
 A_k(f)=\sum_h U_k(h)\omega^{h\cdot f}.
$$
On a basis monomial use $U_j=g_j$, $A_j=a_j$. These formulas permit direct evaluation of each of the 75,026 original external pivots, including its whole tail, without reducing a new dense matrix.

All 75,026 individual results are zero. The sum of the 58-component results in each of the 36,512 groups must be zero and is checked. Together with the free-slot check and the dimension of $V$ this proves that the computed functionals form a basis of $V^\perp$. The rank of the functional values on any further list of rows is **exactly** its gain over $V$ in the reduction. Indeed the common kernel is $V$. This also explains why the rank of the values on the original external rows measures exactly any loss from grouping.

## 3. Pairs with all 343 evaluations retained

Extend the seven families of [TWELFTH.md, §2](TWELFTH.md) to the 22 choices in the table above. In each family we prescribe the two passive exponents $x,y$ and let $n=4$ or $5$. The active target sum is $E=50-x-y$. We now take **all 49 choices** of passive roots, each leaving seven compatible evaluations of the active pair. The evaluations are indexed by $h=(h_1,h_2,h_3)$ with $h_4=h_1+h_2+\epsilon h_3$ modulo seven.

For each passive variable with exponent $x$ and target root index $b$, use a selector after factoring out $t^x$ of the form
$$
 S_b(t)=\sum_{q=0}^{n-1} t^q\sum_{e=0}^6 c_{qe}(Y/X)^e .
$$
Here $d_i-2x\ge 6+2(n-1)$. Write $\lambda_j=\rho_i\omega^j$. At each $q$ take the desired coefficient (one if $j=b$ and $q=0$, zero otherwise), subtract the contributions already assigned and call the difference $r_j$. Use
$$
 c_{qe}=\tfrac17\sum_{j=0}^6 r_j\lambda_j^{-e}.
$$
The sum of powers of $\omega$ verifies the seven interpolation conditions. [DualPairs.cs](DualPairs.cs) checks them and computes the next coefficient $\eta_b(j)$ of degree $n$ on every branch, using the original branch recurrence in [TWELFTH.md, §3](TWELFTH.md).

For an active product with exponents $a,b'$ of sum $l$ and active powers $e,f$, take all terms through sum $E$ at the seven matching evaluations. The terms of sum below $E$ form the prefix, indexed by the sum, first active exponent and evaluation. At sum $E$ multiply each term by the corresponding vector $U_k(h)$ with the passive exponents $x,y$.

There are two more contributions when $l=E-n$. Write $j_1,j_2$ for the two passive root indices of $h$, with targets $b_1,b_2$. At **every** $h$ use the leading active coefficient times
$$
 \eta_{b_1}(j_1){\bf1}_{j_2=b_2}\,U_{(a,b',x+n,y)}(h)
 +{\bf1}_{j_1=b_1}\eta_{b_2}(j_2)\,U_{(a,b',x,y+n)}(h),
$$
where the tuple is written in active-then-passive order and restored to the original variable order in the code. These are all the corrections since intermediate selector coefficients vanish and the product of two corrections would require $2n$ drops. At a matching evaluation these contributions cancel for a prefix-kernel vector, but outside the seven matching evaluations they need not cancel.

Eliminate the prefix separately for each passive choice, carrying along the 58 final values. The code checks the input counts and prefix ranks in the table. The active prefix depends on the passive exponents only through their sum. Rows with zero prefix supply the gains. They are combined in one common 58-dimensional space, so intersections are counted only once.

As a control on the original seven families of [TWELFTH.md](TWELFTH.md), retain just the principal evaluation and the prescribed passive exponents and record the coefficients by first active exponent. The six families involving the first index have rank seven. The last has rank one with the exact six residues from [TWELFTH.md](TWELFTH.md) in each example. If the last control instead sums over all passive exponent positions at the principal evaluation, its rank becomes two. Recording the three passive positions separately gives rank three. Using offsets 0, 18 and 36 for the principal, first-correction and second-correction blocks gives pivots at 14, 32 and 50. This control detects omission of either correction.

A further control on the last five-drop family records the coefficient at $(14,19,8,9)$ in active-then-passive order at phases $(\lfloor t/7\rfloor,t\bmod7,0)$ for $0\le t<49$, and the two terms $(14,14,13,9),(14,14,8,14)$ at the principal phase. The code checks 49 pivots and both correction columns against residues obtained separately by direct series and dense selector interpolation.

## 4. Lifting and scope

As in [TWELFTH.md](TWELFTH.md), extend rational scalars to $L=K(\zeta_7)$, keeping all 343 evaluation components. Evaluation is an isomorphism after extension, also after the split reduction since its Fourier matrices are invertible. Every pair of passive phases extends to a Galois automorphism fixing $\zeta_7$, by independence of any three of the four radicals over the cyclotomic field. Hence all 49 choices for a family have the same characteristic-zero prefix rank, computed in [pair-lift.mjs](pair-lift.mjs). The nonzero modular minors of those full ranks allow the active kernel vectors to be lifted over the localization at the chosen prime. The selector construction also uses only units as denominators. Discard any selector product terms starting after 50, which cannot contribute to these layers. All passive mismatches vanish through layer 49, and the matching prefixes vanish by construction. Thus the resulting full outputs are reductions of elements in the scalar extension of the corresponding $J_{11}(W_{50-n})$.

The original 47–49 prefix has the exact rank 786,219 and the same reduced rank, by [LAYERS.md](LAYERS.md) and [JET-RANK.md](JET-RANK.md). The same lifting argument applies to its kernel. The polynomial-part basis there leaves a surviving layer unchanged, and the scaling of layer and input coordinates by powers of seven is invertible. The pair outputs and original outputs can therefore be tested together in the same projected target. A nonzero reduced minor lifts to characteristic zero. Rank is unchanged by field extension, giving a lower bound for the original **rational** rank. Defects computed in finite characteristic alone provide no rational upper bound.

For an equivalent rank-difference proof use only the three $(1,j)$ families with $(9,10)$ in the four-drop test. Take independent prefix blocks for the original system and the $3\cdot49$ active systems, with one common projected output obtained by summing the contributions. The prefix rank in both characteristics is $786219+3\cdot49\cdot147=807828$. The reduced total rank is $807828+246960=1054788$. A nonzero minor of that size lifts. Subtract the exact prefix rank and use containment of the resulting output in the scalar extension of $J(W_{46})$. Using just the two samples $(2,3),(2,4)$ instead gives prefix rank $786219+2\cdot49\cdot140=799939$ and total rank $1046899$. No computation of the whole prefix for start 46 is needed.

For integer exactness in the new calculations, the back substitutions accumulate at most 35,728 or 246,960 products below $p^2$ per component. The external tails are checked to have at most 30,000 entries. The transforms and projection sum at most 720 products before reduction. Per pair row the final columns have at most $7(n+1)+98$ direct contributions plus fewer than 1,000 prefix eliminations. These integer accumulations stay below $2^{53}$. All larger scalar products are first reduced using signed 64-bit arithmetic. The previous bounds on the matrix construction and elimination remain in [JET-RANK.md](JET-RANK.md).

## 5. Reproduction

Use a fresh 64-bit PowerShell 7.6 process and Node.js. The first three commands check the inherited prefix ranks and the control calculations. Choose unused filenames for the temporary dual bases. Each is about 8.3 MB and written with create-new semantics.

~~~powershell
pwsh -NoProfile -File ./VerifyLayers.ps1
if ($LASTEXITCODE) {throw 'Layer check failed'}
pwsh -NoProfile -File ./VerifyJetRank.ps1 -Stage Twelve
if ($LASTEXITCODE) {throw 'Prefix check failed'}
pwsh -NoProfile -File ./VerifyJetRank.ps1 -Stage Ceilings -Threads 2
if ($LASTEXITCODE) {throw 'Control check failed'}
foreach ($case in 'Product') {
    $file = "../jet11-$case.bin"
    pwsh -NoProfile -File ./VerifyJetRank.ps1 -Case $case -Stage Full -Threads 8 -SaveDual $file
    if ($LASTEXITCODE) {throw 'Rank check failed'}
    pwsh -NoProfile -File ./VerifyJetRank.ps1 -Case $case -Stage Dual -Threads 8 -ReadDual $file
    if ($LASTEXITCODE) {throw 'Dual check failed'}
}
~~~

To test the pending second case use `Balanced` in place of `Product`. The full step repeats the large elimination of [JET-RANK.md](JET-RANK.md). The dual step regenerates the sparse stack and checks the file against it. It can be repeated without the large elimination.
