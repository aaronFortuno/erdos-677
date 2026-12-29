# Exact layer spaces and a rational quotient at order eleven

**Erdős 677 · Length seven · Research note for review · 29 December 2026**

## Result

Take either ordered quadruple
$$
(5/4,5/2,6/5,15/4),\qquad (6,12,6/5,60).
$$
Use the notation of [ORDER-ELEVEN.md](ORDER-ELEVEN.md). In particular $W_a$ consists of the layer-50 forms obtainable with rational coefficients from starts at $a$ or later, with all earlier layers zero. Write $J=J_{11}=B_7 D^4$, $T=K^{720}$ and $T_r$ for the $K$-span of $J(W_a)$ when $(a,r)$ is $(50,555),(49,632),(48,710)$.

**Proposition.** The following statements hold for each of the two quadruples.

1. The rational dimensions of $W_{50},W_{49},W_{48},W_{47}$ are respectively 136,178, 163,562, 220,563 and 286,258.
2. There is a specified subspace $V\subset W_{47}$ of dimension 211,232 over $\mathbb Q$ on which $J$ is injective. The image of $V$ in $T/T_{632}$ is the entire quotient, of rational dimension 30,184.
3. The rank on $W_{47}$ equals 211,232 plus the rank of an induced rational map from 75,026 to 35,728 dimensions.

This locates the remaining test. The [later calculation](JET-RANK.md) proves rank at least 35,670 for the induced map and settles the 8,610-dimensional quotient in §6. The earlier order-ten rank and the local bound of eight at width $N^{41/100}$ are unchanged.

## 1. Turning a layer condition into a rank difference

Use [FOUR-CHAINS.md, §1](FOUR-CHAINS.md) with $d=(31,32,32,32)$ and
$$
F(x)=x^7-14x^5+49x^3-36x,\qquad F(Y_i)=r_iF(X_i).
$$
The positive radicals satisfy $\alpha_i^7=r_i$ and $\alpha_4=\alpha_1\alpha_2\alpha_3^\epsilon$ with $\epsilon=1,-1$ respectively. The 343 products of the first three radicals with exponents from zero through six are a rational basis of $K$. Write $b_i=d_i-2\ell_i$. For $\ell\ge0$ with $b_i\ge0$ take the products
$$
\prod_i X_i^{b_i-e_i}Y_i^{e_i},\qquad 0\le e_i\le\min(6,b_i).
$$
The start is $|\ell|$. Divide by $\prod_i X_i^{d_i}$ and expand on the positive branches in $t_i=X_i^{-2}$. The layer of degree $n$ is $H_n$.

For starts from $a$ through 50, let $P$ collect the layers through 49 and let $H$ collect layer 50, in rational coordinates. Set $M=(P,H)$, with the outputs stacked. We have
$$
W_a=H(\ker P),\qquad \dim_{\mathbb Q}W_a=\operatorname{rank}M-\operatorname{rank}P.
\tag{1}
$$
This follows by projecting $\operatorname{im} M$ onto the earlier layers. The same argument gives a useful second formula. For a set $S$ of monomial indices of degree 50 let $E(S)$ be their $K$-linear span. Delete the output coordinates of $S$ in layer 50 only, retaining the entire prefix, to obtain $M_{\bar S}$. Then
$$
\dim_{\mathbb Q}(W_a\cap E(S))=\operatorname{rank}M-\operatorname{rank}M_{\bar S}.
\tag{2}
$$
Indeed the kernel of the corresponding deletion on $\operatorname{im}M$ consists exactly of the vectors $(0,h)$ with $h\in W_a\cap E(S)$. In both formulas we use **exact rational ranks**. Subtracting two modular lower bounds would not justify these conclusions.

## 2. A sparse change of coordinates

Put $Z=F(X)^{1/7}$ on the branch $Z\sim X$ at infinity. Then $F(Y_i)^{1/7}=\alpha_i Z_i$. Let $C_k(x)$ be the polynomial part of the expansion of $F(x)^{k/7}$ at infinity with leading term $x^k$. Replace $X_i^{b_i-e_i}Y_i^{e_i}$ by $C_{b_i-e_i}(X_i)C_{e_i}(Y_i)$ in each pair.

Each polynomial is monic with rational coefficients, with degrees decreasing by even steps. The new products have their original monomial on the diagonal. Every other term starts later and has no larger $Y_i$-exponent. After discarding terms starting beyond the last layer under test, this is a triangular change of basis with diagonal entries one. It works for every starting cutoff used here.

We now divide by $\prod_i Z_i^{d_i}$ and use $u_i=Z_i^{-2}$. Since $X_i/Z_i=1+O(u_i)$ and $t_i=u_i+O(u_i^2)$, the first nonzero homogeneous layer is unchanged, with the variables renamed. In particular vanishing through 49 is equivalent in the two descriptions, and then the layer-50 form is identical. This also proves invariance of (2) when only some coordinates of the last layer are retained.

