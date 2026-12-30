# Boundary gains and the remaining sufficiency question

**Erdős 677 · Two length-seven configurations · Research draft**

Fix either ordered list of [TWENTYONE.md](TWENTYONE.md). Use $K,W_a,J_k=B_{k-4}D^4$, $m=k-3$ and the formal image $F=J_k(V_{50})$ of [PATTERN.md](PATTERN.md). Dimensions of $F$ are over $K$, of degree 343 over the rationals. A rational image need not be a $K$-space.

Write $a=a_*(k)$, and let $T=T_{A,B}$ be the degree-50 space with the *previous* pair caps, those at start $a+1$. The table gives lower bounds $g$ in
$$
 \dim_{\mathbb Q}\frac{J_k(W_a)+C}{C}\ \ge\ 343g ,
 \qquad J_k(W_{a+1})\subseteq J_k(T)\subseteq C\subseteq F .
 \tag{1}
$$
Here $C$ is exactly the geometric relaxation of [NEXTEDGES.md, §2](NEXTEDGES.md). We prove $\operatorname{codim}_F C=\delta$. In particular (1) also bounds the gain over the actual preceding rational image.

| Order $k$ | Start $a$ | $(A,B)$ | $\dim_K F$ | $\delta$ | $g$ | Extra condition for this gain |
|---:|---:|:---:|---:|---:|---:|---|
| 22 | 24 | 42,42 | 7,694 | 1 | 1 | None |
| 23 | 23 | 42,43 | 8,680 | 4 | 4 | None |
| 24 | 20 | 44,44 | 9,657 | 1 | 1 | None |
| 25 | 19 | 44,45 | 10,604 | 4 | 3 | One triple test of §4, verified for both lists |
| 25 | 19 | 44,45 | 10,604 | 4 | 4 | Two distinct triple tests of §4 |

The first list is $(5/4,5/2,6/5,15/4)$ and the second is $(6,12,6/5,60)$. For each list the passive-index-2 rank in [TRIPLE22.md, §5](TRIPLE22.md) gives $g\ge3$ at order 25, hence a gain of at least $1\,029$ rational dimensions. A second verified passive index for the same list raises the guarantee to $1\,372$.

When $g=\delta$, there is an exact sufficiency criterion
$$
 J_k(W_a)=F\quad\Longleftrightarrow\quad C\subseteq J_k(W_a).
 \tag{2}
$$
For example, $\dim_{\mathbb Q}J_k(W_{a+1})\ge343(\dim_K F-\delta)$ suffices. So does **any** family attainable at $a$ inside $C$ of this dimension. Neither lower bound is assumed for (1). The contribution of the new boundary is settled in the unconditional rows, while attainment inside $C$ is a separate problem. The exact cutoff at 22 is obtained separately in [TWENTYTWO.md](TWENTYTWO.md).

## 1. Sharpness of the geometric relaxation

We give the count first for general integers $A\le B$ and $m\ge1$. Write
$$
 h=B-A,\quad e=2m+46-A-B,\quad
 d=4p-46,\quad c_0=2p-B,
$$
where $p$ is an integer satisfying $c_0\ge m-1$. Assume also $A+B-46-(m-1)\ge2$. Invert with $y_i=1/t_i$ and multiply by $\Pi^p$, where $\Pi=\prod_i y_i$. This identifies the ambient local jet spaces. Let $U_p$ be the span of **all** degree-$d$ monomials with pair orders at least $c_0+h$ through index 1 and at least $c_0$ elsewhere. Write $\mathcal J$ for multiplicity-$m$ jet evaluation in the inverted coordinates and $\mathcal E$ for the whole ambient jet space, of dimension $6\binom{m+2}3$.

The exact codimension in $\mathcal E$ is
$$
 \operatorname{codim}_{\mathcal E}\mathcal J(U_p)
 =3\sum_{\substack{0\le s<m\\s<e}}(s+1)(e-s)
 +\begin{cases}
 \nu_e&0\le e<m,\\
 0&\text{otherwise},
 \end{cases}
 \qquad
 \nu_e=\#\{0\le j\le e:j\equiv c_0\bmod2\}.
 \tag{3}
