# Pair sums of 41 at order twenty

**Erdős 677 · Two length-seven configurations · 30 December 2026 · Research draft**

Fix either ordered list $(5/4,5/2,6/5,15/4)$ or $(6,12,6/5,60)$ and put $\epsilon=1,-1$ respectively. Use the positive seventh roots $\alpha_i$, $s=(1,1,\epsilon,-1)$, $K=\mathbb Q(\alpha_1,\ldots,\alpha_4)$, the homogeneous degree-$d$ space $V_d$ over $K$ and $J=J_{20}=B_{16}D^4$ as in [TWENTY.md](TWENTY.md). For the rational space $W_{28}$ of [LAYERS.md](LAYERS.md), put
$$
 B=t_1^4t_2^5t_3^5t_4^5,\qquad S=W_{28}\cap B V_{31}.
$$
Only the terminal form must be divisible by $B$.

**Theorem.** For both lists, $J(S)=J(BV_{31})$ as rational spaces. In particular
$$
 \dim_{\mathbb Q}J(S)=5313\cdot343=1\,822\,359.
$$
The following intermediate ranks are also exact. In each row impose pair caps 40, allowing 41 on the indicated pairs. The unrestricted last row follows from the minimum exponents alone, since a pair through index 1 leaves at least ten powers on its complement. The boundary dimension counts the rational dimension of the array of all coefficients at pair sums 41 before applying $J$.

| Allowed pairs at 41 | Boundary dimension | Gain over the first row after $J$ | Rational rank after $J$ |
|---|---:|---:|---:|
| None | 0 | 0 | 1,810,011 |
| 23 | 4,312 | 4,312 | 1,814,323 |
| 23, 24 | 8,624 | 8,575 | 1,818,586 |
| 23, 24, 34 | 12,936 | 12,348 | 1,822,359 |

## 1. Three binary forms

The first row follows from [TWENTY.md, §§3–4](TWENTY.md), including the matching upper bound even without individual maxima. The raw multiplicity-21 rank on $BV_{31}$ is $R(31,21)=5313$, since $B$ is a unit at the six points. A raw zero gives zero under $J$. Conversely [Fronts20.cs](Fronts20.cs) finds rank 5,313 modulo 72,661 on the monomials in $BV_{31}$ with every exponent at most 32 and caps $(40,41)$. This reaches the raw upper bound. Thus the raw and projected kernels on the whole of $BV_{31}$ coincide over $K$.

Given $H=Bf$, for $ij=23,24,34$ put $k$ equal to the remaining nonfirst index and set
$$
 T_{ij}(X)=f(Xe_i+e_j)=\sum_{u=5}^{36} h_u X^{u-5},
 \qquad h_u=[t_1^4t_k^5t_i^u t_j^{41-u}]H .
$$
Here $e_r$ denotes a coordinate vector. In the notation of [FACES.md, §1](FACES.md) write
$$
 L_r=s_r(\alpha_r^{-2}-1),\quad Q_r=s_r(\alpha_r^{-4}-1),\quad
 L=\sum_r L_rt_r,\quad Q=\sum_r Q_rt_r^2 .
