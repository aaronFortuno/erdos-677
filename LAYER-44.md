# The order-twelve boundary is filled at layer 44

**Erdős 677 · Length seven · 30 December 2026 · Research draft**

For the two ordered examples $(5/4,5/2,6/5,15/4)$ and $(6,12,6/5,60)$ take the rational layer spaces of [LAYERS.md](LAYERS.md) and $J=J_{12}=B_8D^4$. Its target has dimension $990\cdot343=339570$ over $\mathbb Q$. Throughout, rank bounds concern each example separately.

**Theorem.** For the subspaces $S\subset S'$ of [RATIONAL-45.md](RATIONAL-45.md), of dimensions 986 and 989 over $K$, the images of $J(W_{44})$ in both quotients are surjective over $\mathbb Q$. In the quotient by $S$ the rank rises from at most 1,183 at start 45 to exactly 1,372. Thus 44 is the latest sufficient start **for this quotient**. Additionally $\dim_{\mathbb Q}W_{44}\ge356335$ before projection. For the actual projected ranks we have

| Start | Lower bound | Upper bound |
|---|---:|---:|
| 47 | 286,244 | 286,258 |
| 46 | 301,490 | 337,855 |
| 45 | 315,364 | 339,381 |
| 44 | 315,581 | 339,570 |

The upper bounds are from [LAYERS.md](LAYERS.md), [CUBIC.md](CUBIC.md) and [RATIONAL-45.md](RATIONAL-45.md), or the target size. At start 44 the gap of 23,989 is an upper bound on the possible deficit. Whether any deficit exists is open. The bound of eight collisions in a single interval of width $N^{41/100}$ is unchanged.

## 1. Active systems and the rank 259

Use $d=(31,32,32,32)$ and $s=(1,1,\epsilon,-1)$, with $\epsilon=1,-1$ in the order above. Let $K$ be the degree-343 radical field, $\alpha_i^7=r_i$ and $\prod_i\alpha_i^{s_i}=1$. Fix two active indices $i<j$. The passive indices in increasing order are $r,k$, with initial exponents $x,y$. Put $R=\mathbb Q(\alpha_r,\alpha_k)$. Its degree is 49 and $[K:R]=7$. Write $E=50-x-y$ and take $n$ drops.

Use every active start $(a,b)$ with $a\ge A$, $b\ge B$ and $E-n\le a+b\le E$. Use all powers $0\le e\le\min(6,d_i-2a)$ and the corresponding powers at $j$. For an empty range there is no input. Use the original branch series from [LAYERS.md](LAYERS.md) with coefficients in $R$ multiplying the active inputs. The prefix collects all active coefficients below degree $E$, and the terminal output collects degree $E$ on its kernel. Splitting over $K(\zeta_7)$ gives seven compatible branches $(\alpha_i\zeta_7^h,\alpha_j\zeta_7^{-s_i s_j h})$ over the principal passive choice. All other passive choices are conjugate in characteristic zero.

The following table gives **modular ranks** at 72,661. The terminal column is the increment in rank on adjoining all seven terminal evaluations. A dash means the increment is unused. The labels “odd” and “even” refer to the first active degree $d_i$.

| Type | $E$ | $n$ | $(A,B)$ | Inputs | Prefix slots | Prefix rank | Terminal |
|---|---:|---:|---|---:|---:|---:|---:|
| Odd | 31 | 3 | (12,13) | 99 | 105 | 81 | — |
| Odd | 31 | 4 | (13,14) | 108 | 70 | 70 | 35 |
| Odd | 32 | 6 | (12,13) | 255 | 189 | 189 | 56 |
| Even | 32 | 3 | (13,13) | 70 | 105 | 66 | 4 |
| Even | 32 | 5 | (13,13) | 207 | 140 | 140 | 49 |
| Even | 33 | 6 | (11,11) | 277 | 357 | 259 | 18 |
| Even | 33 | 6 | (13,13) | 207 | 189 | 189 | 18 |

[The small verifier](layer-44.mjs) computes these ranks for all three pairs of each type in each example. In the first and fourth rows all possible starts are included. For example, an even pair of sum at least 29 has both starts at least 13 since each is at most 16.

**Lifting.** A nonzero modular minor lifts. In every row with a full prefix, this also proves the exact prefix rank and gives the stated terminal lower bound in characteristic zero. In the last two rows the prefix ranks are both exact. Indeed, among the 277 inputs the 207 with both starts at least 13 can occupy at most
$$
 7(2+3+4+5+6+7)=189