$$
This is independent of $p$ in the stated range. Moreover $\mathcal J(U_p)$ contains the full kernel of restriction to $Z_{e+1}$ when $0\le e<m$. Here $Z_b$ denotes the local jets reduced modulo $(L,G)^b$ as in [PATTERN.md, §2](PATTERN.md).

### Representatives and lower bound on rank

Use $L,Q,G$ and the plane cubic $\Gamma=V(L,G)$ as in [PATTERN.md, §§2–3](PATTERN.md). For each $i+j=s<m$ put
$$
 q=m-s,\quad c_0-j=2u+\eta\quad(\eta=0,1),\quad
 N=d-i-3j-4u-h=2q+s-e+2\eta.
$$
Here $u\ge0$. Use the following representatives in $U_p$,
$$
 L^iG^j\Pi^u y_1^h H_N .
 \tag{4}
$$
If $\eta=0$, allow any degree-$N$ form $H_N$. If $\eta=1$, use forms each of whose monomials contains at least three different variables. Indeed $G$ contributes at least one to every pair order. Each such monomial supplies the remaining one when $\eta=1$.

For $\eta=1$ these $H_N$ restrict to **all** forms on $\Gamma$ vanishing at the six marks $P_{ab}=V(L,y_a,y_b)$. On the plane, restrict a representative to $y_\ell=0$. It is a multiple of the product of the other three coordinates, which cut the three distinct marks there. Lift the multiplier to the plane and subtract this multiple. It has zero restriction to the other three lines. Do this for all four lines. The remainder is divisible by $\Pi$. The same argument for degree below three gives just zero. Thus the restriction spaces of degree $n$ have dimensions
$$
 H_0(n)=\begin{cases}0&n<0,\\1&n=0,\\3n&n>0,\end{cases}
 \qquad H_1(n)=\max(0,3n-6).
$$
For $H_1$, the six conditions are independent from degree two onwards by the products of the two nonvanishing coordinates at each mark.

In the graded jet piece of order $s$ in $(L,G)$, (4) supplies the $L^iG^j$ component. The factor $\Pi^u y_1^h$ is a unit at the chain points. Its component rank is
$$
 H_\eta(N)-H_\eta(N-2q).
 \tag{5}
$$
Indeed, the kernel on $\Gamma$ consists of multiples of $Q^q$, by successive division as in [FULL-THIRTEEN.md, §3](FULL-THIRTEEN.md). $Q$ is nonzero at every mark, so the quotient retains the six vanishing conditions when these are present. The graded piece has $6q$ dimensions per component since $L,G,Q$ are local parameters at the chain points.

When $s<e$, the second term in (5) vanishes and the rank is $3(A+B-46-s)=6q-3(e-s)$ by the degree hypothesis. At $s=e$ the loss in (5) is one if $\eta=0$ and zero otherwise. For $s>e$ the rank is $6q$. The leading components for a fixed $s$ are independent, and representatives of higher order leave every lower order unchanged. This gives a lower bound on rank by summing (5). In particular when $0\le e<m$, successive lifting through orders $e+1,\ldots,m-1$ fills the entire kernel of restriction to $Z_{e+1}$, starting with no lower terms.

### Matching upper bound

If $e<0$, the preceding construction already fills $\mathcal E$. Otherwise use the filtered space $U_p\cap(L,G)^s$ through $s=\min(e,m-1)$. For clarity, its order-$s$ coefficient of $L^iG^j$ on $\Gamma$ has order at least $c_0-j$ at each mark, plus $h$ at the marks through 1. In local parameters $(L,G,y_a)$ at $P_{ab}$ the pair ideal is $(y_a,G)$, so only the $j$ powers of $G$ can lower the required order in $y_a$. This works for any $p$ as in [PATTERN.md, §3](PATTERN.md). Divide that coefficient on $\Gamma$ by $\Pi^u y_1^h$, using the three simple zeros on each coordinate line. The resulting space has dimension at most $H_\eta(N)=3(A+B-46-s)$ per component. The coefficients detect the associated graded polynomial space, so summing the bounds controls the polynomial quotient by the next power of $(L,G)$. This quotient maps onto the corresponding restricted jet image.

