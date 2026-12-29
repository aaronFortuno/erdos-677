# Shared primes of two disjoint intervals and Erdős problem 677

**Research note for review · 29 December 2026 · Partial result**

Let $I_x=(x,x+k]$ and $M(x,k)=\operatorname{lcm}\{x+1,\ldots,x+k\}$.
Erdős [1] asks if $M(n,k)\ne M(m,k)$ whenever $0\le n$, $k\ge1$ and $n+k\le m$, with integral parameters. We prove an exclusion up to a specified height and a formula for the common prime divisors there. The question at unrestricted height remains open.

All logarithms are natural. Write

$$
L=\log k,\qquad
Z(k)=\exp\left(\frac{L^{3/2}}{1000\sqrt{\log L}}\right),\qquad
\mathcal P=\{p\text{ prime}: kL<p\le kL^8\}.
$$

For a set of primes its weight is the sum of their logarithms. Write $W_m$ for the weight in $\mathcal P$ dividing $M(m,k)$ and $W_{m,n}$ for the weight dividing both LCMs. For coprime integers $1\le r<s$ define

$$
J_{r,s}=\left(\frac m s,\frac{m+k}s\right]\cap
        \left(\frac n r,\frac{n+k}r\right],\qquad
\lambda=\max_{1\le r<s,\ (r,s)=1}|J_{r,s}|.
$$

Lengths are real lengths. Empty intersections have length zero. The maximum exists since each length is at most $k/s$.

**Theorem.** Uniformly for $0\le n\le m-k$ and $kL^{10}\le m\le L^5 Z(k)$, as $k\to\infty$,

$$
W_m=7k\log L+O(k/L),\qquad
W_{m,n}=7\lambda\log L+O(k/L). \tag{1}
$$

In particular $\lambda\le k/2$. This coefficient is sharp. If $0\le m-2n\le k$, then $J_{1,2}$ has length $k/2$. If the shared fraction $W_{m,n}/W_m$ exceeds $1/3+\epsilon$ for fixed $\epsilon>0$ and sufficiently large $k$, the maximizer has to be $(1,2)$, since $s\ge3$ gives at most $k/3$. For example, when $m=2n+2k$ and $m$ is in the stated range, we even have $W_{m,n}=0$ for $L>3$. Indeed a common prime divides $m+j-2(n+i)=2k+j-2i\in[1,3k-2]$. Thus the position of the intervals matters even at the same limiting ratio.

**Corollary.** For all sufficiently large $k$, every $n+k\le m\le L^5 Z(k)$ and every integer $\ell\ge k$, there is a prime dividing $M(m,\ell)$ which does not divide $M(n,k)$. In the range of (1) the logarithm of the product of such primes is at least $(7/2)k\log L-O(k/L)$.

Indeed, subtract (1) and use inclusion of the later intervals. For $k\le m<kL^{10}$ the prime number theorem with classical error term gives $\vartheta(m+k)-\vartheta(m)=k+o(k)$ uniformly, for instance by using error $O(x/\log^{12} x)$. Every prime counted here exceeds $n+k$.

**Corollary with no upper bound on the later start.** For all sufficiently large $k$, $0\le n\le Z(k)$, $m\ge n+k$ and $\ell\ge k$, set

$$
B=\frac{M(m,\ell)}{\gcd(M(n,k),M(m,\ell))}.
$$

Then $\log B\ge (1-o(1))k$. If also $n\ge k L^{10}$, then $\log B\ge (7/2)k\log L-O(k/L)$. In particular the later LCM cannot divide the earlier one. This statement concerns the quotient, which may contain additional powers of primes already present.

For $m\le L^5 Z(k)$ use the preceding prime estimates. Otherwise put $A(x)=\prod_{i=1}^k(x+i)/M(x,k)$. At a power $q=p^a$ the contribution to $v_p(A(x))$ is the number of multiples of $q$ in $I_x$ minus one, truncated below at zero. It vanishes for $q\ge k$, and for each $q<k$ varies by at most one as $x$ varies. Consequently $A(m)/A(n)\le\operatorname{lcm}(1,\ldots,k-1)=\exp((1+o(1))k)$ by the prime number theorem. This standard product comparison gives

