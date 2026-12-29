# Almost every starting point works for every length in Erdős problem 677

**Second research note · 29 December 2026 · Partial result for review**

For integers $n\ge0$ and $k\ge1$ put $M(n,k)=\operatorname{lcm}(n+1,\ldots,n+k)$. Call $n$ exceptional if there exist integers $k\ge1$, $\ell\ge k$ and $m\ge n+k$ with

$$
M(n,k)=M(m,\ell). \tag{1}
$$

**Theorem.** As $X\to\infty$ the number of exceptional $n\le X$ is

$$
O\left(\frac{X}{\log X\,\log\log X}\right).
$$

In particular there is a single set of starting points of natural density one on which **all** lengths in the question of Erdős work simultaneously. There is no bound on the second start. The result allows a longer second block as well. A set of density zero could still contain counterexamples. We do not obtain a useful numerical percentage at any specified height.

The proof is independent of the exponential-sum estimates in [the first note](PROOF.md). We count short-length exceptions on strictly concave curves. For other lengths, rational spacing forces a hypothetical collision to have very few entries divisible by large prime powers. An elementary second moment and a disjoint interval selection control all intermediate lengths at once. All logarithms are natural.

## 1. Product and LCM

Write $P_d(x)=\prod_{i=1}^d(x+i)$, $D_d(x)=P_d(x)/M(x,d)$ for integral $x\ge0$, and $U_d=\operatorname{lcm}(1,\ldots,d)$. We use the standard bounds

$$
d!/U_d\mid D_d(x)\mid(d-1)!,\qquad U_d\le4^d. \tag{2}
$$

For the divisibilities, a prime power $p^a$ contributes $\max(0,N-1)$ to the valuation at $p$ of the defect, where $N$ counts its multiples in the interval. This lies between $\max(0,\lfloor d/p^a\rfloor-1)$ and $\lfloor(d-1)/p^a\rfloor$. Sum over $a\ge1$. For related defect calculations see [1, §1].

For the last bound, $U_{2r}\mid U_r\binom{2r}r$ and $U_{2r+1}\mid U_{r+1}\binom{2r+1}r$. Indeed, each prime power above the smaller LCM's cutoff and up to the larger cutoff contributes a carry in the factorial valuation of the binomial coefficient. Induct from $U_1=1$, using $\binom{2r}r\le4^r$ and $\binom{2r+1}r\le4^r$ (two equal central coefficients).

Under (1),

$$
\frac{m^k}{(k-1)!}\le M(m,k)\le M(n,k)
\le \frac{(n+k)^k U_k}{k!},\qquad m\le4(n+k). \tag{3}
$$

Moreover, if $n>16k$ then $\ell<2k$. Otherwise, comparing $M(m,2k)\ge n^{2k}/(2k-1)!$ with the upper bound in (3) gives $n^{2k}\le(8k(n+k))^k$ by $(2k-1)!/k!\le(2k)^{k-1}$, impossible since $8k(n+k)<n^2$. The case $k=1$ is impossible since $m+1>n+1$.

Work on $X/2<n\le X$ for large $X$, and put

$$
t=\log X,\quad H=\lfloor t\log t/100\rfloor.
$$

We may restrict to $k<X/t$. Indeed for $k\ge X/t$, (3) gives $k\le m\le4(t+1)k$. The prime number theorem with classical error $O(z/\log^3 z)$ for $\vartheta(z)=\sum_{p\le z}\log p$ gives $\vartheta(m+k)-\vartheta(m)=k+O(k/t^2)$ uniformly, since $\log k\ge t-\log t$. A prime in the later block exceeds every earlier entry. In the remaining range $n>16k$, $m\le8X$, and $m+\ell\le10X$.

## 2. Counting entries divisible by large prime powers

Suppose (1) holds and $H\le k<X/t$. Put

$$
Y=1000\max(\sqrt X,k).
$$