If $e<m$, at order $s=e$ each component with $\eta=0$ has the nonzero kernel class (4) with $H_N=Q^q$. It vanishes to multiplicity $m$ at the chain points, and the indicated leading components are independent on $\Gamma$. Subtract these $\nu_e$ classes. The resulting upper bound on rank through $s=\min(e,m-1)$ agrees with (5), and the rest has already been filled. This proves (3). Counting polynomial coefficients before passing to jets avoids assuming that an arbitrary lift of a kernel element has no higher terms.

### Consequences at the alternating cutoffs

For $13\le k\le25$ choose
$$
 E=\begin{cases}k+21& k\text{ even},\\ k+20& k\text{ odd},\end{cases}
 \quad h=k\bmod2,\qquad A=E-1,\qquad B=E-1+h,
 \qquad p=\lfloor(3E-50)/2\rfloor .
$$
Here $e=h$, $A+B-46-(m-1)=m+1-h\ge2$ and $c_0\ge m-1$. Write $U=U_p$. Then $J_k(T)\subseteq\mathcal J(U)$ since differentiation cannot increase pair sums and summing the caps through each index bounds the original exponents by $p$. As in [NEXTEDGES.md, §2](NEXTEDGES.md), define $C\subseteq F$ by requiring that the restriction to $Z_{h+1}$ be in the restricted image of $U$. In the inverted coordinates,
$$
 C=F\cap\mathcal J(U),\qquad
 \operatorname{codim}_F C=\operatorname{codim}_{\mathcal E}\mathcal J(U)
 =\begin{cases}1& h=0,\\4& h=1.\end{cases}
$$
Indeed the whole kernel of this restriction lies in $\mathcal J(U)$ and $F$ fills $Z_{h+1}$ by [PATTERN.md, §4](PATTERN.md). For even orders $c_0$ is even, giving the single loss at $s=0$. For odd orders $c_0$ is odd, giving a loss at $s=1,j=1$ and a further loss of three at $s=0$. An arbitrary form (4) has not been lifted through $D^4$ to an admissible input.

### Limitation with equal caps 46

At order 26 with caps $(46,46)$ one has $m=23$, $e=h=0$, $p=44$ and $c_0=42$. Formula (3) gives an ambient defect of one. In fact **all of $F$ lies in the relaxation**, a subspace assertion stronger than equality of two dimensions on $Z_1$.