$$
prefix slots since their exponents only increase. All other inputs add at most $277-207=70$ dimensions. This gives $259$ without a large integer elimination. The kernel of the restricted system already has dimension $207-189=18$ over $R$. These 18 dimensions inject into the terminal layer. The rank on the principal branch is exactly eight since there are only eight possible exponents $13,\ldots,20$ and the modular rank is eight.

For future use, in an arbitrary form from $W_{50-n}$ fix the final passive exponents $x,y$ and extract that coefficient. The resulting active series has multipliers in $R$ and all starts have sum at least $E-n$. Its prefix must vanish. Thus an upper bound on the dimension of the unrestricted active kernel gives a rational upper bound after multiplication by 49, even when different starts can cancel in the full prefix.

## 2. Passing from the pair to four variables

We describe the rational lift including all passive corrections. At a passive start $x$ with at least seven available powers, represent the seven basis elements by their corresponding powers of $Y_r/X_r$. At each positive shift $q$ up to $n-1$, cancel the coefficient by an input starting at $x+q$ whenever $d_r-2(x+q)\ge6$. This is possible over $\mathbb Q$ since the coefficient is in $\mathbb Q(\alpha_r)$ and the seven leading powers are a basis. Apply the same construction at $y$. Multiplying the two gives a lift of every coefficient of $R$.

At unshifted passive exponents the ordinary prefix is zero. Any other remaining prefix terms occur where at least one passive coordinate has fewer than seven powers available. Repair them in increasing total degree using independent starts at each such position. At position $v$ the leading values have dimension
$$
 c(v)=\#\{(e_1+e_4,e_2+e_4,e_3+\epsilon e_4)\bmod7:
 0\le e_h\le \min(6,d_h-2v_h)\}.
$$
Each distinct triple represents a different basis line of $K$. At worst we impose $343-c(v)$ rational constraints on the ordinary kernel and then choose a rational linear preimage for the supported remainder. Later corrections preserve the shortfall in at least one passive coordinate. All have $v_i\ge A$, $v_j\ge B$, $v_i+v_j\ge E-n$ and passive exponents at least $x,y$. Thus summing the costs over this region up to layer 49 is safe, including descendants of repairs. No such input affects the terminal block with the original passive exponents.

The exhaustive costs in the verifier are

| Type | $E,n$ | $(A,B)$ | Passive splits | Costs in order of increasing $x$ |
|---|---|---|---|---|
| Odd | 31,4 | (13,14) | $x+y=19$, $6\le x\le13$ | 749, 42, 0, 0, 0, 0, 42, 749 |
| Even | 32,5 | (13,13) | $x+y=18$, $8\le x\le10$ | 0, 0, 0 |
| Odd | 32,6 | (12,13) | $x+y=18$, $8\le x\le10$ | 0, 0, 0 |
| Even | 33,6 | (13,13) | $x+y=17$, $7\le x\le9$ | 0, 0, 0 |

All bounds on the support of the tails below follow from the same region with total degree 50. For example, a mixed pair sum is at most 50 minus the sum of the two lower bounds at the complementary indices.

## 3. Surjectivity on the boundary

First use an even pair $i,j$ and $(x,y)=(8,9)$ at $(1,k)$. Here $E=33$. By §2 the entire restricted 18-dimensional active kernel lifts. Every term with a positive passive shift has active sum at most 32. The mixed sums are at most $50-13-8=29$ and the passive sum is at most 23. Thus only the unshifted block can matter modulo $S'$.

In the inverted coordinates of [RATIONAL-45.md, §3](RATIONAL-45.md), put $u_i=\alpha_i^{-2}$ and $g_i=s_i(u_i-1)$. Write $c_a$ for the active terminal coefficients. Only the purely passive part of $D^4$ survives modulo $S'$, leaving
$$
 H P_{8,9},\qquad H=\sum_{a=13}^{20} c_a y_i^{23-a}y_j^{a-10}.
$$
Here $P_{8,9}$ is the fixed passive form there, of degree 33, with both exponents at least 14. Set $M=y_i^6 y_j^7$. Modulo $S'$ we may replace $H$ by $\lambda M$ where
$$
 \lambda=\frac{H(g_i,-g_j)}{M(g_i,-g_j)}.
$$
Indeed $H-\lambda M$ is divisible by $g_jy_i+g_i y_j$. Its quotient retains both active exponents at least three. Multiply that quotient by $GP_{8,9}/(y_1y_k)$ and subtract. The error has active sum 14, passive sum 32 and mixed sums at least $4+13=17$. It lies in $U_{46}(14)$ as required. This checks the extra endpoints 13 and 20 explicitly.

