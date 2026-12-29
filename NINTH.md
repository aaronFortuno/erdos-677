# The conic at order nine and the preceding layer

**Erdős 677 · Length seven · Research note for review · 29 December 2026**

## Result

We answer the dimension question at the end of [FOUR-JETS.md](FOUR-JETS.md). Use the same degree tuple $(31,32,32,32)$ and the same orientation conventions. Our two test cases are

$$
(5/4,5/2,6/5,15/4),\qquad (6,12,6/5,60).
$$

For either one, the 115,248 rational output coordinates of the projected ninth-order test have the following ranks.

| Allowed inputs | Rational rank | Missing dimensions |
|---|---:|---:|
| All 136,178 independent inputs starting directly in layer 50 | 114,905 | 343 |
| Also allowing a cancellation in layer 49 | 115,248 | 0 |

In the first row the kernel has dimension 21,273 on the 136,178 layer coordinates. On the original 292,418 monomial coefficients, including repetitions of the same coordinate, its dimension is 177,513. The 343 missing dimensions are **one condition over the radical field**. It comes from six points on a conic. The second row shows why it would be incorrect to save even one equation of the original matrix on this basis.

For **all 2,790 ordered cases** the conic gives the same upper bound 114,905 for direct inputs. Their span **over the radical field** has dimension exactly 335, and a single additional monomial with arbitrary multiplier from the preceding layer brings this span to 336. For each case this adds exactly 343 rational dimensions to the direct image when adjoining just this family. The two exact rational ranks in the table have been certified only for the two specified cases. The distinction matters because the allowed multipliers of many direct monomials form proper rational subspaces.

This result concerns one partial layer and one family of tests. The bound of eight at width $N^{41/100}$ is unchanged. [TENTH.md](TENTH.md) explores the next order.

## 1. The projection in homogeneous coordinates

Let $r_i$ belong to the 22 ratios in [FOUR-AFFINE.md](FOUR-AFFINE.md), with $r_1r_2r_3^\epsilon=r_4$, $\epsilon=\pm1$, and the first three valuation vectors independent modulo seven. Set $\alpha_i=r_i^{1/7}>0$ and $K=\mathbb Q(\alpha_1,\alpha_2,\alpha_3)$, of degree 343. Any three radicals give a basis of products with exponents from 0 to 6. Write $s=(1,1,\epsilon,-1)$.

Use [FOUR-CHAINS.md, §1](FOUR-CHAINS.md) for the auxiliary polynomial and the six points $q$ of the chains. Take the layer $H=H_{50}$ as a homogeneous polynomial of degree 50 in $t_1,\ldots,t_4$. The central data $A$ are the Taylor coefficients through order 46 at $(1,1,1)$ in the chart $t_4=1$. Write $B_k$ for the six jets through order $k$ at the chain points. Define

$$
D=\sum_{i=1}^4\partial_{t_i},\qquad J(H)=B_5(D^4H).
$$

In the chart, $D$ on a homogeneous polynomial of degree $m$ acts by $m-E$, where $E=\sum_{i=1}^3(x_i-1)\partial_{x_i}$ and $x_i=t_i/t_4$. Thus $D^4$ gives precisely $(E-47)(E-48)(E-49)(E-50)$, the operator of [FOUR-JETS.md, §3](FOUR-JETS.md). Each fifth jet has 56 entries over $K$, so $J$ has $336\cdot343=115248$ rational coordinates.

The jet argument in that note extends to order nine. Here is the extra interpolation detail. In the plane of normalized displacements from the centre, exactly two of the six points have first coordinate zero and exactly two others have second coordinate zero, for both signs. The two lines are distinct. A line containing five points would contain one of the pairs and hence coincide with its line, which contains only two. For any target, group the five other points by their lines through the target. Each group has size at most three. We can make two disjoint pairs, each from different groups. If the largest group has three points, match two of them with the two outsiders. Otherwise pair a point from each of the two largest groups and repeat. The two joining lines and a line for the remaining point give three factors avoiding the target. Raising them to the tenth power and using a correcting polynomial of degree nine costs only 39 degrees. This works in the plane and also after lifting the factors to the displacement space.

