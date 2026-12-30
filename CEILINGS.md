# Necessary starting layers through order eighteen

**Erdős 677 · Length seven · Research note for review · 29 December 2026**

For either ordered quadruple in [TWELFTH.md](TWELFTH.md), let $J_k=B_{k-4}D^4$. Its formal target at the six points has dimension $6\binom{k-1}{3}$ over $K$ for $k$ from 12 to 18, by [FORMAL-JETS.md](FORMAL-JETS.md). The following are **necessary** conditions for spanning this space, with multipliers in $K$ applied **after** imposing the prefix over the rationals. They also apply to rational surjectivity, since a rationally surjective image spans over $K$.

| Order $k$ | Formal dimension | Tested start $a$ | Defect at least over $K$ | To fill the target one needs |
|---|---:|---:|---:|---:|
| 12 | 990 | 46 | 5 | $a\le45$ |
| 13 | 1,320 | 44 | 4 | $a\le43$ |
| 14 | 1,716 | 41 | 1 | $a\le40$ |
| 15 | 2,184 | 40 | 4 | $a\le39$ |
| 16 | 2,730 | 37 | 1 | $a\le36$ |
| 17 | 3,360 | 36 | 4 | $a\le35$ |
| 18 | 4,080 | 33 | 1 | $a\le32$ |

The first row uses the sharper [two-coefficient argument](CUBIC.md), which gives the exact field rank and, together with the lower bound at 45, the precise cutoff. The matching sufficiency results for orders 13–18 are collected in [README.md](README.md). [NINETEEN.md](NINETEEN.md) treats the first order with a formal defect. A defect of $b$ over $K$ gives rational codimension at least $343b$ in the full rational target.

## 1. Testing the sums of two exponents

Write $n=50-a$. For $4\le n\le22$ the pair ceilings used here are
$$
 A_n=29+\lceil n/2\rceil,\qquad
 B_n=\begin{cases}33&n=5,\\30+\lfloor n/2\rfloor&n\ne5.\end{cases}
$$
In a surviving monomial of $H_{50}$ the sum at indices $i<j$ is at most $M=A_n$ for $i=1$ and $M=B_n$ otherwise.

To prove this fix the two passive exponents and suppose the active sum $E$ is at least $M+1$. Extracting these passive coefficients leaves a combination of active inputs with starting sums at least $E-n\ge M+1-n$. Each coefficient multiplying an active input is unchanged when we vary the two active roots compatibly, holding the passive roots fixed. All seven evaluations must vanish in active degrees below $E$ by the rational prefix condition. It suffices to prove injectivity for **all** starts from $M+1-n$ through the maximum active start $b=\lfloor d_i/2\rfloor+\lfloor d_j/2\rfloor$, using output degrees below $M+1$. For $E>M+1$ the input set shrinks and the known vanishing interval only grows.

[PairBounds.cs](PairBounds.cs) verifies these finite injectivity statements. Specialize at $p=72661$ and use the least roots and $\omega=18372$ of [JET-RANK.md](JET-RANK.md). With $s=(1,1,\epsilon,-1)$ use roots $\rho_i\omega^h,\rho_j\omega^{-s_i s_j h}$ for $0\le h<7$, where $\rho_4=\rho_1\rho_2\rho_3^\epsilon$. This is a reduction of the seven compatible choices at the principal passive values, as in [TWELFTH.md](TWELFTH.md). A full column rank lifts since the series denominators are units there.

Specifically, include starts $l=b,b-1,\ldots,19$, with exponents $u+v=l$ in the two variables. For each of the allowed powers $e,f$ of $Y_i,Y_j$, the coefficients at $(u+r,v+t)$ and evaluation $h$ are the products of the two order-$r,t$ coefficients of $(Y_i/X_i)^e,(Y_j/X_j)^f$. Use the original branch recurrence through degree 22. Sort outputs by total degree, first exponent, then evaluation. Keep degrees below 42. At output degree $m$ the possible first exponents are contained in the interval from $19-\lfloor d_j/2\rfloor$ to $\lfloor d_i/2\rfloor+m-19$. This gives the offsets in the verifier.

Insert each input as a row. At each completed group of starts check whether every row so far is independent and all pivots precede the specified output cutoff. Such a check gives full rank on the truncated outputs by triangularity. A certificate with an even smaller ceiling at the same $n$ implies the stated one by restricting columns of inputs and retaining additional outputs. The two types of lists have 2,747 and 3,049 inputs respectively. There are at most 4,025 outputs. All elimination entries before reduction are bounded by $p+4025p^2<2^{53}$ since each pivot contributes at most once to a row. The series recurrence uses signed 64-bit integers, with every power reduced and at most four products of size at most $49p^2$ in its defining equation.