The map $c\mapsto H(g_i,-g_j)$ is $R$-linear to $K$. The last row of §1 has rank **seven** on adjoining precisely these seven evaluations to its full prefix, for each even pair and each example. Equivalently a minor of size $189+7$ survives. Since $[K:R]=7$, all of $K$ is attained and so is every $\lambda$.

For at least one of the three even pairs, $MP_{8,9}$ has nonzero class modulo $S'$. Indeed the six families in [COUPLED.md, §6](COUPLED.md) give at least 1,155 dimensions modulo $S$. Only 1,029 fit in $S'/S$. The three odd families lie in $S'$ and the other three have exactly these passive exponents and the same reduction, with a shorter range of $a$. Hence at least one such class must be nonzero. Its $K$-multiples fill the 343 rational coordinates modulo $S'$. The odd families already fill $S'/S$ by [RATIONAL-45.md, §5](RATIONAL-45.md). Together they give all 1,372 dimensions modulo $S$.

## 4. Before projection

Take both six-drop rows of §2. Their designated terminal blocks have active sum 32 through index 1 or 33 otherwise. All terms with a positive passive shift have strictly smaller active sum. In every family the mixed sums are at most 31 through index 1 and 32 otherwise, and passive sums are at most 24. Consequently the 18 designated blocks do not interfere. Each odd block supplies $56\cdot49$ rational dimensions and each even block supplies $18\cdot49$.

On those same blocks the entire $W_{45}$ has at most $10\cdot49$ and $1\cdot49$ dimensions per block respectively by passive extraction and the five-drop ranks 189 on 199 and 150 on 151 inputs in [PAIR-LIMIT.md](PAIR-LIMIT.md). Comparing the projections to these blocks and using [REPAIRS.md](REPAIRS.md) gives
$$
 \dim_{\mathbb Q}W_{44}\ \ge\ 328552+9\cdot49(56-10+18-1)=356335.
$$
This exceeds the size of the projected target by 16,765. The dimension before projection alone cannot decide the projected rank.

## 5. A large subspace inside the pair caps

Use the box $\mathcal B$ of degree-50 exponents with
$$
 v\le(17,18,18,18),\qquad v_1+v_j\le31,\qquad v_i+v_j\le32\quad(1<i<j).
$$
It contains the support of $W_{47}$ by [TWELFTH.md](TWELFTH.md). The image of this box lies in $S$. Call its 166 positions having an even pair of sum 32 the boundary of the box. The remaining 926 positions are its interior.

**Start 46.** Enlarge $W_{47}$ by the first row of the cost table. For each of the three odd pairs and eight splits the 35 terminal slots are arbitrary over $R$ before repair, since the rank in §1 is $70+35$. These are five active positions over $K$, with the first exponent 13 through 17. Tails and repairs have smaller active sum. They lie in the interior since active exponents are at most 17 and 18, passive exponents at most 17, the passive sum at most 23, and mixed sums at most 30 through index 1 and 31 otherwise. These bounds hold also for mixed and passive sums of the unshifted blocks. Thus the 24 odd blocks are independent of one another on restriction to their positions.

On each of these blocks $W_{47}$ supplies at most $(99-81)\cdot49$ dimensions by §1. Subtract this upper bound and the repair costs. The enlarged space $V_0\subset W_{46}$ satisfies
$$
 \dim_{\mathbb Q}V_0\ge286258+6\big(4\cdot49(35-18)-749-42\big)=301504.
$$
Its box boundary is still governed by the even three-drop inputs.

**Start 45.** Add the second row of the cost table. The 49 terminal slots over $R$ are arbitrary by §1. Impose zero on the two outer positions with first active exponent 13 and 19. This leaves five free $K$ coefficients on each of nine blocks. In the tails the active sum is at most 31 and each active exponent at most 18. The passive sum is at most 23, each passive exponent at most 15 and the mixed sums at most $50-13-8=29$. Hence those tails are in the interior. Each new block had dimension at most $(70-66)\cdot49$ on $V_0$. We obtain $V_1\subset W_{45}$ with
$$
 \dim_{\mathbb Q} V_1\ge301504+9(35-4)\cdot49=315175 .
$$
All these estimates precede application of $J$.

## 6. Bounding the loss inside the box

We bound the dimension of the kernel of $J$ on $V_0$ and $V_1$ by 14 and 966 respectively. This is a calculation with a **larger domain**. It allows arbitrary interior coefficients and keeps only the necessary three-drop equations on the box boundary away from the newly freed positions.

Extend scalars to $K(\zeta_7)$ as in [TWELFTH.md, §2](TWELFTH.md). Fix one phase of $\alpha_1$. There are 49 embeddings left. All seven choices of that first phase give conjugate problems in characteristic zero, so a bound at the principal choice is multiplied by seven. This argument uses only the constraints retained here, which never link different first phases.