Consequently $B_9$ on formal layers is onto, and $B_9(\ker A)$ is the kernel of the map from the six ninth jets to the six fifth jets induced by $D^4$. Indeed the interpolation on the plane works in each homogeneous degree 47 through 50, and the same radial calculation as in that note gives exactly the kernel. Thus surjectivity of $J$ on actual layers with earlier vanishings suffices to rule out any deduction on the central data from identities using only these ninth jets. This does not require the central data themselves to be arbitrary on actual layers.

## 2. A geometric obstruction for direct inputs

Set $m=(15,16,16,16)$, so $\sum m_i=63$. Every direct input is a combination of $t^\ell$ with $|\ell|=50$ and $0\le\ell_i\le m_i$. On the torus, in coordinates $y_i=1/t_i$, we can write

$$
H(t)=t^m R(y),\qquad R\text{ homogeneous of degree }13.
$$

One application of $D$ leaves the prefactor and applies to $R$ the operator

$$
\mathcal L=\sum_i(m_i y_i-y_i^2\partial_{y_i}).
$$

It raises degree by one and preserves polynomiality. In particular $D^4H=t^m S(y)$ with $S$ a homogeneous polynomial of degree 17. Inversion and multiplication by a unit give isomorphisms on the local jets.

At a chain point the inverted coordinates are $y_i=\lambda_{a_i}^2$, with $y_4=1$. The endpoints of edge $i$ have squared values $y_i$ and $v_i y_i$ where $v_i=\alpha_i^2$. Telescoping along the oriented path, first for squared values and then for fourth powers, gives

$$
L(y)=\sum_i s_i(v_i-1)y_i=0,\qquad
Q(y)=\sum_i s_i(v_i^2-1)y_i^2=0.
$$

Thus all six points lie on the plane conic $C$ given by $L=Q=0$ in projective three-space.

**Smoothness.** The quadratic form is diagonal with nonzero entries. Its restriction to the plane is singular only if the vector obtained by applying the inverse diagonal matrix to the coefficients of $L$ lies in that plane, equivalently

$$
\sum_i s_i\frac{v_i-1}{v_i+1}=0.
$$

Write $f(x)=(x-1)/(x+1)$. For $x,y>1$,
$f(x)+f(y)=f(xy)(1+f(x)f(y))>f(xy)$, which rules out the three-factor case. In the balanced case $xy=zt$, equality of the two sums would imply equality of the products $f(x)f(y)=f(z)f(t)$ by the same identity. This forces identical unordered pairs by injectivity, impossible by independence of any three labels. Hence $C$ is smooth.

**The lost coordinate.** A form of degree 17 on this conic depends on at most 35 coefficients. To see it directly, take a rational point over $K$ from the six, move it to $[1:0:0]$ in the plane and choose coordinates giving the conic equation $UV+G(V,W)=0$. The coefficient of $W^2$ in $G$ is nonzero by smoothness. The parametrization $[-G(a,b):a^2:ab]$ reduces the form to a binary form of degree 34. This parametrization is invertible off the chosen point by $[V:W]$ and is a local parameter there as well, since $W/U$ has a simple zero in $a/b$.

Restrict the six ambient fifth jets to the conic. This map to $6\cdot6=36$ entries is onto on arbitrary ambient jets, since a local parameter at each smooth point can be taken from an affine linear coordinate after subtracting its value. But the jets of the restrictions of $S$ span at most 35 of those entries. Hence

$$
\dim_K\operatorname{span}_K J(\text{direct inputs})\le335.
$$

This is an exact characteristic-zero obstruction. A failed modular pivot alone would not have proved it.

## 3. Restoring a direction from layer 49

