# Order twelve requires a start at 45 or earlier

**Erdős 677 · Length seven · Research note for review · 29 December 2026**

## Result

Let $W_a$ denote the actual rational space at layer 50 defined in [LAYERS.md](LAYERS.md). Write $J_{12}=B_8D^4$. For each of $(5/4,5/2,6/5,15/4)$ and $(6,12,6/5,60)$ we obtain the following bounds for $r_a=\dim_K\operatorname{span}_K J_{12}(W_a)$.

| Earliest start $a$ | Lower bound | Upper bound |
|---|---:|---:|
| 47 | 982 | 986 |
| 46 | 985 | 989 |
| 45 | 990 | 990 |

Thus 45 is the latest sufficient starting layer **for the field span**. This implies no assertion of surjectivity onto the $990\cdot343=339570$ rational coordinates. The distinction between a projection at one embedding and all rational coordinates is essential.

## 1. Exponent ceilings

Suppose a term of $H_{50}$ has exponent vector $v$. Fix a coordinate $i$ and extract the coefficient with exponents $v_h$ in all the other variables, allowing $t_i$ to vary. The other starting exponents are at most $v_h$. Therefore the starting exponent at $i$ is at least $m=a-50+v_i$. After division by $t_i^m$ the coefficient series has zero terms through degree $49-a$. For the large $m$ considered below it is a linear combination over $K$ of
$$
 t^h B(t)^e,\qquad 2h+e\le d_i-2m,\quad 0\le e\le6,
 \qquad B=Y_i/(\alpha_i X_i).
$$
If the degree bound is negative the coefficient vanishes. For the first coordinate, $m\ge15$ leaves at most $1,B$, independent through order one since $[t]B=2(\alpha_i^{-2}-1)\ne0$. At an even-degree coordinate, $m\ge16$ leaves at most the constant, and $m=15$ gives $1,B,B^2,t$ independent through order three. The latter follows from [ORDER-ELEVEN.md, §3](ORDER-ELEVEN.md), or by the local modular check in [formal-jets.mjs](formal-jets.mjs).

For $a=47$ this excludes $v_1\ge18$ and $v_i\ge19$ for $i>1$. For $a=46$ it excludes every $v_i\ge19$. The caps are therefore $(17,18,18,18)$ and $(18,18,18,18)$ respectively.

For a cap $b$ write $H=t^b R(1/t)$ with $R$ homogeneous of degree $|b|-50$. Applying $D$ preserves the prefactor and raises the inverted degree by one, as in [NINTH.md, §2](NINTH.md). The six inverted points lie on a smooth plane conic. The coordinate inversion and the prefactor are invertible locally. By the rank formula (3) in [FORMAL-JETS.md](FORMAL-JETS.md), the upper bounds are $R(25,9)=986$ and $R(26,9)=989$, using $R(d,m)$ there for the formal jet rank.

## 2. Selecting two branches and retaining seven conjugates

Let $L=K(\zeta)$ for a primitive seventh root of unity. The degrees 343 and 6 are coprime. Thus adjoining the roots of unity preserves the radical basis, and the 343 embeddings of $K$ into $L$ over the rationals are indexed by the three independent choices of seventh roots. After extending the rational input and output spaces to $L$, an element of $K$ in the output has 343 coordinates given by these evaluations. Explicitly $a\otimes b$ maps to $(a\,\nu(b))_\nu$, with the scalar $a$ held fixed. This identification is invertible by the three finite Fourier transforms. In particular the rational prefix is zero if and only if it vanishes at **all** the evaluations.

Extending scalars commutes with the kernel and image used to define $W_a$. Projecting its extension to the identity embedding gives the $L$-span of the original forms. A rank there equals the rank of the corresponding $K$-span. We use this only for the field-span question.

Choose two active indices $i,j$ and put the other two in their natural order. We call these last two indices passive. Prescribe their starting exponents $(x,y)$ as follows, numbering the pairs from 1 through 4. Write $n$ for the number of drops and $E$ for the final sum in the two active pairs.

| Active indices | Passive exponents | $n$ | $E=50-x-y$ | First active sum $E-n$ |
|---|---|---:|---:|---:|
| $(1,2),(1,3),(1,4)$ | $(10,10)$ | 4 | 30 | 26 |
| $(1,2),(1,3),(1,4)$ | $(9,9)$ | 5 | 32 | 27 |
| $(3,4)$ | $(8,9)$ | 5 | 33 | 28 |

At each passive index with start $x$ (respectively $y$), use a linear combination whose normalized expansion after factoring out $t^x$ is one at the principal root and zero at the other six roots, modulo $t^n$. Such a selector exists over $L$. At starts $x,x+1,\ldots,x+n-1$ the remaining degree is at least six since $d_i-2x\ge6+2(n-1)$. At each step all seven powers of $Y_i/X_i$ are available, and their evaluations on the seven roots are an invertible Vandermonde matrix. First prescribe the constant and then cancel each unwanted correction successively.

Write $s=(1,1,\epsilon,-1)$ and $\sigma=-s_i s_j$. After selecting the two passive values, the compatible active values are
$$
 \alpha_i\zeta^h,\quad \alpha_j\zeta^{\sigma h},\qquad 0\le h<7.
$$
Use all active monomials with starts of sum $E-n$ through $E$ and the usual bounds on exponents. Require the active layers of sums below $E$ to vanish at these seven evaluations. After multiplication by the selectors, every other evaluation already vanishes through layer 49 because one selector contributes at least $n$ extra steps. At the seven selected evaluations the active vanishings suffice. All products start at $50-n$ or later. At the identity embedding the resulting layer 50 is just the active final form times the two passive monomials.