$$
\log B\ge \log\frac{M(m,k)}{M(n,k)}
\ge k\log\frac{m}{n+k}-(1+o(1))k
\ge k(5\log L-\log 2-1-o(1)),
$$

using $k\le Z(k)$ eventually. This suffices for both bounds.

### Scope and prior work

Cheung [2,3] already uses tests for common prime divisors, rational resonances, and reciprocal exponential sums for this problem. In particular [3, Theorem B] gives an explicit exclusion if $m\le k^B$, $B\ge8$, $L\ge 10^9 B^2\log(2B)$. On the scale $\log m=cL^{3/2}/\sqrt{\log L}$ this condition allows fixed $c<\sqrt{2/10^9}$ asymptotically. Our $c=1/1000$ is larger, with no numerical starting threshold for $k$. We make no priority claim relative to other work. Kapre [4] uses exact rational alignments to constrain possible equalities. Here the largest **real overlap** determines the joint weight up to an additive error. We first prove the geometric assertion and a transfer principle. Section 3 supplies the analytic estimate for the stated height. The smaller range $m\le\exp(L^{3/2-\epsilon})$, for fixed $0<\epsilon<1/2$, follows directly from [5, Proposition 1.12(i)] in place of Section 3, using $\epsilon/2$ in that proposition to absorb the logarithmic frequency factor.

## 1. A continuous calculation

Put $U=kL$, $V=kL^8$, $D=m/k\ge L^{10}$ and, for $t\in(U,V]$, let

$$
F_x(t)=\lfloor(x+k)/t\rfloor-\lfloor x/t\rfloor .
$$

This is zero or one. At a prime it is exactly the divisibility indicator. For any interval $J=(a,b]\subset(m/s,(m+k)/s]$ of length $w$, set

$$
Q(J)=\sum_{h\ge1}|(J/h)\cap(U,V]|
     =\int_J \sum_{u/V\le h<u/U,\ h\ge1}\frac1h\,du .
$$

Here $h$ is integral. In particular, if $s\le D/L^8$ then $u\ge V$ and comparison with an integral gives

$$
Q(J)=7w\log L+O(wVs/m). \tag{2}
$$

Taking $s=1$, $J=I_m$, gives $\int_U^V F_m(t)\,dt=7k\log L+O(k/L^2)$, because the later multiple is unique. For a common hit the earlier and later multiples of $t$ have multipliers $rh$ and $sh$, with $r<s$ by disjointness. Reducing the fraction gives the exact identity

$$
\int_U^V F_m(t)F_n(t)\,dt=\sum_{r,s} Q(J_{r,s}), \tag{3}
$$

with the same coprimality and order conditions as above.