For a monomial starting at $\ell$, put $b_i=d_i-2\ell_i$, so the allowed exponents $e_i$ range from 0 to $\min(6,b_i)$ in $X_i^{b_i-e_i}Y_i^{e_i}$. Its leading multiplier is $\prod_i\alpha_i^{e_i}$. The expansion of $F(Y_i)=r_i F(X_i)$ for $F(X)=X^7-14X^5+49X^3-36X$ gives

$$
Y_i/X_i=\alpha_i(1+c_i t_i+O(t_i^2)),\qquad c_i=2(\alpha_i^{-2}-1)\ne0.
$$

Use $\ell=(15,12,11,11)$, of sum 49, with $b=(1,8,10,10)$. Both the monomials with $e_1=0$ and those with $e_1=1$ separately span $K$ in their leading multiplier, since $e_2,e_3,e_4$ are unrestricted in the range from 0 to 6. Choose rational combinations of the two kinds with leading multipliers $-u$ and $u$ respectively for any $u\in K$. Their sum starts no earlier than layer 50, where it has the form

$$
t^\ell(c_1 u\,t_1+w_2t_2+w_3t_3+w_4t_4),\qquad w_i\in K.
$$

Each of the last three terms can be removed with direct inputs. Its new $b$ still has all of $b_2,b_3,b_4$ at least six. Varying $u$, this realizes

$$
K\,t^{(16,12,11,11)}
$$

in the actual layer space. In inverted coordinates this monomial has a pole of order one along $y_1=0$ after removing $t^m$. The polynomial restriction of §2 no longer applies. We check that it genuinely leaves the direct span in §4.

## 4. A field basis for every ordered quadruple

The following finite verifications use [Ninth.cs](Ninth.cs). For each direct index $\ell$ its multiplier subspace has a rational basis indexed by the set

$$
S_\ell=\{(e_1+e_4,e_2+e_4,e_3+\epsilon e_4)\bmod 7:
     0\le e_i\le\min(6,d_i-2\ell_i)\}.
$$

Indeed products with the same triple differ by a nonzero rational factor, and distinct triples are basis coordinates. Sort the 560 indices by decreasing $|S_\ell|$, breaking ties lexicographically by $(\ell_1,\ell_2,\ell_3)$. The first 216 have all 343 coordinates. Use the first **335** direct monomials, each with multiplier 1, followed by the special monomial of §3. These are 336 columns in $K^{336}$ after applying $J$.

The code enumerates the 22 labels, all ordered independent first triples and both signs, retaining those with an allowed fourth label. It verifies nonsingularity of this square matrix for all 846 positive and 1,944 negative cases. The modulus $p=72661$ is prime by trial division and $2,3,5$ are seventh powers modulo $p$. Each time we map the first three radicals to seventh roots of their ratios. The first choice, the smallest positive residue for each root, succeeds in every case. The Taylor recurrence is the one in [FOUR-JETS.md, §4](FOUR-JETS.md), starting at order nine and keeping orders eight through five successively. These reductions are valid on the ring generated by the radicals and their inverses over $\mathbb Z[1/30]$, since normal forms in the three radicals are unique. A nonzero determinant after specialization proves independence over $K$.

By §2 the first 335 columns span the entire direct image **after taking its $K$-span**. The last column is outside that span. In particular its $K$-multiples always add 343 rational dimensions. One specialization does not certify rational independence of all the allowed coordinate columns. That requires an additional argument.

## 5. Exact rational rank in the two test cases

Use the 336 columns as a coordinate basis in the target. For each of the first 335, its allowed multiples supply just the coordinates $S_\ell$ in its own copy of $K$. They give a total of 106,855 independent rational columns, leaving

$$
335\cdot343-106855=8050
$$

missing coordinates in the first 335 copies. The last copy belongs to the correction. Take the next 44 direct indices after the first 335 in the same sorting order. Together they contribute 9,303 allowed multiplier columns. We project these onto the 8,050 missing coordinates and certify full row rank. This is the only large elimination needed.

### Working with all 343 specializations

Over $\mathbb F_p$ use the algebra

