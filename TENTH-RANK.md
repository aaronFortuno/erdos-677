# Rational surjectivity at order ten

**Erdős 677 · Length seven · Research note for review · 29 December 2026**

## Result

For both ordered quadruples
$$
(5/4,5/2,6/5,15/4),\qquad (6,12,6/5,60)
$$
the family of 187,173 rationally independent inputs of [TENTH.md, §4](TENTH.md) maps **onto all 172,872 rational coordinates** of $J_{10}=B_6D^4$. For each layer-49 correction use the lexicographically first admissible representative of the required radical class, as detailed below.

| Quantity | Three factors | Two against two |
|---|---:|---:|
| Independent inputs before projection | 187,173 | 187,173 |
| Dimensions in a simplified subfamily | 181,986 | 181,986 |
| Target coordinates filled by the basis groups | 148,778 | 148,778 |
| Additional pivots certified in the quotient | 24,094 | 24,094 |
| Rational rank | **172,872** | **172,872** |
| Kernel dimension on the 187,173-input span | 14,301 | 14,301 |

For the first two layers alone, 49 and 50, even the whole available rational space has dimension at most 163,583. Thus 48 is the latest starting layer that suffices.

The result gives $B_{10}(W_{48})+B_{10}(\ker A)=B_{10}(V)$ for these two quadruples, by the interpolation and projection argument in [NINTH.md, §1](NINTH.md) and [TENTH.md](TENTH.md). In particular no linear identity on the six tenth jets valid for the actual layers can by itself remove a retained central equation. This is not a rank assertion on the entire auxiliary matrix or on $A(W_{48})$. For all 2,790 ordered quadruples the previous **field-span** result remains available. The rational certificate here concerns only the two examples. The local bound of eight at width $N^{41/100}$ is unchanged.

## 1. Compressing the actual family

Keep the notation in those notes, in particular $s=(1,1,\epsilon,-1)$, $K=\mathbb Q(\alpha_1,\alpha_2,\alpha_3)$, $t_i=X_i^{-2}$ and $b_i=d_i-2\ell_i$ for a monomial starting at $\ell$. Write
$$
A_i=\alpha_i^{-2},\qquad c_i=2(A_i-1),\qquad
\Lambda(t)=\sum_{i=1}^4s_i c_i t_i .
$$

For a fixed starting index of sum $50-n$, $n=0,1,2$, we seek columns of the form
$$
u\,t^\ell\Lambda(t)^n .
\tag{1}
$$
The multiplier $u$ ranges over a list of radical monomials at this index. We identify multipliers differing by a nonzero rational factor, since the base field of the input space is $\mathbb Q$. In particular the class of $\prod_i\alpha_i^{e_i}$ is
$$
(e_1+e_4,e_2+e_4,e_3+\epsilon e_4)\pmod 7 .
$$
We will use only columns lying in the span of the stated 187,173 inputs. In making replacements we may use **all** the original direct inputs, including ones whose projected images are not subsequently used as pivots.

### The two differences

The direct class lists ($n=0$) are those of [four-boxes.mjs](four-boxes.mjs). For $n=1$ the distinguished coordinate is $j=1$ with $b_1=1$. For $n=2$ take the smallest $j$ among the last three coordinates with $b_j=2$. For both types order the exponent vectors on a segment by $e_j=k$ for $0\le k\le n$. They move by $s_j s$ modulo seven, and each exponent must be in $[0,\min(b_i,6)]$. Normalize all products to the same leading multiplier $u$ as at $k=0$. The weights are $(-1,1)$ for $n=1$, and $(1,-2,1)$ for $n=2$.

On dividing by the leading multiplier, the $i$-th branch factor before taking powers is
$$
1+c_i t_i+f_i t_i^2+O(t_i^3),\qquad f_i=A_i^2+4A_i-5,
$$
by substitution into $F(Y_i)=r_iF(X_i)$. A product with exponents $e$ has first coefficient $e_i c_i$, diagonal second coefficient $e_i f_i+\binom{e_i}2 c_i^2$ and mixed second coefficient $e_i e_h c_i c_h$ for distinct $i,h$.

With no wrapping of residues, the differences therefore give (1) exactly, up to the sign $s_j$ for $n=1$. For $n=2$, if the weighted sum of the three $i$-th exponents is $m_i\ne0$, the layer-49 contribution is $u m_i c_i$ at $\ell+u_i$, with $u_i$ the unit multiindex. We subtract it by adding two terms starting there with multipliers $2m_i u$ and $-2m_i u A_i$. For each of these choose the lexicographically first permitted four exponents of its radical class and rescale rationally. Both classes exist by the three-representative argument of [TENTH.md, §3](TENTH.md). Their first corrections enter layer 50 and must be included. This choice makes the original family fully specified.

### Support check

