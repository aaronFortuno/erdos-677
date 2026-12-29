# Using three entries of a gcd grid in the first factor

**Erdős 677 · Length seven · Research note for review · 29 December 2026**

## Result

Let $F(X)=X(X^2-1)(X^2-4)(X^2-9)$. Take any of the five ordered triples $(r_1,r_2,r_3)=(c,2c,4c)$ in [KERNEL.md](KERNEL.md), so

$$
c\in\{5/4,3/2,15,5/3,15/2\}.
$$

Suppose $F(Y_i)=r_i F(X_i)$ for integers $Y_i>X_i\ge4$. For $T=\min X_i$ and $S=\max X_i-T$ we obtain

$$
T\ge 2^{100\,000\,000}\quad\Longrightarrow\quad
S>2^{-1040000}T^{117/140}>T^{33/40}, \tag{1}
$$

$$
T\ge 2^{650\,000\,000}\quad\Longrightarrow\quad
S>2^{-1000000}T^{127/150}>T^{169/200}. \tag{2}
$$

Thus at either threshold $N$ or above, the corresponding width in (1) or (2) evaluated at $N$ gives at most **17** equal-LCM pairs of length seven with $m\ge n+7$, $n\ge0$ and first centre $X=n+4$ in that closed interval starting at $N$. This follows as in [KERNEL.md](KERNEL.md) from [SEVEN.md](SEVEN.md), since the first four triples there are disjoint and each must lose one label. There is no restriction on the location of the second centre. The simpler exponents go from $0.818$ to $0.825$ and from $5/6$ to $0.845$, respectively. The global bound is unchanged.

## 1. Restricting one factor

Use degrees $(13,13,13)$ as in [KERNEL.md, §2](KERNEL.md). A single factor has the 40 monomials $x^{13-2u-e}y^e$ with $0\le e\le6$, $u\ge0$, $2u+e\le13$. In the first pair replace every monomial $M$ other than $x$ by

$$
M(x,y)-\eta^e x
$$

and remove $x$ itself. Here $\eta=\pm1$ will be fixed for each triple. This is a basis for the subspace vanishing at $(1,\eta)$, since $x$ has value 1 there. Every basis element also vanishes at $(-1,-\eta)$ by odd parity.

Write $g_{ij}=\gcd(X_1-i,Y_1-j)$ and

$$
G=\operatorname{lcm}(g_{00},g_{1,\eta},g_{-1,-\eta})
\,\gcd(X_2,Y_2)\gcd(X_3,Y_3).
$$

For $T\ge2^{10^8}$, by [KERNEL.md, §8](KERNEL.md) we have $G>T^{7/10}/2$. In particular the first three factors before taking the LCM each exceed $T^{7/50}$, the central factor is coprime to both others, and their mutual gcd is at most 2. The evaluated binomial is divisible by all three of the first factors by substitution modulo each of them. Every tensor basis element therefore has integer value divisible by $G$. No coprimality between different pairs is needed. There are $39\cdot40^2=62400$ basis elements.

## 2. Two ranks for each group

Use the notation of [KERNEL.md, §§2–3](KERNEL.md), with $\alpha^7=c$, $\beta^7=2c$, $\gamma=\beta^2/\alpha$, $E=\mathbb Q(\alpha)$ and $L=20$. At layers $0,\ldots,17$ take all 49 rational coordinates of all monomial coefficients. For layers $18,19,20$ do the same for Taylor coefficients at $(1,1)$ up to total orders $14,3,0$. There are

$$
49\left(\binom{20}3+120+10+1\right)=62279
$$

base rows. After extension of scalars to $E$, append the 16 Taylor coefficients of **exact** degree 15 at layer 18 in seven coordinates each over $E$, retaining all base rows. The larger matrix has 62,391 rows.

| Group | $c$ | $\eta$ in the indicated order | Base rank | Extended rank |
|---|---|---|---:|---:|
| I | $5/4,3/2,15$ | $+1,-1,+1$ | 62,279 | 62,391 |
| II | $5/3,15/2$ | $-1,+1$ | 62,279 | 62,391 |

These are finite rank assertions. A full rank of the extended matrix suffices for both ranks since the base rows form a subset. The respective nullities are 121 over $\mathbb Q$ and 9 over $E$.

To check the signs, write $\sigma,\tau$ for the signs of the first and second radicals relative to the modular representatives in [KERNEL.md, §2](KERNEL.md). The third has sign $\sigma$. Take $\eta=\sigma$. Under $y_1\mapsto\sigma y_1$ our first factor becomes $\sigma^e(M-x)$. Thus the entire row and column sign argument there applies, including the specialization of $\alpha$ in the extra rows. The two computations use $\eta=+1$ on their representatives, in characteristic 11. The specializations are 9 and 8 respectively. All clearing factors are units at 11.

## 3. Size estimates