### Why the last positions first appear at 45

There is also a two-coordinate obstruction for $W_{46}$. For a pair containing the first index put $E_0=32$. For any other pair put $E_0=33$. Every layer-50 exponent vector $v$ in $W_{46}$ satisfies
$
 v_i+v_j<E_0.
$
Indeed fix the output exponents of the passive variables and suppose the active sum $E$ is at least $E_0$. Extracting those two passive coefficients leaves a combination of active monomials whose starting sums are at least $E-4$, since the passive starting exponents cannot exceed the extracted ones. The passive coefficients are unchanged on all seven compatible choices of active roots. The active prefix through sum $E_0-1$ must vanish on all seven.

The maximum possible active start is $E_0-1$. The matrix for all starts from $E_0-4$ through $E_0-1$, evaluated through $E_0-1$ on those seven choices, has full column rank modulo 72,661. The two sizes are 99 and 70 columns respectively. [pair-lift.mjs](pair-lift.mjs) checks all six choices in each example by the branch recurrence below. This proves injectivity in characteristic zero. Larger $E$ use a subset of the same columns. Hence the extracted combination vanishes identically. The five-drop families in the table attain the first excluded sums at start 45.

## 3. Exact prefix and the finite calculation

Put $c=\alpha_j/\alpha_i^\sigma$. The two active radicals are independent and $c^7=r_j/r_i^\sigma$. In particular $[\mathbb Q(c):\mathbb Q]=7$ and $1,\alpha_i,\ldots,\alpha_i^6$ are independent over $\mathbb Q(c)$. For the seven active evaluations split each coefficient into the seven characters of $h$. A term $\alpha_i^u\alpha_j^v$ contributes to character $b=(u+\sigma v)\bmod 7$ with multiplier
$$
 c^v r_i^{\lfloor(u+\sigma v)/7\rfloor}\alpha_i^b.
$$
Removing the common nonzero $\alpha_i^b$ leaves a matrix over $\mathbb Q(c)$. The character transformation is invertible over $L$.

The exact calculation in [pair-lift.mjs](pair-lift.mjs) uses the polynomial parts and inverse series from [LAYERS.md, §2](LAYERS.md) through drop five. For each column it also takes the seven multipliers $1,c,\ldots,c^6$ and expands the outputs in the same basis. The rank over $\mathbb Q$ of this expanded matrix is seven times the rank over $\mathbb Q(c)$. Integer elimination uses a constant common denominator and divides out common factors. This calculation only concerns the prefix.

The second calculation uses $p=72661$, $\zeta=18372$ and the least positive roots of the first three ratios modulo $p$. It uses the original monomials with the branch series computed from
$$
 B^7-14AtB^5+49A^2t^2B^3-36A^3t^3B
 =1-14t+49t^2-36t^3,\qquad A=\alpha^{-2}.
$$
At each order the unknown coefficient has multiplier seven. Elimination includes all seven evaluations in the prefix and just the principal evaluation at sum $E$.

| Active pairs | Inputs per pair | Exact prefix rank | Modular prefix rank | Final pivots |
|---|---:|---:|---:|---:|
| First three choices, four drops | 344 | 175 | 175 | 7 |
| Same pairs, five drops | 199 | 189 | 189 | 7 |
| Last choice | 151 | 150 | 150 | 1 |

With four drops each active pair supplies all seven positions $(a,30-a)$ for $12\le a\le18$. With five drops the same pairs supply all seven positions with active exponents $(a,32-a)$ for $13\le a\le19$ in the reduced calculation. The last supplies one vector with active exponents $(a,33-a)$ for $14\le a\le19$, in increasing order. The reduced coordinates are $(1,4731,48466,31592,68206,71437)$ in the product example and $(1,46382,42808,44621,49896,25041)$ in the balanced example.

For clarity, these reductions justify a simultaneous lower bound as follows. In each active system choose a nonzero prefix minor of the full exact rank that remains invertible at the indicated reduction. Solve for its pivot variables over the localization at that reduction. Since the minor has full characteristic-zero rank, all remaining prefix equations follow. Thus every modular kernel vector lifts to a characteristic-zero kernel vector there. All projections of these lifts can be reduced again, and the selectors have unit Vandermonde determinants at this prime. The same argument applies to the full 47–49 prefix using its exact rank 786,219 from [LAYERS.md](LAYERS.md). Equivalently one can use a single stacked map with the eight independent prefix blocks and a common final projected output.

## 4. Projecting the combined families

[Twelfth.cs](Twelfth.cs) evaluates the layer-50 rows of [JetLayers.cs](JetLayers.cs) at the principal specialization by summing the radical coefficients in the rescaled basis $z_i=\alpha_i/\rho_i$ at $z_i=1$. A preliminary elimination retains 1,062 independent forms from this list. It computes the six eighth jets of $D^4H$ by the affine Taylor recurrence starting at order 12. The previous forms give 982 pivots. The 21 monomials with four drops raise this to 985. The next 21 monomials and the one linear combination with five drops raise the rank to 990 in both cases. This proves the claimed lower bounds after lifting. A modular rank of 982 does not provide an upper bound of 982.

Use `pwsh -NoProfile -File ./VerifyJetRank.ps1 -Stage Twelve` for the two examples. This stage includes the two Node.js checks. It also uses the exact prefix result of [LAYERS.md](LAYERS.md). No large residual matrix is needed for this stage.