[tenth-family.mjs](tenth-family.mjs) constructs the segments, verifies the cancellations through layer 49 and subtracts the desired expression (1) in layer 50. It expands the difference in formal powers of the $A_i$, retaining a column if every surviving term is individually in the direct support of its output index. In detail the class at $u\prod_i A_i^{v_i}$ is computed by replacing the initial exponents $e_i$ by $e_i-2v_i$. We test this class against the exponents permitted at the new index, where $b_i$ has decreased by two for each increment there. This is a sufficient test. The omitted 5,187 vectors are not asserted to be redundant before projection.

| Starting layer | Original inputs | Forms (1) retained |
|---|---:|---:|
| 50 | 136,178 | 136,178 |
| 49 | 14,427 | 14,427 |
| 48 | 36,568 | 31,381 |
| Total | 187,173 | 181,986 |

The 53,488 terms used to cancel first corrections per sign are included in this calculation. They do not count as additional independent inputs. The changes from the retained original vectors to (1) only add direct vectors and rescale. The simplified family is consequently independent before projection.

### A second description of the lists

Let $\lambda=\prod_{s_i=1}\alpha_i=\prod_{s_i=-1}\alpha_i$. For the same indices take $u=\lambda^n\prod_i\alpha_i^{a_i}$, where the independent bounds are
$$
\begin{array}{ll}
n=1:&0\le a_i\le\min(6,b_i-1),\quad\text{allow also }6\text{ if }b_i=6,\\
n=2:&0\le a_i\le\min(6,b_i-2).
\end{array}
$$
The script also generates these boxes and checks equality of the two class lists at every index. In the first row a wrap uses exponents 6 and 0. Both terms of $u c_i$ at the affected index are then available directly, via exponent 0 for the unshifted class and $6-2=4$ for the shifted one.

For the second row there is a useful polynomial explanation. Put
$$
\Delta=
\prod_{s_i=1}Y_i\prod_{s_i=-1}X_i
-\prod_{s_i=-1}Y_i\prod_{s_i=1}X_i .
$$
Then $\Delta/\prod_i X_i$ begins with $\lambda\Lambda(t)$. Thus
$$
\Delta^2\prod_i X_i^{b_i-2-a_i}Y_i^{a_i}
$$
has layer 50 exactly as in (1). Powers of $Y_i$ above six can be reduced using the monic equations. The degree in each pair can only drop by even amounts or stay unchanged. This gives another way to realize the simplified forms in $W_{48}$. The explicit support check above ties them to the particular family with the specified clean-ups.

### Why the retained second differences are insensitive to the choice of representatives

The calculation fixes lexicographic representatives, but the following direct argument works for any choice of one admissible monomial per required class. For each boxed vector at $n=2$ choose the segment
$$
e_i(k)=a_i+
\begin{cases}
k & s_i=s_j,\\
2-k & s_i\ne s_j
\end{cases}
\pmod7,\qquad k=0,1,2.
$$
Here $a_j=0$. Its common class is that of $\lambda^2\prod_i\alpha_i^{a_i}$. A wrapped coordinate has $a_i=5$ or 6 and $b_i\ge a_i+2$. At an output index with two increments in that coordinate, every possible error has class $u A_i^d$, $0\le d\le2$. At cap $b_i-4$, the segment member with $e_i=0$ supplies the unshifted class, and the member with $e_i=a_i$ supplies the two shifted classes after subtracting two or four. Other coordinates remain as in that member.

For a mixed output with increments in two coordinates, the only possible factors beside $u$ are $1,A_i,A_h,A_iA_h$. If coordinate $i$ wraps, both its segment endpoints $a_i$ and $a_i-5$ allow either shift 0 or $-2$ modulo seven at cap $b_i-2$. In the other coordinate at least one endpoint works for the requested shift. Indeed if it does not wrap, its low endpoint works unchanged and its high endpoint works after subtracting two. Thus one segment member always supplies both choices simultaneously. If neither affected coordinate wraps, there is no difference to absorb in that output. The same holds for a diagonal at an unwrapped coordinate. These arguments use only the classes of the layer-49 corrections, not their particular representatives.

## 2. A quotient with 24,094 remaining coordinates

Use $p=72661$ and the split algebra of [NINTH.md, §5](NINTH.md). The three formal generators $a_i$ correspond to $\alpha_i$. Write $\rho_i$ for the smallest positive roots of $x^7=r_i$ modulo $p$ and $z_i=a_i/\rho_i$. Then $z_i^7=1$. The algebra is a product of 343 copies of $\mathbb F_p$, by evaluation at $z_i=\omega^{h_i}$ with $\omega=18372$ and $h\in(\mathbb Z/7)^3$. Monomial supports are preserved by the rescaling, with each basis vector multiplied by a unit. The code checks primality, the roots and $\omega^7=1$ for the displayed nonidentity element.