Adopt the row clearing factors $D_n$ and $b^6D_n$ and the entry exponents $b_n$ from [KERNEL.md, §3](KERNEL.md). A difference costs at most one extra bit per entry. After expanding the polynomial in the ordinary monomial basis, its coefficient 1-norm costs at most one further bit overall. With $q_n,p_n$ the base and additional row counts the corresponding Hadamard exponents are

$$
17+\sum q_n(b_n+9)=14323746,\qquad
14323746+\sum p_n(b_n+30)=14362050 .
$$

Write $B=14370000$. Use the adjugate of a nonsingular cleared maximal minor to prescribe one coefficient equal to its determinant $M_*$ in the constant field coordinate, with the others zero. As in that note, one first multiplies the target unit vector by its own clearing factor. For the base calculation the solution is integral. For the extension it has coefficients in the ring of integers of $E$. Under every embedding $\rho$ we have

$$
|\rho(M_*)|\le2^B,\qquad \|P^\rho\|_1\le 2^B.
$$

At the chosen real embedding $|M_*|\ge1$ in the base calculation and $|M_*|\ge2^{-6B}$ in the extension by the integer norm.

## 4. Evaluation

Treat the two assertions using the following parameters, and suppose towards a contradiction that $S\le2^{-A}T^{1-\delta}$.

| Case | $h$ | $\delta$ | $A$ | Number of embeddings $e$ |
|---|---:|---:|---:|---:|
| (1) | 14 | $23/140$ | 1,040,000 | 1 |
| (2) | 15 | $23/150$ | 1,000,000 | 7 |

Then $X_i\le2T$ and for $s=(X_3/X_1)^2$, $t=(X_3/X_2)^2$ we have $\epsilon=\max(|s-1|,|t-1|)\le4\cdot2^{-A}T^{-\delta}$. Write

$$
W=\max(X_3^4\epsilon^h,X_3^2\epsilon^3,1).
$$

In the chosen embedding prescribe the coefficient corresponding to this maximum, using the pure power of a coordinate of largest deviation at layer 18 or 19, or the constant at layer 20. When $\epsilon=0$ use the constant. Then

$$
P(X_i,Y_i)=\frac{\prod_i X_i^{13}}{X_3^{40}}\,(M_* Z+R),\quad
|Z|=W,\quad |R|\le2^{B+500} W(\epsilon+T^{-2}).
$$

The last estimate is the binomial expansion and geometric tail of [KERNEL.md, §4](KERNEL.md) with orders $h,3,0$. These apply to the expanded polynomial since the additional term $x$ also belongs to the degree-13 space. At both cutoffs $2^{eB+500}(\epsilon+T^{-2})<1/2$. Consequently $P$ has nonzero value.

In case (2) the six other embeddings retain every zero from the rational base rows. In particular all degrees below 15 vanish at layer 18, since even degree 14 was prescribed zero. At layer 19 degrees below 3 vanish as well. This gives the **same upper bound** at all embeddings, regardless of the values at degree 15 in the other embeddings. Using the direct binomial bound in these layers and the same tail we have

$$
|P^\rho(X_i,Y_i)|\le 2^{B+600} T^{-1} W .
$$

Applying §1, at every embedding

$$
\frac{|P^\rho|}{G}\le2^{B+1000}\max\left(
 2^{-hA}T^{23/10-h\delta},
 2^{-3A}T^{3/10-3\delta},T^{-17/10}
\right)<1.
$$

Indeed $h\delta=23/10$, $hA>B+1000$, and the second power of $T$ has exponent at most $-4/25$. But $P/G$ at the point is a nonzero algebraic integer. Its norm cannot have absolute value below 1. This proves both estimates.

## 5. Reproduction

Use a fresh 64-bit PowerShell 7.6 process for each group. The largest allocation is roughly 4 GB for the matrix, plus working storage.

```sh
node shift.mjs
pwsh -NoProfile -File ./VerifyShift.ps1 -Group I
pwsh -NoProfile -File ./VerifyShift.ps1 -Group II
```

[VerifyShift.ps1](VerifyShift.ps1) selects the shifted basis in [DiagonalRank.cs](DiagonalRank.cs). The code first generates all 64,000 ordinary monomial rows of the transpose. For each of the 1,600 choices in the other factors it keeps the row for $x$ unchanged while subtracting it modulo 11 from the other 39. The 1,600 reference rows are then omitted. This subtraction has intermediate values at most 21. The other integer bounds of [KERNEL.md, §7](KERNEL.md) still apply. The test seeks 62,391 independent columns. Padding to 62,400 bytes does not create additional conditions.

[shift.mjs](shift.mjs) recomputes 20 sample row checksums per group using a formal inverse-square variable before reducing the powers of the radicals. The C# program compares them before elimination. Those comparisons check the setup only. The rank assertions require the full eliminations.