$$
\mathscr A=\mathbb F_p[a_1,a_2,a_3]/(a_i^7-r_i:1\le i\le3).
$$

Writing $\rho_i$ for a chosen seventh root of $r_i$ modulo $p$, put $z_i=a_i/\rho_i$. Then $z_i^7=1$ and the rescaling preserves all the coordinate supports $S_\ell$. The algebra splits as 343 copies of $\mathbb F_p$ by evaluation at $z_i=\omega^{h_i}$ for $h\in(\mathbb Z/7)^3$, where $\omega=18372$ has order seven. For the product example the three $\rho_i$ are $(3856,8787,3940)$, and for the balanced example they are $(36745,23789,3940)$.

At **each** evaluation solve the 336-column system of §4 with the 44 extra monomials as right hand sides. Every basis matrix is invertible. Only the coordinates after the first 216 are needed in back substitution. The last coordinate vanishes for every extra column at every evaluation, also checked directly.

For each required basis position $j$ and extra monomial $k$, let $b_{jk}(h)$ be its solved entry. In the $z$-monomial basis its coordinate at $g\in(\mathbb Z/7)^3$ is

$$
c_{jk}(g)=343^{-1}\sum_h b_{jk}(h)\omega^{-h\cdot g}.
$$

This follows by summing a geometric series in each of the three variables. An allowed multiplier $z^e$ on the extra monomial simply shifts the coordinates. Thus the residual matrix has entry $c_{jk}(f-e)$ at missing coordinate $(j,f)$ and input $(k,e)$. Its transpose has 9,303 rows and 8,050 columns. The checker verifies a pivot in every column for both examples.

This computation in the split algebra is a change of basis over $\mathbb F_p$ on the reduction of the full rational-coordinate problem. In particular rescaling by $\rho_i$ is performed only **after** reduction, and the original rational input can use the radical basis monomials themselves by rational rescaling. The rank lower bound lifts to characteristic zero by a nonzero minor of the original coordinate map. Combining this with §2 proves the first row of the table. Section 3 and the basis test then prove the second row.

It follows that in each example every central jet can coexist on the formal layer space with chain data arising from an actual auxiliary polynomial satisfying all earlier complete vanishings. Indeed match its $J$-value by an actual layer and use §1 to absorb the jet difference into $\ker A$. Thus no linear relation on the six ninth jets valid for all such actual polynomials can by itself remove any retained central equation.

## 6. Reproduction and arithmetic

Use a fresh 64-bit PowerShell 7.6 process from the repository root.

```powershell
pwsh -NoProfile -File ./VerifyNinth.ps1
```

[VerifyNinth.ps1](VerifyNinth.ps1) runs all rank checks in this note and also checks the three field ranks in [TENTH.md](TENTH.md). Pass `-Case Field` for §4 only or `-Case Product` or `-Case Balanced` for one complete rational test. `-Scalar` disables the explicit vector path. The earlier support counts can also be reproduced by running `node four-boxes.mjs`.

The large elimination works in panels of at most 120 columns, with row exchanges. While pivoting inside a panel we defer each nonpivot row's trailing update, storing the nonnegative elimination multipliers in the eliminated entries. A newly selected pivot row receives all of its deferred updates before normalization. At the end of the panel all remaining rows receive the stored updates. A pivot is selected only on a nonzero residue.

The Taylor products of three reduced numbers are below $p^3$, and each recurrence step is bounded in absolute value by $50p+27p^2$. The transform sums are below $343p^2$. These fit signed 64-bit integers. During elimination the code uses binary64 for integers, reducing entries before computing multipliers and before multiplying by the pivot inverse. Pivot rows are reduced. Even allowing both forward and backward elimination, any accumulated entry stays below $p+2\cdot8050p^2<2^{53}$. Products and sums are exact with or without fused multiply-add. The large array has $9303\cdot8050$ entries, about 600 MB in decimal units. No array of size $115248$ by $136178$ is built.