## 2. A plane restriction

Use the inverted plane $L$, quadratic $Q$, cubic $G$ and spaces $U_d(c,h)$ of [CUBIC.md](CUBIC.md). Take the uniform exponent bound $b'=\lfloor(3B_n-50)/2\rfloor$. For any index $i$ summing the three pair inequalities involving $i$ gives $50+2v_i\le 3B_n$. This applies to every degree-50 monomial satisfying those pair inequalities. After inversion and four derivatives the containing space has parameters
$$
 d=4b'-46,\qquad c=2b'-B_n,\qquad h=B_n-A_n .
$$
Here $h$ is zero or one. Denote the number of monomials by $u(d,c,h)$ and let
$$
 v(d,c,h)=u(d,c,h)-u(d-1,c,h).
$$
This is the dimension after restriction to the plane. Indeed divisibility by $L$ allows division with the same pair bounds by the lowest-degree argument of [CUBIC.md](CUBIC.md).

Write $m=k-3$ for the required multiplicity. On the plane we seek $3m(m+1)$ jet coordinates. The restricted subspace divisible by $G$ includes an injected copy of the restriction of $U_{d-3}(c-1,h)$, because the coordinate ring of the plane is a domain and the cubic restricts nontrivially. On that copy only multiplicity $m-1$ is needed before multiplication by $G$. Consequently the rank on the plane is at most
$$
 v(d,c,h)-v(d-3,c-1,h)+3m(m-1).
$$
Direct counting for $4\le n\le18$ gives
$$
 v(d,c,h)-v(d-3,c-1,h)=3(A_n+B_n)-138 .
$$
Here is a short count. At a forbidden pair sum below $q$, the number of possibilities for the two offending exponents is $\binom{q+1}{2}$. For each of them the number of assignments of the remaining two exponents increases by one when the total degree increases from $d-1$ to $d$. In inclusion-exclusion an intersection involving exactly three indices has the same size in both degrees, since the fourth exponent is determined and the other three are at most $c+h-1$ each. Intersections covering all four indices are empty. Indeed the graph on the four indices of the simultaneous violations has no isolated vertex and admits an edge cover with at most three edges, so the sum of all exponents is at most $3(c+h-1)$. For these parameters $d-1>3(c+h-1)$, also after replacing $(d,c)$ by $(d-3,c-1)$. Thus
$$
 v(d,c,h)=\binom{d+2}{2}-3\binom{c+1}{2}-3\binom{c+h+1}{2}.
$$
Subtracting gives $3d-6c-3h=3(A_n+B_n)-138$, also checked by enumeration in [cubic-count.mjs](cubic-count.mjs).

For $n=2(k-10)$ and $12\le k\le18$ the right side is $6m-3$, so at least three plane conditions are missed. In particular these starts are excluded even when the rank over $K$ alone is requested. The full formal target projects onto its plane data, so a defect there is also a defect in the full image.

## 3. The fourth missed condition

Take $n=2(k-10)$ with $12\le k\le18$ and put $\Pi=y_1y_2y_3y_4$. We have $d=2m+2c+h-1$. There is an additional relation in both parities.

* **Odd $c$.** On the plane use $G^2$ times the restriction of $U_{d-6}(c-2,h)$. The difference of dimensions between the full plane restriction and this subspace is
$$
 (6m-3)+(6m-6)=12m-9
$$
by two applications of the count above. On the subspace we need only multiplicity $m-2$ before multiplication. A further independent kernel vector is
$$
 G Q^{m-1}\Pi^{(c-1)/2} y_1^h.
$$
It has degree $d$, meets all pair bounds and vanishes to multiplicity at least $m$. After removing one $G$, its restriction to the plane is not divisible by $G$, by the factor argument of [CUBIC.md](CUBIC.md). The plane rank is therefore at most $12m-9+3(m-2)(m-1)-1=3m(m+1)-4$.