**Selecting a basis.** Group (1) by $(n,\ell)$ and order the 837 groups by decreasing number of allowed multipliers, breaking ties by increasing $n$ and then lexicographic $\ell$. Within each group order the residue triples lexicographically with entries from zero to six. For each group take the projected vector
$$
v_{n,\ell}=B_6 D^4\big(t^\ell \Lambda(t)^n\big).
$$
The 837 products involve 872 distinct ordinary monomials after expansion. We compute their images by the Taylor recurrence of [FOUR-JETS.md, §4](FOUR-JETS.md), starting at order ten.

At $h=0$ retain a group whenever its vector increases rank. The 504 selected vectors are then checked to form a basis **at every one of the 343 evaluations**. The resulting target basis is valid over the entire split algebra. This step uses the vectors without imposing support restrictions. We impose those next.

For selected group $j$ its allowed multipliers fill only its own coordinate slots with indices in its list $S_j$. There are 255 selected groups with all 343 slots. In total the selected groups fill 148,778 rational-coordinate slots after reduction. Exactly
$$
\sum_{j=1}^{504}(343-|S_j|)=24094
$$
remain to be filled. The unselected groups offer 33,208 more multiplier columns, in their original relative order. Take just the first 24,576, including part of a group if needed.

**Returning from the evaluations.** For unselected group $k$ write its vector in the selected basis at every evaluation. If $b_{jk}(h)$ is the coefficient at the $j$-th selected group, compute
$$
c_{jk}(g)=343^{-1}\sum_h b_{jk}(h)\omega^{-h\cdot g}.
$$
The script uses three length-seven inverse transforms. It skips back substitution for the 255 leading full groups, whose coordinates drop out of the quotient. A multiplier $z^e$ on the unselected column shifts the entry at missing slot $f\notin S_j$ to the coefficient $c_{jk}(f-e)$. Hence the remaining test is ordinary rank over $\mathbb F_p$ of the matrix
$$
Q_{(k,e),(j,f)}=c_{jk}(f-e)
$$
with 24,576 rows and 24,094 columns. This is the transpose of the quotient map.

**Conclusion.** The checker obtains 24,094 pivots in both examples. Thus the original reduced map has rank at least $148778+24094=172872$. All entries of the original map on the simplified columns are defined over the rational-coordinate ring with the primes $2,3,5$ inverted, by the radical basis and the monomial expansion. Reduction modulo $p$ is valid there. The split basis and Fourier operations were performed only on the reduction. A nonzero minor of the reduced map implies a nonzero minor of the rational map. This proves surjectivity and the kernel dimension in the table. The calculation uses 173,354 simplified columns for its final rank witness. Lifting them back to the original family may also use direct columns outside this selection.

## 3. Reproduction and safeguards

Use a fresh 64-bit PowerShell 7.6 process with Node.js available.

```powershell
node tenth-family.mjs
pwsh -NoProfile -File ./VerifyTenth.ps1
```

[VerifyTenth.ps1](VerifyTenth.ps1) reads [tenth-family.mjs](tenth-family.mjs) and compiles [TenthRank.cs](TenthRank.cs) with [Ninth.cs](Ninth.cs). The default runs the two examples in sequence. The large integer array alone occupies about 2.37 GB including two zero padding columns. Allow extra space for the runtime, coefficient tables and panel buffers.

- `-Case Product` or `-Case Balanced` selects one quadruple.
- `-Stage Basis` checks the family and basis selection at the first evaluation.
- `-Stage Split` also solves all 343 systems and performs the inverse transforms.
- `-Stage Full` is the default and is needed for the rank proof. `-Threads 7` selects the worker limit used for the reported runs. `-Scalar` disables the explicit vector path.

The elimination works in panels of at most 224 columns. Rows are exchanged in the panel and in the full matrix together. The eliminated entries store the additive multipliers. Each pivot tail receives all deferred updates from previous pivots in the panel before that tail is normalized. The remaining tails are updated by integer matrix multiplication in blocks of four rows and eight columns. The final partial panel has no trailing update. The two padding columns are never used as pivots. A missing pivot causes failure.

The small matrices use the bounds in [NINTH.md, §6](NINTH.md) with at most 504 pivot steps. The projection of a shape adds at most 16 products of two residues. The Taylor recurrence uses at most $50p+30p^2$ before reduction, with initial triple products below $p^3$. A length-seven transform sum stays below $7p^2$. The full array holds reduced nonnegative integers. Each large panel update accumulates at most 224 products of reduced integers before reduction. All these operations fit signed 64-bit integers where used and all integer-valued binary64 operations stay below $2^{53}$ in magnitude. In particular the fused multiply-add path is exact. No floating-point tolerance is involved.