For each earlier entry $x$ divisible by a prime power $Q>Y$, choose one such power and a later entry $y$ divisible by it. This is possible by equality of the LCMs. Write $y/x=a/b$ in lowest terms. Then $a>b\ge1$ and

$$
b\le B=2X/Y,\qquad
\frac m{n+k}\le\frac ab\le\frac{m+\ell}n\le10.
$$

The bound on $b$ follows from $b\le x/Q$, and the last bound from (3), $\ell<2k$ and $n>16k$. The interval for the ratios has width

$$
w=\frac{\ell}n+\frac{mk}{n(n+k)}\le12k/X.
$$

**Small denominators.** Every such ratio has $b>64$ for sufficiently large $X$. To see this suppose $b\le64$, so $2\le a\le640$. Take the $d$ integers $z\equiv1\bmod a$ among $m+1,\ldots,m+k$. For every prime power $q\mid z$ there is an earlier $x'$ divisible by $q$. Since $by=ax$,

$$
0<|bz-ax'|\le b|z-y|+a|x-x'|\le768k.
$$

Nonvanishing follows from $\gcd(a,b)=1$ and $z\equiv1\bmod a$. Thus these $d$ integers have LCM at most $U_{768k}$. Their product divided by their LCM divides $(d-1)!$. Indeed prime powers not coprime to $a$ are absent, and for each prime power coprime to $a$ the progression has at most $\lceil d/q\rceil$ multiples, as in (2). Therefore

$$
4^{768k}\ge \frac{n^d}{(d-1)!}\ge(n/k)^d,\qquad
d\ge\lfloor k/a\rfloor\ge k/1280.
$$

This contradicts $n/k>t/2\to\infty$ uniformly. This uses the unaligned-entry argument of [2, §2, Lemma 3]. See also [1, §4, equation (40) and the integral-slope argument].

**All the other ratios.** Order the distinct ratios increasingly as $a_i/b_i$, $1\le i\le J$. Consecutive gaps are at least $1/(b_i b_{i+1})$, hence at least $1/B^2$ and at least $1/(B b_i)$. Therefore

$$
J\le1+B^2 w\le1+48kX/Y^2,\qquad
\sum_{i=1}^J\frac1{b_i}\le\frac1{64}+B w\le\frac1{64}+\frac{24k}{Y}. \tag{4}
$$

The last denominator is accounted for separately. The bounds also hold for $J=0$. In particular $J\le 1+0.000048k$ and $\sum_i 1/b_i\le0.039625$. Each entry assigned to direction $i$ is a multiple of $b_i$. Thus the number of earlier entries divisible by **any** prime power exceeding $Y$ is at most

$$
J+k\sum_i1/b_i< k/10 \tag{5}
$$

for large $X$, uniformly since $k\ge H\to\infty$. The separation estimate for the sum of reciprocals accounts for repeated ratios.

## 3. Long lengths

For $\sqrt X\le k<X/t$, we have $Y=1000k$ and $b_i\le B\le k/500$. For each direction use **all** $d_i$ multiples of $b_i$ in the first block. We have $k/(2b_i)\le d_i\le k/b_i+1$. On dividing by $b_i$ these form a consecutive block ending at most at $2X/b_i$. Its LCM, rescaled by $b_i$, is at most

$$
b_i\frac{4^{d_i}(2X/b_i)^{d_i}}{d_i!}
\le b_i(16eX/k)^{d_i}
\le (16eX/k)^{d_i+1},
$$

by (2), $d_i!\ge(d_i/e)^{d_i}$ and $b_i\le2X/Y$. Every prime power in $M(n,k)$ either divides $U_{\lfloor Y\rfloor}$ or occurs in one of these sets of multiples (the entry containing it was assigned a direction). Their LCMs times $U_{\lfloor Y\rfloor}$ therefore give an upper bound. By (4), $\sum_i(d_i+1)\le k\sum_i1/b_i+2J<k/10$ for large $X$. This gives

