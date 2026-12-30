# A nonfirst exponent three at order twenty-two

**Erdős 677 · Restricted calculation for length seven · Research draft**

Consider separately the ordered lists $(5/4,5/2,6/5,15/4)$ and $(6,12,6/5,60)$ of [LAYERS.md](LAYERS.md). Write $K$ for its degree-343 field of positive seventh roots, $\alpha_i$ for the roots and $R=\mathbb Q(\alpha_2)$. Keep exponent three at index 2 and take active indices $(1,3,4)$ of degrees $(31,32,32)$. At these active indices use all starting exponents $a_i\ge7$, $\sum a_i\le47$, with powers from zero through $\min(6,d_i-2a_i)$. A negative cap precludes that input. Rational combinations in the passive factor at exponent three supply all scalars in $R$.

## 1. Scope of the block

The map $T$ records the output at every active exponent triple with entries at least seven and total at most 47, still at passive exponent three. There are $49=[K:R]$ scalar rows per cell. The dimensions over $R$ are
$$
 \#\text{outputs}=49\binom{29}{3}=179046,\qquad
 \#\text{inputs}=54\cdot58^2=181656.
$$
Indeed the odd active factor has 54 choices of starting exponent and power together. The even ones have 58 each. Their maximal starting exponents $15,16,16$ sum to 47, so every such combination is admitted.

The earliest total degree is $7+7+7+3=24$. Active sum 47 corresponds to terminal degree 50 and contributes $\binom{28}{2}=378$ cells. Thus 160,524 of the 179,046 rows are earlier outputs. All ranks in the test concern this joint map. None measures the rank after applying $J_{22}$.

For each list reaching full row rank, the consequences of §§3–4 apply to that list separately. The final ranks for both lists are recorded in §5.

**Verified cases.** For each list, the starting cutoff 24 and passive index 2, the joint row rank is **179,046** over $R$. In particular the 378 terminal cells of this face are arbitrary over $K$ with vanishing prefix. This establishes the free region in §4 for that list. See §5 for the final rank check.

## 2. Elimination

Use the dual calculation of [TRIPLE20.md, §§1–2](TRIPLE20.md), now through active degree 47. The Faber substitution remains triangular because every later exponent stays above its lower limit. Use modulus 72,661 with the principal roots and the seventh root of unity from that calculation. The active signs are $(1,1,-1)$ and $(1,-1,-1)$ respectively. Fix the passive phase at zero. The 49 characters are indexed by eliminating the third active phase. The code counts the active indices from zero.

The maximal shift is 26. The largest initial cap is 18. To get Faber rows 16 through 18, multiply the first row of positive degree by the previous row and successively eliminate the lower nonnegative Laurent powers. The starting polynomial $X C_{k-1}(X)$ is monic of degree $k$ with the required parity. Subtraction of the already available $C_{k-2j}$ produces precisely $C_k$, since the nonnegative part in the Laurent variable is then just its leading monomial.

Start with active exponents at least 13, using a direct solve on excess through 8. Lower thresholds successively on axes $0,2,1$ at each level down to seven. Every frozen exponent between seven and twelve admits all seven powers. Consequently the seven phase-indicator combinations, the reconstruction of characters and the retention of all compatibility equations work exactly as in [TRIPLE20.md](TRIPLE20.md). Each row of the table is cumulative.