* **Even $c$.** Retain the plane and first normal coefficients, as in [CUBIC.md](CUBIC.md). Multiplication by $G$ gives the same injection modulo $L^2$ there, now from $U_{d-3}(c-1,h)$ modulo $L^2 U_{d-5}(c-1,h)$ into $U_d(c,h)$ modulo $L^2 U_{d-2}(c,h)$. The codimension is again $12m-9$, by the count at degrees $d$ and $d-1$. The source needs plane multiplicities $m-1$ and $m-2$, giving at most $6(m-1)^2$ coordinates. This time the additional kernel vector is
$$
 L Q^{m-1}\Pi^{c/2} y_1^h .
$$
It has degree $d$ and lies in the required space. Its independence modulo $L^2$ follows by dividing once by $L$ and restricting to the plane, exactly as in [CUBIC.md](CUBIC.md). Thus the retained rank is at most $12m-9+6(m-1)^2-1=6m^2-4$.

Both counts use $d-2>3(c+h-1)$, which follows from $2b'\le3B_n-50$ and $h\le1$. In each parity the full formal target projects onto the retained data, so at least four conditions are missed.

## 4. The next start in the even orders

For $(k,n)=(14,9),(16,13),(18,17)$ the pair ceilings coincide and are even, equal to $M=34,36,38$ respectively. Now $h=0$ and the difference of the two dimensions is $6m$. There is one extra kernel vector on the plane,
$$
 Q^m(y_1 y_2 y_3 y_4)^{c/2}.
$$
Indeed $c$ is even, $2m+2c=d$, and each pair sum is at least $c$. The form vanishes to multiplicity $m$ at each chain point. It is independent of the subspace obtained by multiplication by $G$ by the same irreducibility argument as in [CUBIC.md](CUBIC.md). Hence the plane rank is deficient by at least one, proving the three stronger cutoffs in the table. The construction does not supply such an extra form when $c$ is odd.

## 5. Sharpness with the pair inequalities alone

Let $P_n$ be the space of **all** degree-50 monomials with the two pair ceilings of §1, spanned over $K$. Then $\operatorname{span}_K W_{50-n}\subseteq P_n$. The arguments in §§2–4 apply to the whole $P_n$. At order 12 the individual exponent ceilings in [CUBIC.md](CUBIC.md) give an extra restriction beyond §3. For example $(20,10,10,10)$ is allowed by $P_4$ but excluded by the individual ceilings. The following ranks of $J_k(P_n)$ are exact in both examples, with $n_0=2(k-10)$.

| Order $k$ | At $n_0$ | At $n_0+1$ | At $n_0+2$ if needed | Full dimension |
|---|---:|---:|---:|---:|
| 12 | 986 | 990 | | 990 |
| 13 | 1,316 | 1,320 | | 1,320 |
| 14 | 1,712 | 1,715 | 1,716 | 1,716 |
| 15 | 2,180 | 2,184 | | 2,184 |
| 16 | 2,726 | 2,729 | 2,730 | 2,730 |
| 17 | 3,356 | 3,360 | | 3,360 |
| 18 | 4,076 | 4,079 | 4,080 | 4,080 |

[RelaxedRank.cs](RelaxedRank.cs) certifies the matching lower bounds. Enumerate the monomials in the first space, then only newly eligible monomials at each step. The trial order within each batch is increasing residue of $74590631(2601v_1+51v_2+v_3)$ modulo 100000007. Work at the principal specialization of §1. Apply the Taylor recurrence in [JET-RANK.md, §3](JET-RANK.md), starting at order $k$ and using the four factors with parameters 47 through 50. The resulting vectors have $6\binom{k-1}{3}$ entries. Eliminate in the order of the six points, then total degree and the first two Taylor indices. Stop each batch once the target rank in the table has been reached. Existence of these nonzero minors proves the field lower bounds. Initial products stay below $p^3$, recurrence updates below $50p+54p^2$, and each delayed elimination sum is below $p+4080p^2<2^{53}$.

At order 12 and start 46, imposing the individual ceilings as well lowers the rank from 986 to 985, since the containing space in [CUBIC.md](CUBIC.md) has rank at most 985 and contains the actual forms. Thus improvements to the starting-layer obstructions in the first table must use information beyond these pair inequalities. Full rank for $P_n$ does not imply full rank on the actual inputs.

## Reproduction

Run `node cubic-count.mjs` and `pwsh -NoProfile -File ./VerifyJetRank.ps1 -Stage Ceilings -Threads 2` with PowerShell 7.6. The latter also runs the selector controls described in [DUAL.md](DUAL.md). Run `pwsh -NoProfile -File ./VerifyJetRank.ps1 -Stage Relaxed` for the sharpness checks. None of these commands needs the large order-eleven residual matrix.