Write $X=Z B(u)$. Substitution gives
$$
B^7-14uB^5+49u^2B^3-36u^3B=1,\qquad
B=1+2u+u^2+\tfrac87u^3+O(u^4).
$$
The difference $C_k(X)-Z^k$ has only negative powers of $Z$. Thus in $C_k(X)/Z^k$ every positive correction at $u^j$ with $2j\le k$ vanishes. We need at most $j=3$. For $k=1,\ldots,5$ the polynomials are $x,x^2-4,x^3-6x,x^4-8x^2+4,x^5-10x^3+15x$. Substitution gives the following table of $7^j[u^j]C_k(X)/Z^k$.

| $k$ | 0 | 1 | 2 | 3 |
|---|---:|---:|---:|---:|
| 0 or at least 6 | 1 | 0 | 0 | 0 |
| 1 | 1 | 14 | 49 | 392 |
| 2 | 1 | 0 | 294 | 2156 |
| 3 | 1 | 0 | 147 | 5978 |
| 4 | 1 | 0 | 0 | 4312 |
| 5 | 1 | 0 | 0 | 1960 |

For a choice of drops $p_i,q_i$ in the $X_i,Y_i$ factors, the output index is $\ell_i+p_i+q_i$ and the radical factor is $\prod_i\alpha_i^{w_i}$ with $w_i=e_i-2q_i$. Keep choices of total drop at most the last layer minus the start, using the product of the eight table entries. The table scales the entry from start $s$ to layer $n$ by $7^{n-s}$, an invertible row and column scaling.

For each of $v_1=w_1+w_4,v_2=w_2+w_4,v_3=w_3+\epsilon w_4$ take the residue modulo seven and the **floor** $f_i=\lfloor v_i/7\rfloor$. With $r_i=N_i/D_i$, the multiplier in the code is
$$
\prod_{i=1}^3 N_i^{4+f_i}D_i^{4-f_i}
=\left(\prod_{i=1}^3(N_i D_i)^4\right)\prod_{i=1}^3 r_i^{f_i}.
$$
The prefactor is constant. The lookup index is $x=24+v_i$ and integer division of $x+4$ by seven gives $4+f_i$. Indeed $-6\le w_i\le6$. The output key records the layer, the first three monomial exponents in radix 24 and the three radical residues in radix seven. All monomial exponents are at most 19. Their sum recovers the fourth exponent.

## 3. Exact ranks of the stacks

[Layers.cs](Layers.cs) treats input monomials as sparse rows of the transpose. All nontrivial coefficient arithmetic uses arbitrary precision integers. The ranks are identical in the two examples.

| Earliest start $a$ | New monomials | Through 49 | Through 50 | $\dim_{\mathbb Q} W_a$ | Gain |
|---|---:|---:|---:|---:|---:|
| 50 | 292,418 | 0 | 136,178 | 136,178 | 136,178 |
| 49 | 396,004 | 172,340 | 335,902 | 163,562 | 27,384 |
| 48 | 522,571 | 418,614 | 639,177 | 220,563 | 57,001 |
| 47 | 674,513 | 786,219 | 1,072,477 | 286,258 | 65,695 |

The full stack has 1,885,506 inputs. Starts at 50 contribute zero to the prefix. The 220,563 at 48 already rule out rational surjectivity with those starts alone, by 26,397 dimensions. With 47 available, counting inputs no longer decides the issue.

### Why the sparse elimination counts rank

The first pass stores a pivot for each occupied leading key. It may exchange a shorter row for a pivot and then process the displaced row. A singleton pivot spans its coordinate line, so its coordinate may be removed from all other rows. For leads $a,b$ of the current row and pivot respectively, elimination replaces the current row by $b/\gcd(a,b)$ times itself minus $a/\gcd(a,b)$ times the pivot. Common factors may be divided out. These operations preserve the rational span.

In the last start of the four-layer test, a work threshold of 45 switches expensive reductions to a second pass. The entire current residual, including its leading term, is saved. The threshold discards no row. For each deferred row strip singleton coordinates and bring every other pivot whose key occurs in it into the active list, doing this recursively until closed. Each such pivot is removed from the first-pass count exactly once. The active rows have zero coordinates at all remaining pivot keys. Any nonzero combination of the remaining pivots is nonzero at its earliest participating pivot key. Their span therefore intersects the active span trivially.

The second pass renumbers the active keys and tracks the rows containing each key. It chooses a key with few incidences, uses a shortest row through that key, clears the key in every other incident row by the same integer operation and counts one pivot. Old queue entries are checked against the live incidence count. The code checks the cancellation and requires every unselected row to be zero at termination. This second pass can mix grades. The prefix is computed separately.

## 4. A common monomial basis after projection

We choose nested sets $S_{555}\subset S_{632}\subset S_{710}\subset S_{720}$ of exponent quadruples $(a,b,c,d)$ of sum 50. All entries are nonnegative. Read each block of [order-eleven.mjs](order-eleven.mjs) in lexicographic order.