| Active minima | Outputs | Inputs | Parameters | Equations |
|---|---:|---:|---:|---:|
| 13,13,13 | 8,085 | 3,072 | 5,013 | 0 |
| 12,13,13 | 10,780 | 4,864 | 5,916 | 0 |
| 12,13,12 | 14,014 | 6,992 | 7,022 | 0 |
| 12,12,12 | 17,836 | 10,051 | 7,785 | 0 |
| 11,12,12 | 22,295 | 13,754 | 8,541 | 0 |
| 11,12,11 | 27,440 | 17,940 | 9,500 | 0 |
| 11,11,11 | 33,320 | 23,400 | 9,920 | 0 |
| 10,11,11 | 39,984 | 29,700 | 10,284 | 0 |
| 10,11,10 | 47,481 | 36,630 | 10,851 | 0 |
| 10,10,10 | 55,860 | 45,177 | 10,851 | 168 |
| 9,10,10 | 65,170 | 54,760 | 10,851 | 441 |
| 9,10,9 | 75,460 | 65,120 | 10,851 | 511 |
| 9,9,9 | 86,779 | 77,440 | 10,851 | 1,512 |
| 8,9,9 | 99,176 | 90,992 | 10,851 | 2,667 |
| 8,9,8 | 112,700 | 105,468 | 10,851 | 3,619 |
| 8,8,8 | 127,400 | 122,247 | 10,851 | 5,698 |
| 7,8,8 | 143,325 | 140,454 | 10,851 | 7,980 |
| 7,8,7 | 160,524 | 159,732 | 10,851 | 10,059 |
| 7,7,7 | 179,046 | 181,656 | 10,851 | 13,461 |

[Triple22.cs](Triple22.cs) stores each linear combination as a list of pairs. Seventeen bits encode a reduced multiplier and 23 bits encode a source index. Both limits are checked. The program identifies each source's last consumer before assigning scratch slots. A slot can be reused only after that consumer has read it. The free variables and the final constraint values are retained. For the first list the computation uses 1,734,323 nodes and 206,802,696 terms, with 192,939 slots including the zero slot. The second list uses 206,793,250 terms and the same numbers of nodes and slots.

Evaluate all 10,851 basis vectors in 340 groups of at most 32. For final row reduction, each new batch first uses the largest contiguous initial segment of the existing pivots. Within a panel of up to 48 pivots, reduce the panel entries first and store the elimination factors. The remaining columns receive the sum of those same multiples of the corresponding pivot rows before the next panel. Clearing the panel then gives exactly ordinary forward elimination because each normalized pivot has zeros before its leading entry. The remaining pivots are handled one input row at a time, retaining independence even if a pivot position is missing. Two small tests compare the rank from this implementation to the earlier scalar procedure, including repeated rows and missing pivots.

The direct solve involves at most $\binom{14}{6}$ reduced initial terms per cell plus 8,085 pivot updates. The three new Faber rows also agree through shift 26 with a direct calculation beginning with powers of the inverse branch series. Each pair solve has at most $\binom{30}{4}$ initial products and $7\binom{28}2=2646$ pivots. Each gate has fewer than 100,000 terms, and each residual column receives at most 10,851 updates from reduced pivots. Thus the delayed sums are bounded by $100000\cdot72661^2<2^{53}$. Triple products of reduced residues fit in signed 64-bit arithmetic. Column indices and the modular reduction of the branch series are unchanged from [TRIPLE20.md](TRIPLE20.md).

## 3. Effect of moving the starting layer

At start 25 only the first active cell is lost, removing 343 columns and 49 rows. At start 26 the first four active cells are lost, removing 1,372 columns and 196 rows. For a full-rank $T$, deleting these inputs therefore leaves possible defects at most $343-49=294$ and $1372-196=1176$ over $R$, respectively. Indeed the remaining inputs have zero entries on the deleted rows. The same defects bound the losses in the terminal subspace with earlier outputs set to zero by the rank-nullity formula. In rational units these losses are at most $6\cdot343$ and $24\cdot343$, respectively.

The earlier outputs themselves are all attainable, even before testing the full degree-47 map. At active totals 24 through 46, apply [SHELL20.md, §1](SHELL20.md) on the face with fixed exponent four. The active map up to total 46 is the same at fixed exponent three. Restrict its active starts to at least seven. This leaves precisely the cells with active exponents at least seven in the stated range, since at active sum $46-n$ no active exponent plus $n$ exceeds 32 and no active pair plus $n$ exceeds 39. In the first subdivision at $(7,8,8)$ the only possible frozen coordinates are even indices at seven. Freezing both leaves an odd singleton of excess through 25 beginning at three. Freezing one leaves an odd-even pair of excess through 24 beginning at two. The latter follows from the test through 25 beginning at three by projecting away the last output and restoring the low starts. Subsequent subdivisions are unchanged. Any added totals 21 through 23 have active entries from seven to nine. Prescribe these in increasing total degree using all seven leading powers, then correct the remaining cells.