$$
On this line $L=L_i(X-\tau)$ with $\tau=-L_j/L_i$, $Q=q(X)=Q_iX^2+Q_j$, $q(\tau)\ne0$, and $G$ vanishes identically. Define the following quantities separately on each line
$$
 C_r=[z^r]T_{ij}(\tau+z),\quad
 U=\frac{C_{11}}{L_i^{11}q(\tau)^{10}},\quad
 V=\frac{C_{12}}{L_j L_i^{12}q(\tau)^9},\quad
 W=V-\frac{10q'(\tau)}{L_i L_j}U .
$$

Suppose $J(H)=0$. Then $f\in (L,Q,G)^{21}_{31}$ by the multiplicity criterion of [FACES.md](FACES.md). Degree forces at least eleven factors $L$. Modulo $G$ and $L^{13}$ we have
$$
 f\equiv c L^{11}Q^{10}+L^{12}Q^9 M
$$
with a **common** $c\in K$ and linear form $M$. Consequently $C_0,\ldots,C_{10}$ vanish, $U=c$ and $W=M(-e_i/L_i+e_j/L_j)$ on every line. The three vectors in this last evaluation satisfy the relation with signs $+,-,+$. Thus the following 36 coordinates factor through $J$
$$
 \Phi(H)=\left( (C_{ij,r})_{ij,\ 0\le r\le 10},\
 U_{23}-U_{24},\ U_{23}-U_{34},\
 W_{23}-W_{24}+W_{34}\right)\in K^{36}.
 \tag{1}
$$
All of them vanish on the first row of the table. We will fill (1) by rational inputs.

## 2. Exact boundary spaces before projection

For a fixed $ij$ the passive split is forced to be $(4,5)$ at $(1,k)$. Put $R=\mathbb Q(\alpha_1,\alpha_k)$. Any three radicals generate $K$ with the power basis of [FULL-THIRTEEN.md](FULL-THIRTEEN.md), so $[R:\mathbb Q]=49$ and $[K:R]=7$.

Extract $[t_1^4 t_k^5]$ from any rational input with all layers below 50 zero. As in [FIVE19.md, §2](FIVE19.md), the result is an $R$-linear combination of
$$
 t_i^a t_j^b S_i(t_i)^e S_j(t_j)^g,\qquad a+b\ge 19,\quad
 0\le e\le\min(6,32-2a),\quad 0\le g\le\min(6,32-2b)
 \tag{2}
$$
with active prefix through degree 40 zero. Here $S_r=Y_r/X_r$ is the branch series with constant $\alpha_r$. Positive shifts of either passive series are included in this extraction.

Eliminate starts $a\le6$ in increasing order. After the smaller starts are removed, the coefficient at $t_i^a$ has starts $b\ge13$ at $j$, with vanishing outputs through $40-a\ge34$. The univariate independence through degree 29 in [Five19.mjs](Five19.mjs) forces every coefficient of a given $(b,g)$ to be zero. Each such coefficient is a sum of powers $\alpha_i^e$ with coefficients in $R$. These powers are independent over $R$, removing the entire start. Interchanging $i,j$ then gives $a,b\ge7$.

The verifier [pairs41.mjs](pairs41.mjs) gives the following ranks over $R$ for every pair and both lists. The 2,629 inputs are (2) with $a,b\ge7$. For the terminal coefficients use $u=7,\ldots,34$ in $T_{ij}$.

| Outputs retained | Rank over $R$ |
|---|---:|
| Prefix alone | $7\sum_{d=19}^{40}(d-13)=2541$ |
| Prefix and $C_0,\ldots,C_{10},U$ | $2541+12\cdot7=2625$ |
| Same and $V$ | $2629$ |

In particular the prefix kernel has dimension 88 over $R$ and is detected injectively by the terminal array. The first twelve Taylor coefficients are arbitrary in $K^{12}$.

Conversely every element of this kernel is available separately. Use passive starts $4,5$ with powers zero through six to supply any coefficient in $R$ by rational inputs. Terms with no passive shift give exactly the requested array and zero prefix. For positive total passive shift $\delta$ in a layer of degree $50-n$, the active sum plus $n$ is $41-\delta\le40$. Each active exponent plus $n$ is at most 33 since the other is at least seven. A mixed pair plus $n$ is at most $41-7+5=39$, the passive pair plus $n$ at most $50-19=31$, and each passive exponent plus $n$ at most $5+22=27$. All minima hold. By [TWENTY.md, §3](TWENTY.md) these shifts can therefore be cancelled simultaneously through degree 50. Only the unshifted boundary itself may use an active exponent 34. Its support is disjoint from the other boundaries since both active exponents are at least seven. This proves the claimed dimensions $88\cdot49$ per pair.

The matrix calculation in this section also applies to the split $(5,4)$ on the same passive indices. Both the total passive degree and the field $R$ are unchanged. Realization in that case requires a region for cancelling positive shifts with the corresponding changed minima.

## 3. Combining the three pairs

On each prefix kernel impose $C_0=\cdots=C_{10}=U=0$. Four dimensions over its own passive field remain. Write $D_{ij}\subset K$ for their image under $V$, of rational dimension $4\cdot49=196$. The joint test in §4 gives, for both signs,
$$
 D_{23}+D_{24}=K .
 \tag{3}
$$

With only pair 23, (1) detects all thirteen Taylor coefficients, giving 4,312 rational dimensions. With pairs 23 and 24, the two differences of $U$ recover both $U$ values since $U_{34}=0$. Thus 24 coordinates over $K$ can be prescribed, and (3) fills the last one while holding these fixed. This gives $25\cdot343=8575$ rational dimensions. Pair 34 then supplies its first eleven coefficients freely, completing (1).

In particular the map induced by (1) on $J(BV_{31})$ is onto. Its kernel has dimension $5313-36=5277$ over $K$, and the first row of the table already supplies this whole kernel over the rationals. The gains calculated using (1) are therefore exact. The $12936-12348=588$ remaining rational boundary dimensions give relations modulo that kernel.

Adding the three face families of [TWENTY.md, §4](TWENTY.md) gives
$$
 \dim_{\mathbb Q}J(W_{28})\ \ge\ (5313+38)\cdot343=1\,835\,393.
$$
This last inequality uses only those earlier face tests. The exact rank assertion here concerns $S$.

## 4. Verification

In addition to the prior tests in [TWENTY.md](TWENTY.md) and [FIVE19.md](FIVE19.md), run

~~~powershell
pwsh -NoProfile -File .\VerifyFronts.ps1 -ProjectionOnly
node .\pairs41.mjs
~~~

For the small matrices the verifier works modulo $p=72661$ with the branch recurrence of [FIVE19.md, §7](FIVE19.md), now through 22 shifts. Starting with the least positive roots for indices 1, 2 and 3, define the fourth by $\alpha_4=\alpha_1\alpha_2\alpha_3^\epsilon$ modulo $p$. Multiply each chosen root by $\omega^{b_r}$ with $\omega$ the least nontrivial seventh root of unity. The full phase set is indexed by the 343 triples $(b_1,b_2,b_3)$, with $\sum s_r b_r=0\bmod 7$.

For a fixed pair $ij$ and shift $g=0,\ldots,6$, use the seven active phases
$$
 b_i=h,\qquad b_j=g-s_is_jh,\qquad 0\le h<7.
$$
They give all extensions of a passive embedding with $b_k=z,\ b_1=-s_j g-s_k z$. All seven choices of $z$ give the same active matrix. For each fixed pair the 49 choices of $(g,z)$ exhaust the passive embeddings. They split the rational input coordinates by invertible evaluation of the two passive power bases.

For each active matrix the verifier inserts all inputs as rows with the prefix columns first, followed by the Taylor coefficients through order eleven and the seven values of $V$. The coefficient $C_{11}$ can replace $U$ since their ratio of scales is invertible. After the first 2,625 pivots the last seven columns give four independent rows. For each passive embedding place these rows in the corresponding seven columns of the common 343-dimensional phase space of $K$. Their cumulative ranks in pair order $23,24,34$ are $196,343,343$ for both signs. The minus sign in (1) leaves the second row space unchanged.

Equivalently, for the first two pairs the rational map retaining their separate prefixes, separate Taylor coefficients through order eleven and a **single** output $V_{23}-V_{24}$ has full target rank $2\cdot49\cdot2625+343$ modulo $p$. All evaluations come from the power bases by invertible changes of coordinates at this prime, and the verifier checks the nonzero denominators. A nonzero minor therefore gives full target rank over $\mathbb Q$, proving (3). The separate full ranks of §2 lift in the same way.

There are at most 23 initial products and fewer than 2,640 pivot contributions in each delayed sum. Products of reduced residues are below $p^2$, and $p^3+3000p^2<2^{53}$ also covers the intermediate arithmetic. The binomial coefficients through degree 31 and the recurrence are within the same exact range.