For positive length, $r/s$ lies between $n/(m+k)$ and $(n+k)/m$, a window of width at most $2/D$. Distinct reduced fractions are at distance at least $1/(ss')$. Thus there is at most one with $s<\sqrt{D/2}$. All others together contribute $O(k/L)$ to (3). To see this, take dyadic groups $S\le s<2S$ starting at $S=\sqrt{D/2}$. There are at most $1+8S^2/D\ll S^2/D$ fractions per group. Only $s\le T=(D+1)/L$ can contribute, and $h\le T/s$. Therefore a group with $S\le T$ contributes at most

$$
\ll \frac{kS}{D}(1+\log(T/S)).
$$

Summing the geometric series with its linear weight gives $O(kT/D)=O(k/L)$.

Every fraction with $s>D/L^8$ has length at most $k/L^2$. If the exceptional fraction has such a denominator, its contribution is $O(k\log L/L^2)$, since $h\le T/s\le 2L^7$. For an exceptional fraction with smaller denominator apply (2). All nonexceptional lengths are $O(k/\sqrt D)$, so replacing the retained length (zero if none) by $\lambda$ costs $O(k\log L/L^2)$ at most. This proves the continuous counterpart of (1).

## 2. Transfer to primes

Let $e(z)=\exp(2\pi i z)$. We use the following estimate, proved below. For $U\le P\le V$, any interval $I\subset[P,2P]$ and real $|X|\le 10 L^{40} Z(k)$,

$$
\sum_{p\in I}(\log p)e(X/p)
=\int_I e(X/t)\,dt+O(P L^{-18}). \tag{4}
$$

Endpoints may be included or excluded. Partial summation permits a factor $(k/t)^b$ for $b=0,1,2$ since it is bounded with bounded variation.

We give details to ensure uniformity even at very small $n$ and near rational relations. Each $F_x$ can be written $\lfloor b/t\rfloor-\lfloor a/t\rfloor$ with $k\le a\le b\le m+k$ and $b-a\le k$. Indeed when $x<k$ replace $a=x$ by $k$, since both lower floors vanish. Thus

$$
F_x(t)=(b-a)/t+\{a/t\}-\{b/t\}.
$$

Take $\delta=L^{-10}$ and $N=\lfloor L^{24}\rfloor$. Smooth the periodic fractional part by convolution on the circle with the probability tent supported on $[-\delta,\delta]$ (the convolution of two normalized boxes of width $\delta$). It is unchanged outside distance $\delta$ of an integer, by symmetry. Its Fourier coefficients at $j\ne0$ are $O(|j|^{-1}\min(1,(\delta j)^{-2}))$ by the box integral. Truncation at $N$ costs $O((N\delta)^{-2})$ uniformly and gives coefficient sum in absolute value $O(\log L)$.

For any endpoint $z\ge k$ used above, the set $\|z/t\|_{\mathbb R/\mathbb Z}\le 2\delta$ in a dyadic piece $[P,2P]\cap(U,V]$ has length $O(\delta P)$. The nearest integer cannot be zero since $z/t\ge L^{-8}$. If nonempty, $z/P\gg1$ and there are $O(z/P)$ positive integers, each costing $O(\delta P^2/z)$ by differentiation. To majorize the set of distance at most $\delta$ use the indicator of distance at most $3\delta/2$ convolved with the probability tent of radius $\delta/2$. It equals one on the desired set and vanishes beyond $2\delta$. Its truncated series has the same bounds as above. Applying (4) to this majorant, with the uniform tail added back, gives prime weight $O(\delta P+P L^{-18}\log L+P(N\delta)^{-2})$ there. Total prime weight on a dyadic piece is $O(P)$ by (4) at zero.

Replace the fractional parts by their truncated series in $F_m$ and $F_m F_n$. The replacements stay bounded. The preceding estimates control both integrated and prime-weighted errors. In the product the coefficient cost is $O((\log L)^2)$ and frequencies have size at most $2N(m+k)\le 10 L^{40}Z(k)$. Thus (4) transfers both expressions with error $O(P L^{-10})$ on the piece. Dyadic summation costs $O(VL^{-10})=O(k/L^2)$. Section 1 now gives (1).

## 3. Analytic details for (4)

For $|X|\le\exp(L^{5/4})$, use Matomäki, Radziwiłł, Shao, Tao and Teräväinen [5, Prop. 1.12(i)] with the higher reciprocal term zero, e.g. $\epsilon=1/5$ and $A=22$. Multiplying by $\log p$ by partial summation gives (4). This is the only external exponential-sum estimate needed.

For larger $|X|$ we detail a version of the classical Vinogradov–Korobov argument. The moment recursion (5) and the matrix estimate (7) with its row-sum bound are adaptations of [3, §3, (30), (32)–(33)]. We give the arguments so the dependence on the degree can be checked. For the larger height constant we take $u=3h$ in (5), sum the full triangular saving over Taylor degrees in place of the subinterval used in [3], and track the losses in passing to primes. All limiting bounds in this section are uniform in the indicated parameter ranges.

### 3.1. A moment bound with variable degree

For integers $h\ge2$ and $Q\ge1$ let $J_w(Q)$ count pairs of $w$-tuples in $[1,Q]$ having identical power sums in degrees $1,\ldots,h$. Put $D_h=h(h+1)/2$. For $w=uh$, $1\le u\le3h$, we have

$$
J_w(Q)\le \exp(O(h^3\log(2h))) Q^{2w-E_u},\qquad
E_u=D_h-(D_h-h)(1-1/h)^{u-1}. \tag{5}
$$

Here is a proof to handle the growing $h$. At $u=1$ the first $h$ sums determine the multiset by Newton's identities, costing at most $h!$. For $Q\le h^{100h}$ the trivial estimate suffices with a single initial factor $\exp(O(h^3\log(2h)))$. For larger $Q$ and $w=v+h$ the recurrence is

$$
J_w(Q)\le 4h^{2w}Q^{2h-2}+
2w^{2h}(h^3+1)h!\,Q^h\max_{Y<p\le2Y}
p^{2v+D_h-h}J_v(\lceil Q/p\rceil),\qquad Y=Q^{1/h}.
$$

Indeed, tuples with fewer than $h$ distinct entries on one side contribute together at most $2h^w Q^{h-1}\sqrt{J_w(Q)}$ by Cauchy–Schwarz on the moment fibers. Absorb half the count. Otherwise select $h$ distinct entries on each side. Among $h^3+1$ fixed primes in $(Y,2Y]$ (available for large $h$ by the prime number theorem), one preserves both distinctness conditions, since the nonzero product of pair differences within the two selections has absolute value at most $Q^{h(h-1)}$. Only large $h$ is needed here. For bounded $h$ one may raise the initial cutoff on $Q$.

For a fixed choice and prime let $f$ be the sum of $e(\sum_{j=1}^h \alpha_j x^j)$ over $1\le x\le Q$, $f_\xi$ its restriction to $x\equiv\xi\bmod p$, and $G$ the analogous sum over ordered $h$-tuples distinct modulo $p$ with phases added. Orthogonality gives the count as $\int |G|^2|f|^{2v}$ over the unit $h$-cube. Bound $|f|^{2v}$ by $p^{2v-1}\sum_\xi |f_\xi|^{2v}$. After translating by $-\xi$, the two selected tuples must have their $j$th moments congruent modulo $p^j$. Given the first selected tuple, these moments lift in at most $p^{D_h-h}$ ways to residues modulo $p^h$. For each lift there are at most $h!$ orderings modulo $p$ by Newton's identities, and each lifts uniquely if at all, since the Jacobian determinant is $h!$ times a nonzero Vandermonde modulo $p$. As $p^h>Q$ this bounds the second selected tuple. The remaining count for each pair is at most $\int |f_\xi|^{2v}\le J_v(\lceil Q/p\rceil)$ by taking absolute values after fixing the selected terms and rescaling the progression. This proves the recurrence.

Now use $p\le 2Q^{1/h}$ and $\lceil Q/p\rceil\le2Q^{1-1/h}$. The exponent in the second term becomes $2w-E_{u}$ by $E_u=(1-1/h)E_{u-1}+(h+1)/2$. The first term has smaller exponent since $E_u\le uh$. Each step costs at most $\exp(O(h^2\log(2h)))$ beyond the previous constant. There are fewer than $3h$ steps, proving (5).

### 3.2. A reciprocal sum over integers

Let $M$ tend to infinity, $a=\log(|Y|/M)/\log M\to\infty$ with $a\le\sqrt{\log M}$. For any interval $I'\subset[M,2M]$ we prove

$$
\left|\sum_{x\in I'\cap\mathbb Z} e(Y/x)\right|
\ll M^{1-1/(2600a^2)}. \tag{6}
$$

Take $Q=\lfloor M^{1/4}\rfloor$, $h=\lceil 2a+2\rceil$ and $s=3h^2$. Average the shifts $x\mapsto x+uv$, $1\le u,v\le Q$. Endpoint errors cost $O(Q^2)$. At fixed $x$, expand $Y/(x+uv)$ through degree $h$ in $uv$. The remainder is at most $M^{a-(h+1)/2}\le M^{-3/2}$. Discard the constant phase and write

$$
S=\sum_{1\le u,v\le Q} e\left(\sum_{j=1}^h \xi_j u^j v^j\right),\qquad
\xi_j=(-1)^jY/x^{j+1}.
$$

Set $R_j=s Q^j$ and let $V_j=(e(\xi_j b c))_{1\le b,c\le R_j}$. For Euclidean operator norms,

$$
|S|^{s^2}\le Q^{2s(s-1)} J_s(Q)\prod_{j=1}^h\|V_j\|. \tag{7}
$$

In fact Hölder gives $|S|^s\le Q^{s-1}\sum_u|\sum_v e(\cdots)|^s$. Choose unit phases depending on $u$ to write the absolute powers as phased ordinary powers. Expand and group the $v$-tuples by moment vector $z$ with multiplicities $\nu(z)$. The resulting bound is $Q^{s-1}\sum_z\nu(z)|f_z|$, where $f_z$ is the phased sum over $u$ against $z$. Raise to $s$ and use Hölder with mass $\sum_z\nu(z)=Q^s$. After a second choice of phases and expansion in $u$, the matrix is $\bigotimes_j V_j$ and both coefficient vectors are bounded coordinatewise by $\nu$. Their squared norms are at most $J_s(Q)$. This gives (7).

Trivially $\|V_j\|\le R_j$. With $R=R_j$ and $0<\alpha=|\xi_j|\le1$, the maximal absolute row sum of $V_j^*V_j$ yields

$$
\frac{\|V_j\|^2}{R^2}\ll
(1+\log(2R))\left(\alpha+\frac1R+\frac1{R^2\alpha}\right).
$$

Indeed the geometric sums are bounded by $\min(R,1/(2\|b\alpha\|_{\mathbb R/\mathbb Z}))$ for $|b|<R$, with value $R$ at zero distance. Grouping by nearest integer gives $O(1+R\alpha)$ groups, each costing $O(R+\alpha^{-1}\log(2R))$ by spacing on each side.

For $a\le j\le 2a$ we have $\alpha\le1$,
$\log_M\alpha=a-j+o(a)$ and $\log_M R_j=j/4+o(a)$ uniformly. The smaller of $j-a$ and $a-j/2$ never exceeds $j/4$. Thus

$$
\sum_{j=1}^h\log_M(\|V_j\|/R_j)
\le -\frac12\sum_{a\le j\le2a}\min(j-a,a-j/2)+o(a^2)
=-(1/12+o(1))a^2 .
$$

The triangle has base $a$, height $a/3$. In (7) divide through by $Q^{2s^2}$ and use $\prod R_j=s^h Q^{D_h}$. By (5) with $u=3h$, the remaining moment loss in base $M$ is at most

$$
(D_h-E_{3h})\log_M Q+O(h^3\log(2h)/\log M)
=(e^{-3}/2+o(1))a^2,
$$

where $e^{-3}$ denotes $\exp(-3)$. Indeed $h\log(2h)=o(\log M)$ and $h\log_M s=o(a^2)$. As $s^2=(144+o(1))a^4$ and $(1/12-\exp(-3)/2)/144>1/2600$, we obtain $|S|/Q^2\le M^{-1/(2600a^2)}$ for sufficiently large parameters. This proves (6) after averaging.

### 3.3. Passage to primes

Suppose $\exp(L^{5/4})<|X|\le10L^{40}Z(k)$ and $I\subset[P,2P]$ as in (4). For every inner sum to which we apply (6),

$$
P^{1/2}/2\le M\le 2P,\qquad
|X|/(10P^2)\le |Y|\le |X|.
$$

Consequently $a\gg L^{1/4}$, $a\le (2/1000+o(1))\sqrt{L/\log L}$. The factor multiplying $M$ in (6) is at most $L^{-47}$, since

$$
\frac{\log M}{2600a^2}\ge
\left(\frac{10^6}{8\cdot2600}+o(1)\right)\log L>47\log L .
$$

Use Dirichlet convolution, the Möbius function $\mu$, von Mangoldt function $\Lambda$, and cutoff $R=P^{1/4}$. The identity

$$
\Lambda=\mu_{\le R}*\log-\mu_{\le R}*\Lambda_{\le R}*1+
\Lambda_{\le R}+\mu_{>R}*(\Lambda_{>R}*1)
$$

follows from $\log=1*\Lambda$ and $\mu*1$ being the convolution unit. The third term vanishes here. For each of the first two, the outer variable $d\le P^{1/2}$ has coefficient bounded by $1$ or $\sum_{b\mid d}\Lambda(b)=\log d$, respectively. Apply (6) on $I/d$ with $M=P/d$, $Y=X/d$, using partial summation for the first term's log. Summing $1/d$ costs $O(L)$. These terms contribute $O(P L^{-45})$.

In the last term split both variables dyadically, naming the longer scale $M$ and the other $D'$, so $P/4\le MD'\le2P$, $D'\gg P^{1/4}$ and $M\ge P^{1/2}/2$. On each rectangle the two coefficients have product of sup norms $O(L)$ since $\sum_{b\mid d}\Lambda(b)=\log d$. Cauchy–Schwarz over the longer variable, followed by expansion in the shorter, bounds the squared absolute sum by

$$
\ll L^2 M\left(D'M+(D')^2 M L^{-47}\right).
$$

The diagonal is trivial. For distinct shorter variables $d_1,d_2$ use (6) on the intersection of the long interval with $I/d_1$ and $I/d_2$, with $Y=X(1/d_1-1/d_2)$. This satisfies the stated size bounds, even for consecutive $d_i$. There are $O(L)$ nonempty scale pairs. We get $O(P L^2((D'_{\min})^{-1/2}+L^{-47/2}))=O(P L^{-20})$, with $D'_{\min}\gg P^{1/4}$.

Proper prime powers cost $O(\sqrt P L^2)$ and the integral in (4) is $O(P^2/|X|)$ by integration by parts. This completes (4) and the proof.

## References

1. P. Erdős, [Some unconventional problems in number theory](https://www.renyi.hu/~p_erdos/1979-22.pdf), *Mathematics Magazine* 52 (1979), 67–70, item 2. See also [the paper of the same title](https://www.renyi.hu/~p_erdos/1979-23.pdf#page=8), *Acta Math. Acad. Sci. Hungar.* 33 (1979), 71–80, p. 78, and [T. F. Bloom's catalogue entry](https://www.erdosproblems.com/677). See also the [transcribed question](https://erdosproblemaday.com/problem/677) and the [formal statement](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/677.lean).
2. E. Cheung, [Lower-regime research notes, Release 4](https://github.com/Ethan-prog-netizen/erdos-677-release4-lower-regime), 2026.
3. E. Cheung Wang, [Equal LCMs of disjoint blocks. Explicit exclusions for Erdős problem 677](https://github.com/Ethan-prog-netizen/erdos-677-partial-results-2026-12/blob/main/ep677/Erdos_677_Partial_Results.tex), December 2026, especially §3. Unrefereed source for the method. The estimates needed here are proved above.
4. S. Kapre, [Separation and prime powers in disjoint blocks with equal least common multiples](https://hexagonmath.org/pdf/2612.05245v1), December 2026, preprint.
5. K. Matomäki, M. Radziwiłł, X. Shao, T. Tao and J. Teräväinen, [Singmaster's conjecture in the interior of Pascal's triangle](https://arxiv.org/abs/2106.03335), Proposition 1.12(i).

This is an AI-assisted research draft. See README.md for the division of work and review status.