A positive passive shift gives exponent at least four there and keeps active exponents at least seven. In degrees 25 through 27 the passive exponent is at most six and all active exponents at most nine. These cells can be cancelled in increasing degree by all leading powers. The same minima hold for their higher terms. At degree $50-n\ge28$ the passive exponent plus $n$ is at most 29. Each active exponent plus $n$ is at most 32, each active pair plus $n$ at most 39, and each mixed pair plus $n$ at most 36. Thus all remaining shifted cells can be cancelled simultaneously by the free region of [SHELL20.md](SHELL20.md). The same proof works with only degrees at least 25 or 26 when one has chosen the corresponding narrower starting cutoff.

There are exactly $\sum_{s=0}^{26}\binom{s+2}{2}(26-s)=23751$ choices of active cell and positive passive shift. Of these, $\sum_{s=0}^{2}\binom{s+2}{2}(3-s)=15$ occur before degree 28. This count uses the excess $s$ above the three starting exponents seven. It includes every case of the return argument, even when the unshifted prefix vanishes through cancellations.

## 4. Enlarging the region of free coefficients

Suppose $T$ has full row rank for a given list. Then on that list the whole region
$$
 |v|=50-n,\qquad 0\le n\le26,\qquad
 v\ge(3,3,4,4),\qquad v_i+n\le M_i,\qquad
 v_i+v_j+n\le40\quad(i<j),\quad M=(32,33,33,33)
$$
can be prescribed freely from start 24, including setting all earlier layers to zero. This uses the free region with minimum $(3,4,4,4)$ at start 28 in [TWENTYONE.md](TWENTYONE.md).

Indeed every pair has complementary sum at least ten, so at $v_2=3$ each other exponent is at least seven. These cells are contained in $T$. The only omitted cells of $T$ have active exponents $(33-n,7,7)$ and can be set to zero as well. If the first maximum is raised to 33 on the $v_2=3$ face alone, these cells can instead be used. Positive shifts at index 2 are handled by §3. Next prescribe the remaining cells with $v_2\ge4$ up to degree 27. All their exponents are at most $33-23=10$, so the leading powers suffice. The region with $v_2\ge4$ is closed under shifts through degree 50. Its cells from degree 28 onwards are precisely the cited free region. This gives arbitrary $K$ coefficients using rational inputs throughout.

This is the base hypothesis of [STRIPS22.md, §1](STRIPS22.md) for $\mu=(3,3,4,4)$, by also setting degree 24 to zero when only degrees 25 through 50 are required. The inputs may still start in degree 24. Nothing in this transfer assumes a free face at exponent three for index 2 with inputs restricted to start 28.

## 5. Reproduction

Run in a fresh PowerShell 7 process from the repository directory. The two invocations use different lists.

~~~powershell
pwsh -NoProfile -File .\VerifyTriple22.ps1 -Sign 1 -Passive 2 -Start 24 -Threads 3
pwsh -NoProfile -File .\VerifyTriple22.ps1 -Sign -1 -Passive 2 -Start 24 -Threads 3
~~~

For each invocation the residual matrix has 13,461 rows, 10,851 columns and rank **10,851** modulo 72,661. The only functional annihilating the joint map is therefore zero. The change to split phases is invertible over this residue field and the Faber changes use only unit denominators, as in [TRIPLE20.md](TRIPLE20.md). A nonzero maximal minor lifts to characteristic zero. In particular this is a full-rank assertion with the earlier outputs retained. It does not rely on lifting particular modular relations.

The quick option omits the final rank calculation. For other passive indices or starting cutoffs the same code constructs a different matrix, with low totals omitted as appropriate. These options require separate tests before one can assert full rank. The numerical defect bounds in §3 require only the test at 24.