$$
(X/(2k))^k\le M(n,k)\le 4^{1000k}(16eX/k)^{k/10}.
$$

The lower bound follows from (2). This is impossible as $X/k>t\to\infty$.

## 4. A single variance estimate for all intermediate lengths

Now $H\le k<\sqrt X$, so $Y=1000\sqrt X$ is independent of $k$. Define

$$
g(x)=\sum_{\substack{p^a\mid x\\p^a\le Y,\ a\ge1}}\log p,
\qquad \mu=\sum_{p^a\le Y,\ a\ge1}\frac{\log p}{p^a},
\qquad W_r(j)=\sum_{i=1}^r g(j+i).
$$

Here and below $p$ denotes a prime. We have $0\le g(x)\le\log x$ with equality on the right when all prime powers dividing $x$ are at most $Y$. Also $\mu=\log Y+O(1)=t/2+O(1)$, by expanding $\log(\lfloor Y\rfloor!)$ into prime powers and using $\psi(Y)=\sum_{p^a\le Y}\log p=O(Y)$ from (2).

Fix $r=\lfloor H/20\rfloor$. For a uniformly random integer $j$ in $(X/2,2X]$ we claim

$$
\mathbb E[(W_r(j)-r\mu)^2]\ll rt^2+r^2. \tag{6}
$$

For $q=p^a\le Y$, let $N_q$ count multiples in $(j,j+r]$. For any two prime powers $q,q'$ the mean of $(N_q-r/q)(N_{q'}-r/q')$ differs from its mean over a complete period $\operatorname{lcm}(q,q')$ by $O(r^2/X)$. Indeed expand into pairs of offsets. Each simultaneous congruence is inconsistent or specifies one residue class modulo the period, whose frequency differs from its periodic mean by $O(1/X)$. The individual congruences have the same error bound. After weighting, the total error is $O(r^2\psi(Y)^2/X)=O(r^2)$.

Over a full period distinct primes give zero covariance by the Chinese remainder theorem. The variance for $q$ is at most $r/q$ because $N_q$ takes the two adjacent rounded values of $r/q$ with that mean. By Cauchy–Schwarz the total contribution for equal underlying primes is at most

$$
r\sum_{p\le Y}(\log p)^2\left(\sum_{a\ge1}p^{-a/2}\right)^2
\ll r\sum_{p\le Y}\frac{(\log p)^2}p\ll rt^2,
$$

using the estimate for $\mu$. This proves (6).

Call $j$ bad if $W_r(j)\ge0.65rt$. Since $0.65rt-r\mu\ge0.1rt$ eventually, (6) and Markov's inequality show that the number of bad starts in $(X/2,2X]$ is $O(X/r+X/t^2)=O(X/H)$. Every collision in this length range forces $W_k(n)\ge0.9k\log(X/2)$ by (5). By nonnegativity,

$$
\sum_{j=n}^{n+k-1}W_r(j)\ge r W_k(n)-r^2\log(3X)\ge0.8rkt
$$

for sufficiently large $X$. Indeed, except for the first $r-1$ entries, each entry of the first block is counted $r$ times. Since $W_r(j)\le r\log(3X)$ here, at least $k/5$ starts in $[n,n+k)$ are bad.

Choose the least remaining exceptional start in this range, take one witnessing length $H\le k<\sqrt X$, and remove all starts in $[n,n+k)$. Repeat until none remain. The chosen intervals are disjoint, each removes at most $k$ exceptional starts and contains at least $k/5$ bad starts in $(X/2,2X]$. Hence there are $O(X/H)$ exceptional starts in this whole range of lengths.

## 5. Short lengths

For $2\le k\le H$ a collision has $k\le\ell<2k$ and $m\le8X$ by §1. For fixed $k,\ell$ the ratio

$$
R=P_\ell(m)/P_k(n)=D_\ell(m)/D_k(n)
$$