* Start with $a\le15$ and $b,c,d\le16$. Delete the four corners with $a=2$ or one of $b,c,d$ equal to 3, and delete $(3,15,16,16)$. This gives 555 indices.
* Add $a=16$ with $b,c,d\le15$ except the one with $b=4$. This adds 77.
* Add indices with exactly one of $b,c,d$ equal to 17. First take $a\le12$ and the other two entries at most 13, giving 63. Next take $a=13$, the 17 in $c$ or $d$, and the other two entries at most 13, giving 14. Also take $(6,13,14,17)$. This adds 78.
* Finally take the first ten of the 30 positions with one of $b,c,d$ equal to 18, the others at most 12 and $a\le11$. This ends at $(10,10,12,18)$.

For both signs the verifier computes rank 720 modulo 10,007 at one specialization of the radicals, using the coefficient formula of [ORDER-ELEVEN.md, §4](ORDER-ELEVEN.md). All denominators of the specialized expressions are units, and the 343-element radical basis ensures that this specialization respects the relations. A nonzero determinant there implies a nonzero determinant over $K$. Thus $J$ restricted to $E(S_{720})$ is an isomorphism onto $T$.

The first 555, 632 and 710 images span $T_{555},T_{632},T_{710}$, respectively. Indeed they lie in those spaces by [ORDER-ELEVEN.md, §§1–2](ORDER-ELEVEN.md) and have the required dimensions. The 55 positions with first coordinate 17 used in that note are unnecessary for this basis. This argument alone gives no freedom to choose radical multipliers in the rational input space.

## 5. Restricting the actual inputs

Apply (2) to starts at 47. For comparison use also the full box $C$ of sum 50 with bounds $(16,17,17,17)$ from [ORDER-ELEVEN.md, §2](ORDER-ELEVEN.md).

| Positions $S$ | Size | $\operatorname{rank}_{\mathbb Q}M_{\bar S}$ | $\dim_{\mathbb Q}(W_{47}\cap E(S))$ |
|---|---:|---:|---:|
| $S_{555}$ | 555 | 909,230 | 163,247 |
| $S_{632}$ | 632 | 891,429 | 181,048 |
| $S_{720}$ | 720 | 861,245 | 211,232 |
| $C$ | 1,139 | 837,830 | 234,647 |

Put $V_r=W_{47}\cap E(S_r)$ and $V=V_{720}$. On these nested spaces the dimensions in the table are also the exact rational ranks **after** projection, by injectivity on $E(S_{720})$. Furthermore
$$
J(V)\cap T_{632}=J(V_{632}).
$$
Indeed the unique representative in $E(S_{720})$ of any target in $T_{632}$ belongs to $E(S_{632})$. Consequently the image of $V$ in $T/T_{632}$ has rational dimension
$$
211232-181048=30184=(720-632)\cdot343.
$$
This proves surjectivity on this quotient. It also implies surjectivity on $T/T_{710}$, of rational dimension 3,430. In particular these conclusions use exact intersections, avoiding a subtraction of lower bounds on projected ranks.

The box $C$ behaves differently. Its projected $K$-span has dimension 710, so the 234,647 inputs confined to $C$ fall at least $710\cdot343-234647=8883$ short of filling it over $\mathbb Q$. If the whole target is attained, some additional combinations must use positions outside $C$ while their images return to $T_{710}$.

## 6. The reduced question

Since $V\subset W_{47}$ and $J$ is injective on $V$, we have an induced map
$$
\overline J\colon W_{47}/V\longrightarrow T/J(V)
$$
of rational dimensions $286258-211232=75026$ and $246960-211232=35728$. Its rank added to 211,232 is the exact rank of $J(W_{47})$. Equivalently, the image of $W_{47}$ outside the monomial positions $S_{720}$ has dimension 75,026. Each such coefficient vector can be lifted to $W_{47}$ and its projected value taken modulo $J(V)$, independently of the lift.

There is a smaller first test. The projection of $J(V)$ into $T/T_{555}$ has dimension $211232-163247=47985$, by the same intersection argument. Thus
$$
\dim_{\mathbb Q} T/(J(V)+T_{555})=165\cdot343-47985=8610.
$$
The remaining subspace in $T/J(V)$ has dimension $555\cdot343-163247=27118$. The two numbers sum to 35,728. Surjectivity onto the 8,610-dimensional quotient alone would leave the 27,118-dimensional test on the kernel of that quotient. These dimensions are sizes of tests, not proven defects of the full map.

## 7. Reproduction

Use Node.js and a fresh 64-bit PowerShell 7.6 process.

~~~powershell
node order-eleven.mjs
pwsh -NoProfile -File ./VerifyLayers.ps1
~~~

[VerifyLayers.ps1](VerifyLayers.ps1) uses the basis mode of [order-eleven.mjs](order-eleven.mjs), which verifies both determinants and emits the same 720 indices used for the intersections. The script compiles [Layers.cs](Layers.cs) and checks the stacks, the intersections, the 30,184-dimensional quotient and the residual dimension of 35,728. The two stages in §6 follow by arithmetic from those counts. Use `-Case Product` or `-Case Balanced` for a single example. The two examples run sequentially by default. This is a finite computer-assisted proof using integer arithmetic for the stacks and modular arithmetic only for the basis certificate. No full projected rational matrix is built.