For $p'\ge p$ multiplication by $\Pi^{p'-p}$ sends $U_p$ into $U_{p'}$ and is a unit on jets. Formula (3) gives equal image dimensions since $c_0$ changes by an even number. The inclusion of images is therefore equality under this unit. Take $p'=46$. For every degree-46 form $H(t)$, the form $\Pi^{46}H(1/y)$ is polynomial with pair orders at least 46. It belongs to $U_{46}$, which proves the assertion after transferring back to $p=44$. The relaxation alone cannot rule out this layer. This says nothing about lifting its elements to actual rational inputs.

## 2. Detecting the full boundary quotient

The following argument is uniform for $13\le k\le25$, with $E,p,U$ as at the alternating cutoffs in §1. A new pair $(i,j)$ avoids index 1 in even orders and contains it in odd orders. Fix passive positions $c,d'$ at the complementary indices $\mu,\nu$ with $c+d'=50-E$. On the strip of active sum $E$, require that the active exponents be strictly greater than $\max(c,d')$. Thus every mixed sum is at most $E-1$, and the passive sum is smaller still. Use $X=y_i,Z=y_j,V=y_\mu,W=y_\nu$ and the notation
$$
 H(X,Z)=\sum_u h_u X^{p-u} Z^{p-E+u},\quad
 P(V,W)=\sum_{l=0}^4\binom4l(c)_l(d')_{4-l}V^{p-c+l}W^{p-d'+4-l},
$$
where $h_u$ denotes the coefficient at active exponents $(u,E-u)$ and the parentheses are falling factorials. The exponents in these expressions are nonnegative by the pair caps $E$ on the whole strip. Under $D^4$ and inversion, terms involving an active derivative lie in $U$. All other terms give $HP$.

At $P_{ij}$ choose $W=1$. Along $\Gamma$ we have $V=t+O(Z)$, $X=\rho Z+O(Z^2)$ with
$$
 \rho=-g_i/g_j,\quad t=-L_\nu/L_\mu,\quad
 g_i=s_i(\alpha_i^{-2}-1),\quad L_i=s_i(\alpha_i^2-1)
$$
using the signs of [Tangent18.md](Tangent18.md). In particular $P(t,1)\ne0$ for **every** split above. The ratio $t$ is irrational by independence of $1,\alpha_\mu^2,\alpha_\nu^2$. Its degree divides 343 and exceeds four. After removal of a monomial, $P(t,1)$ is a nonzero rational polynomial in $t$ of degree at most four, since $c+d'\ge4$.

Suppose a sum of strip images belongs to $C$, allowing one split per selected pair. By the intersection equality in §1, add a correction from $U$ so the resulting form has multiplicity $m$ at all chain points. Absorb the active derivative terms into that correction. Put $2p-E=2r+1$.

**Even orders.** Use one pair. Divide the restriction to $\Gamma$ by $Q^m\Pi^r$ using the rules of [FULL-THIRTEEN.md, §3](FULL-THIRTEEN.md). The residual quartic has double zeros at five marks and at least a simple zero at the active mark. Divide by $y_\mu,y_\nu$ in turn. The conic left vanishes at all marks except possibly $P_{\mu\nu}$. Divide by $y_i$. The remaining linear form vanishes at $P_{j\mu},P_{j\nu}$ and is proportional to $y_j$ on the plane. Thus the quartic is a multiple of $\Pi$ on $\Gamma$. Its order at the active mark is at least two, so $H(\rho,1)P(t,1)=0$. An arbitrary attainable value of $H(\rho,1)$ gives 343 rational dimensions modulo $C$.

**Odd orders.** Write $i=1$ and attach a subscript $j$ to the strip notation where needed. Division by $Q^m\Pi^r$ leaves a conic through all six marks, hence zero. Reading the coefficient of order $2r+1$ at each active mark now gives
$$
 H_j(\rho_j,1)=0.
 \tag{6}
$$
Write $H_j=(g_jX+g_1Z)H_j^0$. Modulo $U$ replace $H_jP_j$ by $G H_j^0P_j/(VW)$. This is polynomial. The error includes $XZ$ times a passive linear form in place of $(g_jX+g_1Z)VW$. It raises the active order by one and loses at most one passive power, offset in every mixed pair by the extra active power. Here division by the active linear factor preserves each individual active minimum. The passive sum after inversion is at least $2p-(50-E)+3$, sufficient as well.

On the plane the modified correction from $U$ is divisible by $G$ since the total restriction to $\Gamma$ is zero. Divide the whole plane form by $G$. Its multiplicity at each chain point is at least $m-1$. The divided correction has orders at least $2r+1$ at the three marks through 1 and $2r$ elsewhere, since $G$ has order one on the plane at each mark. The divided strip terms have order at least $2r$ everywhere and at least $2r+1$ at all other marks through 1. On $\Gamma$, division by $Q^{m-1}\Pi^r$ now leaves a linear form $M$. Reading the coefficient of order $2r$ gives
$$
 M(P_{1j})=
 \frac{\partial_X H_j(\rho_j,1)P_j(t_j,1)}
 {g_j\,t_j^{r+1}\rho_j^r Q(P_{1j})^{m-1}},
 \tag{7}
$$
with zero on the right for an absent strip. These formulae use the same representatives $W=1$ for each corresponding evaluation. All factors multiplying the derivatives are nonzero.

The three points lie on the line $y_1=0$ of the plane. Thus if two derivatives vanish, the third must also vanish. Given $\ell\ge1$ selected pairs with independently attainable values and first derivatives, use all $\ell$ values and one derivative, setting the other derivatives to zero. Equations (6) and (7) force all these data to vanish in any relation modulo $C$. Taking a rational basis of each copy of $K$ gives $(\ell+1)343$ rational dimensions. With all three pairs this fills $F/C$. The argument only requires terminal strips **up to terms in $T$**, a useful weakening of complete removal of passive shifts.

## 3. Rational strips for orders 22 to 25

Choose active and passive indices and lower exponents as follows. In the odd rows $\mu,\nu$ enumerate the two indices left after removing $1,j$. In the last row choose $\mu$ with the triple property of §4.

| $k$ | $(i,j)$ | $(\mu,\nu)$ | Active minima $(x,y)$ | Passive exponents $(c,d')$ | Active totals in the prefix |
|---:|:---:|:---:|:---:|:---:|:---:|
| 22 | 2,3 | 1,4 | 7,7 | 3,4 | 17–42 |
| 23 | $1,j$ | $\mu,\nu$ | 6,7 | 3,4 | 16–42 |
| 24 | 2,3 | 1,4 | 6,6 | 2,3 | 15–44 |
| 25 | $1,j$ | $\mu,\nu$ | 5,5 | 2,3 | 14–44 |

By [NEXTEDGES.md, §1](NEXTEDGES.md), the unshifted prefix is onto and we can make it zero while freely prescribing $H(\rho,1)$, and also $\partial_X H(\rho,1)$ in the odd rows. At the fixed passive exponents all seven powers supply the entire passive field by rational inputs. At order 22 the cancellation in §3 of that note applies unchanged.

For the other three orders every positive passive shift through degree 49 lies in
$$
 a+1\le |v|\le49,\qquad
 v_i\ge x,\quad v_j\ge y,\quad v_\mu\ge c,\quad v_\nu\ge d',
 \quad v_\mu+v_\nu\ge c+d'+1 .
 \tag{8}
$$
The lower bounds are preserved by shifts. At degree 50 they imply every pair sum is at most $E-1$. Indeed the complementary passive sum is at least $51-E$, and so are every mixed sum and the active sum by the table. Thus any terminal contribution obeying these bounds is in $T$. We need only prescribe (8) through degree **49**, with all remaining terminal terms of the correction in $T$. This saves one degree in the largest triple test.

We use two elementary operations throughout. A surjective block can be truncated at a smaller upper total since higher starts do not contribute there. Missing lower totals can be restored in increasing degree whenever all seven powers are available at their starts. Leading coefficients are arbitrary in $K$ by radical independence, and the same block corrects higher outputs subsequently. Positive shifts at a frozen index are handled in later blocks. These operations apply to the following pair tests, where odd means index 1 and even means any other index. The displayed totals are **active** totals.

| Type | Bases | Certified totals | Source |
|---|:---:|:---:|---|
| Even, even | 7,7 | 17–42 | [NEXTEDGES.md, §1](NEXTEDGES.md) |
| Odd, even | 6,7 | 16–42 | [NEXTEDGES.md, §1](NEXTEDGES.md) |
| Odd, even | 7,8 | 18–40 | [Wide20.cs](Wide20.cs), excess 3–25 |

**Both passive exponents below seven.** Freeze their actual values, working in increasing order of their sum $S$. Use the corresponding prefix row of the first table with upper total $49-S\le E-2$ and lower total $\max(x+y,a+1-S)\le a-(50-E)$. Restore any missing low starts as above. All their exponents are at most nine.

**One passive exponent below seven.** Fix its value $f$ in increasing order. The other passive index, now moving from seven, will be called the high index. The last inequality of (8) is automatic. We first bring both original active indices up to seven by the following subdivisions. Use minima with the specified thresholds as labels, solving labels in increasing sum. A frozen coordinate is below its threshold and fixed at its label. Each moving coordinate runs from its threshold. Shifts changing the label increase its sum.

* At order 23 the only lower face has index 1 fixed at six. This leaves an even pair from $(7,7)$ through $49-f-6\le40$.
* At order 24 the two active indices are even. With both fixed at six, the high singleton ends at $49-f-12\le35$. With one fixed at six, a high even index gives an even pair from $(7,7)$ through at most 41. For a high odd index, $f\ge3$. First freeze the remaining even index at seven, leaving the high singleton through at most 33. Then take the odd-even pair from $(7,8)$ through at most 40.
* At order 25 the high index is even. First use thresholds $(6,7)$ on the odd and even original active indices. When both are frozen the high singleton ends at $49-f-5-5\le37$. When only the odd one is frozen at five, use the even pair from $(7,7)$ through at most 42. When only the even one is frozen at five or six, use the odd-even pair from $(6,7)$ through at most 42. Finally raise the odd threshold to seven, treating the slice at six by an even pair from $(7,7)$ through at most 41.

In each case retain the lower total $a+1$ of (8) including the frozen coordinates. The moving pair begins no later than its certified lower total in the second table. For example the first case at $f=3$ needs sums from 15, with 15 and 16 restored before the test from 17. All restored starts admit the seven leading powers. The singletons begin at seven, except that at order 25 with $f=2$ and both active positions five they begin at eight. Section 5 verifies both singleton tests. The remaining three indices now all run from seven, as treated in §4.

**Both passive exponents at least seven.** Restore degrees through 27 in increasing order using all leading powers since every exponent is at most $27-(5+5+7)=10$. For degrees 28 through 49 the remaining positions are in the free region with minimum $(4,4,4,4)$ of [SHELL20.md](SHELL20.md) and [TRIPLE20.md](TRIPLE20.md). Indeed every pair sums to at least ten, every triple to at least seventeen, and the triple complementary to index 1 to at least eighteen. These are precisely the needed upper bounds at each layer. Prescribe the remaining corrections there and zero everywhere else in that free region, including its whole terminal layer. The free construction supplies zero outside the region. This finishes cancellation without any further change modulo $T$.

As a support check, these are the numbers of positions per chosen strip. To reproduce them, range the four coordinates $(v_i,v_j,v_\mu,v_\nu)$ from $(x,y,c,d')$ upwards with total at most 50, requiring total at least $a+1$ and passive sum at least $c+d'+1$. Count total 50 separately. At lower totals use the number of passive coordinates below seven and, when there is exactly one, the subdivisions above.

| Order | Both below seven | One below, singleton | One below, pair | One below, triple | Both at least seven | Total 50 |
|---:|---:|---:|---:|---:|---:|---:|
| 23 | 4,225 | 0 | 2,329 | 18,926 | 14,950 | 5,425 |
| 24 | 8,444 | 445 | 6,024 | 25,856 | 17,550 | 7,106 |
| 25 | 9,586 | 508 | 13,429 | 25,856 | 23,751 | 8,400 |

In each of the last two rows exactly 378 of the triple positions have active total 47. These are the triples starting at $(7,7,7)$ with excess 26, counted by $\binom{28}2$.

## 4. The triples used in cancellation

After the one-passive subdivision of §3 the three moving coordinates run from seven through total $49-f$. The overall lower bound is automatic since $a+1-f\le21$. Each fixed coordinate below seven provides all scalars in its degree-seven field irrespective of the particular frozen exponent. Only the active map at zero shift of that coordinate is being used here.

* With index 1 fixed, the three moving degrees are all 32. The test in [TWENTYONE.md, §§2–3](TWENTYONE.md) gives totals 25 through 47. Restore 21 through 24 by the leading powers and truncate.
* With a nonfirst index fixed and $f\ge3$, the upper total is at most 46. The three-coordinate calculation in [TRIPLE22.md, §3](TRIPLE22.md) applies to any nonfirst passive index, using [SHELL20.md, §1](SHELL20.md) and the corresponding test in [TRIPLE20.md](TRIPLE20.md). Explicitly, at thresholds $(7,8,8)$ freeze the even indices at seven when below threshold. Two frozen sevens leave an odd singleton through 32. One leaves the pair $(7,8)$ through 39. The rest starts at $(7,8,8)$ and uses the subsequent subdivisions of the cited calculation, ending with $(9,9,9)$ through 46. Its low totals 21 through 23 are restored by leading powers.
* The only case left is $f=2$ at order 25 with fixed nonfirst index $\mu$. The extra condition in (1) is surjectivity of the test in [TRIPLE22.md, §§1–2](TRIPLE22.md) with that passive index and total 21 through 47. The matrix has 179,046 rows and 181,656 columns over $\mathbb Q(\alpha_\mu)$. Its active map is identical at fixed exponent two and three. The larger total 48 is unnecessary.

One such verified nonfirst index permits both pairs $(1,j)$ with $j\ne1,\mu$. Two distinct verified indices permit all three pairs by choosing a complementary verified index for each. The assertions for order 25 are to be applied list by list and only with those indices for which the triple condition holds. No invariance under changes of the passive index is assumed. Together with §2 this proves (1).

## 5. Reproduction of the singleton tests

Use the certificates of [NEXTEDGES.md](NEXTEDGES.md), [TWENTYONE.md](TWENTYONE.md), [SHELL20.md](SHELL20.md) and [TRIPLE20.md](TRIPLE20.md), and for the conditional rows the corresponding tests of [TRIPLE22.md](TRIPLE22.md). The only additional ranks needed above are univariate. The other three frozen radicals already generate $K$. With $D$ equal to the individual degree, take all allowed powers at starts $a\ge b$ and all outputs from $b$ through 37. The modular ranks at each listed ratio are as follows.

| $D$ | $b$ | Inputs | Rank |
|---:|---:|---:|---:|
| 31 | 7 | 54 | 31 |
| 31 | 8 | 47 | 30 |
| 32 | 7 | 58 | 31 |
| 32 | 8 | 51 | 30 |

This JavaScript reproduces the numbers. It uses the branch recurrence of [LAYERS.md](LAYERS.md), followed by row elimination modulo 72,661. A nonzero minor lifts since the root and seven are units. All sums use fewer than 40 products of reduced residues or smaller integer multiples, within exact integer arithmetic.

~~~js
const p=72661, mod=x=>(x%p+p)%p;
function pow(x,n){let t=1;for(;n;n>>=1,x=x*x%p)if(n&1)t=t*x%p;return t}
function rank(A) {
  let r=0;
  for(let i=0;i<A.length;i++){
    const v=A[i];
    for(let j=0;j<v.length;j++)if(v[j]){
      const z=pow(v[j],p-2);
      for(let t=j;t<v.length;t++)v[t]=mod(z*v[t]);
      for(let k=i+1;k<A.length;k++){
        const a=A[k][j];
        if(a)for(let t=j;t<v.length;t++)A[k][t]=mod(A[k][t]-a*v[t]);
      }
      r++;break;
    }
  }
  return r;
}
function test(u,v,D,low,n){
  let z=1;while(z<p&&pow(z,7)*v%p!==u)z++;
  if(z===p)throw Error('root');
  const C=Array.from({length:8},(_,e)=>[pow(z,e)]);
  const A=[1,-14,49,-36],inv=pow(7*C[6][0]%p,p-2);
  for(let d=1;d<n;d++){
    C[0][d]=C[1][d]=0;
    for(let twice=0;twice<2;twice++){
      for(let e=2;e<=7;e++){
        let w=0;
        for(let l=0;l<=d;l++)w+=C[1][l]*C[e-1][d-l];
        C[e][d]=mod(w);
      }
      let w=-(A[d]||0)*C[7][0];
      for(let l=0;l<=Math.min(d,3);l++)w+=A[l]*C[7-2*l][d-l];
      if(twice&&mod(w))throw Error('series');
      C[1][d]=mod(C[1][d]-mod(w)*inv);
    }
  }
  const M=[];
  for(let a=low;2*a<=D;a++)for(let e=0;e<=Math.min(6,D-2*a);e++)
    M.push(Array.from({length:n},(_,j)=>C[e][j+low-a]||0));
  return [M.length,rank(M)];
}
for(const [u,v,D] of [[5,4,31],[6,1,31],[5,2,32],[12,1,32],[6,5,32],[15,4,32],[60,1,32]]){
 for(const b of [7,8]){
    const [n,r]=test(u,v,D,b,38-b);
    console.log([u,v,D,b,n,r]);
 }
}
~~~