has at most $\tau(U_{2H})^2$ possible values, where $\tau$ counts divisors. Indeed by (2) each $D_d$ is $d!/U_d$ times a divisor of $U_d/d$. For $v\to\infty$,

$$
\log\tau(U_v)=(\log 2+o(1))v/\log v.
$$

This follows from the prime number theorem for $\sqrt v<p\le v$, with the other primes contributing at most $\sqrt v\log(1+\log v/\log 2)$. Counting the length pairs too gives at most $O(H^2)\tau(U_{2H})^2=X^{4(\log 2)/100+o(1)}$ choices of $(k,\ell,R)$.

For each choice the lattice points $(n,m)$ arising from collisions lie on a strictly concave increasing graph between their extreme first coordinates. Here are details, including the unequal lengths. Write $F_d(z)=\log P_d(z)$ for real $z\ge0$ and set $f(z)$ by

$$
F_\ell(f(z))=\log R+F_k(z).
$$

Between any two solutions we have $f(z)>z$ since $R>P_\ell(z)/P_k(z)$ at the right endpoint and the right-hand ratio is nondecreasing. This also guarantees existence throughout by strict increase and unboundedness of $F_\ell$. Put $S_j=\sum_{i=1}^d(z+i)^{-j}$ and $B_d(z)=-F_d''(z)/F_d'(z)^2=S_2/S_1^2$. Then

$$
B'_d(z)=-2(S_3 S_1-S_2^2)/S_1^3<0\quad(d\ge2)
$$

by strict Cauchy–Schwarz. Also $B_{d+1}(z)<B_d(z)$ since the new term $w=1/(z+d+1)$ satisfies $w S_1\le S_2$, hence $(S_2+w^2)S_1^2<S_2(S_1+w)^2$. Differentiation gives

$$
\frac{f''(z)}{f'(z)}=F_k'(z)\big(B_\ell(f(z))-B_k(z)\big)<0.
$$

Order the lattice points by their first coordinate. Consecutive difference vectors are distinct positive integer vectors by strict concavity and have total sum of coordinates at most $9X$. There are $O(X^{2/3})$ possible vectors of coordinate sum at most $X^{1/3}$, and at most $9X^{2/3}$ longer steps. Thus each graph has $O(X^{2/3})$ such points, uniformly. Overall, at most $O(X^{3/4})$ starts can be exceptional through these lengths, since $2/3+4(\log 2)/100<3/4$.

## 6. Conclusion

Combining §§1–5 gives $O(X/(\log X\,\log\log X))$ exceptional starts in $(X/2,X]$. Sum on successive dyadic intervals down to $\sqrt X$, where both logarithmic factors are comparable to those at $X$, and count the remaining $O(\sqrt X)$ integers trivially. This proves the theorem.

The outstanding obstruction is the possibility of a single atypical interval. A small second moment controls the number of such intervals but cannot rule out every one of them.

## Sources and scope

1. E. Cheung Wang, [Equal LCMs of disjoint blocks](https://github.com/Ethan-prog-netizen/erdos-677-partial-results-2026-12/blob/main/ep677/Erdos_677_Partial_Results.tex), §§1, 4 and 8. Theorem H gives a count for fixed equal lengths. Here the exceptional set is taken over all lengths at once.
2. S. Kapre, [Separation and prime powers in disjoint blocks with equal least common multiples](https://hexagonmath.org/pdf/2612.05245v1), §2. For a different count via multipliers see also [E. Rimes](https://github.com/ethanrimes/frontier-math-lean/tree/main/problems/erdos-677).
3. P. Erdős, [original question, item 2](https://www.renyi.hu/~p_erdos/1979-22.pdf), 1979. See [problem 677](https://erdosproblemaday.com/problem/677).
4. The lattice-point argument in §5 is the classical convex-curve argument of Jarník. The only prime number theorem input needed here is the classical estimate in §1 (also sufficient for the divisor count in §5).

This AI-assisted draft makes no priority claim. See [the project overview](README.md) for attribution and review status.