At each of the 49 embeddings the 926 interior columns of $J$ are independent modulo 72,661. Eliminate them from the 990 rows, leaving 64 equations on the boundary. The eliminated interior coefficients are uniquely determined in the kernel. To build the remaining map, proceed as follows.

1. Choose the even pair $i,j$ and the remaining even index $k$. A boundary position has $v_1=x$, $v_k=18-x$, necessarily $2\le x\le15$ since $v_k\le16$ and $\max(v_i,v_j)\ge16$. The two active exponents are between 14 and 18. For each of the seven phases of $\alpha_k$, impose the active prefix for all seven compatible embeddings on the 70 three-drop inputs from §1. This gives $3\cdot14\cdot7=294$ blocks. At the reduction the prefix rank is 66 and its kernel has four independent terminal vectors per block.
2. There are $3\cdot14\cdot5=210$ occurrences of candidate positions. Of these 36 are outside the box and have to vanish. Among the others eight occurrences repeat a position. Equate each repeat with the first copy and use that first copy only in the 64 equations. This adds 44 conditions at each embedding. These necessary constraints are valid even if the same monomial is reached from different starts.
3. For $V_1$ free the nine blocks at $x=8,9,10$. Each contributes 35 arbitrary coordinates per fixed phase of $\alpha_k$. There is no overlap or forbidden occurrence at these splits. Computationally we keep the three-drop vectors at these splits and adjoin all the corresponding coordinate vectors. Their span is the same as replacing the three-drop vectors there by those coordinates.

[Interior.cs](Interior.cs) checks the following ranks in the reduced system after eliminating the interior and the prefixes. The number of parameters counts each free block only once.

| Free values of $x$ | Parameters | Rank modulo 72,661 | Maximum nullity per first phase |
|---|---:|---:|---:|
| None | 1,176 | 1,174 | 2 |
| 8 | 1,827 | 1,825 | 2 |
| 8, 9 | 2,478 | 2,476 | 2 |
| 8, 9, 10 | 3,129 | 2,991 | 138 |

**Why the nullity bound lifts.** Use the original stacked system with 926 unknowns per embedding, 70 inputs per nonfree block and 35 coordinates per free block. It includes the jet equations, passive compatibility as encoded in the seven evaluations, the active prefixes, zeros and equalities. Every genuine kernel form has a preimage, and each set of parameters determines at most one form. The modular rank is the displayed rank plus $49\cdot926$ and 66 for every nonfree block. This follows by eliminating those independent pivots first. The same full matrix has at least this rank in characteristic zero by a nonzero minor. This argument needs no equality between modular and exact prefix ranks. The extra rows used for the free splits in step 3 are inserted only after prefix elimination. They span precisely the indicated raw coordinate image.

Thus the loss is at most $7\cdot2=14$ on $V_0$ and its subspace $W_{47}$, and at most $7\cdot138=966$ on $V_1$. The last bound gives at least $315175-966=314209$ dimensions **inside** $S$. We can add 1,155 at start 45 by [COUPLED.md, §6](COUPLED.md), and 1,372 at start 44 by §3. These give the table in the theorem.

## 7. Reproduction and limits

From the repository root run

~~~powershell
node .\layer-44.mjs
pwsh -NoProfile -File .\VerifyInterior.ps1 -Threads 4
~~~

Both commands test both signs. The first uses the original branch recurrence with $F(X)=X^7-14X^5+49X^3-36X$ and the roots from [JET-RANK.md](JET-RANK.md). The second reuses the order-twelve matrix in [Twelfth.cs](Twelfth.cs), compatible branch coefficients from [DualPairs.cs](DualPairs.cs) and modular pivot routines of [Ninth.cs](Ninth.cs) and [DualTransport.cs](DualTransport.cs). The interior elimination handles at most 926 additions of normalized rows per entry. A boundary projection sums at most five products before normalization, and the final reduction has at most $49(64+44)=5292$ pivot slots. Even $5293p^2<2^{53}$ for $p=72661$. The small verifier reduces each product before accumulating the next and the branch recurrence uses coefficients of absolute value at most 49. The inherited numerical bounds and the earlier proofs cited above remain dependencies.

The remaining question at this start concerns the image **inside** $S$. Its dimension over the rationals is $986\cdot343=338198$. The previous obstruction in the one-dimensional field quotient has disappeared. One possible next calculation is to constrain the interior coefficients too, or to construct more independent interior inputs on slices with one passive exponent fixed. No implication about the full conjecture or a better numerical collision bound follows from the present ranks alone. This is an AI-assisted research draft without independent human review.
