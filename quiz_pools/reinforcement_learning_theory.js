window.QUIZ_EXTRA = window.QUIZ_EXTRA || [];
(function () {
var X = window.QUIZ_EXTRA;
function mc(section, d, q, o, a) { X.push({ section: section, d: d, t: 'mc', q: q, o: o, a: a }); }
function sa(section, d, q, a) { X.push({ section: section, d: d, t: 'sa', q: q, a: a }); }
/* Section 1: MDPs */
/* d1 */
mc(1, 1, 'In RL, the decision maker that selects actions is called the...', ['discount', 'environment', 'agent', 'reward'], 2);
mc(1, 1, 'The signal $R_{t+1}$ sent by the environment is the...', ['state', 'policy', 'reward', 'model'], 2);
mc(1, 1, 'A policy $\\pi(a|s)$ maps...', ['states to action probabilities', 'rewards to states', 'actions to rewards', 'returns to discounts'], 0);
mc(1, 1, 'The Markov property says the future depends on...', ['the whole history', 'only the first state', 'nothing at all', 'only the present state and action'], 3);
mc(1, 1, 'Which symbol denotes the discount factor?', ['$\\alpha$', '$\\gamma$', '$\\pi$', '$\\delta$'], 1);
mc(1, 1, 'An episodic task is one that...', ['runs forever', 'has no rewards', 'eventually terminates', 'uses no discount'], 2);
sa(1, 1, 'Rewards 2 then 3, then termination, $\\gamma=1$. What is $G_0$?', 5);
sa(1, 1, 'Name the function denoted $\\pi(a|s)$.', ['policy']);
sa(1, 1, 'A single reward of 4, then termination. What is $G_0$ (any discount)?', 4);
sa(1, 1, 'Episodic or continuing: one game of chess?', ['episodic']);
/* d2 */
mc(1, 2, '$R_1=1, R_2=1$, then termination, $\\gamma=0.5$. What is $G_0$?', ['0.5', '2', '1.5', '1.25'], 2);
mc(1, 2, 'The quantity $p(s,r|s,a)$ describes...', ['the policy', 'the value function', 'transition probabilities', 'the return'], 2);
mc(1, 2, 'Why must continuing tasks use $\\gamma<1$?', ['to keep returns finite', 'to speed up code', 'to remove noise', 'to allow termination'], 0);
mc(1, 2, 'A deterministic policy...', ['randomizes over actions', 'ignores the state', 'maximizes entropy', 'picks one fixed action per state'], 3);
mc(1, 2, 'The reward hypothesis says...', ['all goals can be framed as reward maximization', 'rewards must be positive', 'the discount is always 1', 'states are fully visible'], 0);
mc(1, 2, 'Which is a continuing task?', ['one maze episode', 'balancing a pole indefinitely', 'one chess game', 'a single bandit pull'], 1);
sa(1, 2, 'Return of rewards 1, 2 with $\\gamma=0.5$?', 2);
sa(1, 2, 'What does $S_t$ denote?', ['state']);
sa(1, 2, 'Return of rewards 0, 0, 5 with $\\gamma=0.5$?', 1.25);
sa(1, 2, 'Deterministic or stochastic: a policy that always picks up?', ['deterministic']);
/* d3 */
mc(1, 3, '$G_0$ for rewards 2, -1, 4 with $\\gamma=0.5$?', ['2.5', '5', '3.5', '1.5'], 0);
mc(1, 3, 'Which discount makes the agent most short-sighted?', ['0.99', '0.9', '0.5', '0'], 3);
mc(1, 3, 'With $\\gamma=0$ the agent maximizes...', ['the final reward', 'long-run return', 'only the immediate reward', 'average reward'], 2);
mc(1, 3, 'If $v_{\\pi1}(s) \\ge v_{\\pi2}(s)$ for every state $s$, then...', ['pi1 is at least as good as pi2 everywhere', 'pi2 dominates pi1', 'both are optimal', 'neither is a valid policy'], 0);
mc(1, 3, 'Return of 1, 1, 1 with $\\gamma=0.9$?', ['3', '2.71', '2.9', '1.9'], 1);
mc(1, 3, 'At each step the agent sends ___ and receives ___.', ['$A_t$; $S_{t+1}, R_{t+1}$', '$R_t$; $A_{t+1}$', '$S_t$; $\\pi$', '$\\gamma$; $G_t$'], 0);
sa(1, 3, 'Return of rewards 5, -2 with $\\gamma=0.1$?', 4.8);
sa(1, 3, 'Return of 2, 2, 2, 2 with $\\gamma=0.5$?', 3.75);
sa(1, 3, 'With $\\gamma=0$, what is the return of rewards 7, 8, 9?', 7);
sa(1, 3, 'Keyword for $p(s,r|s,a)$: the environment ___?', ['model', 'dynamics', 'transition']);
/* d4 */
mc(1, 4, 'The effective horizon of $\\gamma=0.9$ is about ___ steps.', ['9', '10', '100', '0.9'], 1);
mc(1, 4, 'A robot seeing only current camera pixels may violate...', ['the Markov property', 'Bellman optimality', 'policy improvement', 'the chain rule'], 0);
mc(1, 4, 'Partial observability is modeled by...', ['MDPs', 'POMDPs', 'bandits', 'dynamic programming'], 1);
mc(1, 4, 'Adding arbitrary shaping bonuses to rewards can...', ['never affect learning', 'remove the need for discounting', 'change the optimal policy', 'guarantee convergence'], 2);
mc(1, 4, 'History-dependent behavior can be made Markov by...', ['setting $\\gamma=1$', 'augmenting the state', 'removing rewards', 'adding noise'], 1);
mc(1, 4, 'The effective horizon of $\\gamma=0.99$ is about...', ['10', '100', '1000', '1'], 1);
sa(1, 4, 'Effective horizon $1/(1-\\gamma)$ for $\\gamma=0.95$?', 20);
sa(1, 4, 'Acronym for a partially observable MDP?', ['pomdp']);
sa(1, 4, 'Return of reward 1 repeating forever with $\\gamma=0.9$?', 10);
sa(1, 4, 'Return of reward 2 repeating forever with $\\gamma=0.5$?', 4);
/* d5 */
mc(1, 5, 'For continuing tasks with $\\gamma=1$, returns...', ['ignore rewards', 'stay finite', 'may diverge to infinity', 'equal zero'], 2);
mc(1, 5, 'The average-reward criterion maximizes...', ['the discounted sum', 'the first reward', 'the final state value', 'the reward rate per step'], 3);
mc(1, 5, 'A sufficient statistic of history for optimal control is...', ['the return', 'a Markov state', 'the discount', 'the episode count'], 1);
mc(1, 5, 'An optimal policy $\\pi_*$ satisfies...', ['$v_{\\pi_*} \\ge v_\\pi$ for every policy $\\pi$', '$\\gamma=1$', 'zero TD error on every step', 'deterministic transitions'], 0);
mc(1, 5, 'Which breaks the MDP assumption?', ['stochastic rewards', 'history-dependent transitions', 'large state spaces', 'sparse rewards'], 1);
mc(1, 5, 'As $\\gamma \\to 1$, the agent becomes...', ['more far-sighted', 'purely greedy', 'model-based', 'episodic'], 0);
sa(1, 5, 'Return of reward 3 repeating forever with $\\gamma=0.75$?', 12);
sa(1, 5, 'Effective horizon for $\\gamma=0.99$?', 100);
sa(1, 5, 'Return of 0.5 repeating forever with $\\gamma=0.8$?', 2.5);
sa(1, 5, 'Which criterion maximizes the long-run reward rate?', ['average reward', 'average-reward']);
/* Section 2: Bellman equations */
/* d1 */
mc(2, 1, '$v_\\pi(s)$ is the...', ['expected return from s under pi', 'immediate reward', 'transition probability', 'discount factor'], 0);
mc(2, 1, '$q_\\pi(s,a)$ is the...', ['TD error', 'state value', 'expected return of taking a then following pi', 'policy probability'], 2);
mc(2, 1, 'The Bellman expectation equation expresses value as...', ['a max over actions', 'an average over episodes', 'immediate reward plus discounted successor value', 'a policy gradient'], 2);
mc(2, 1, 'The greedy action with respect to $q$ is...', ['a random action', 'the minimum-value action', 'the first action', 'argmax_a q(s,a)'], 3);
mc(2, 1, 'The max in the Bellman optimality equation is over...', ['episodes', 'states', 'actions', 'rewards'], 2);
mc(2, 1, '$v_*$ denotes...', ['initial values', 'TD errors', 'optimal state values', 'sampled returns'], 2);
sa(2, 1, 'Give the symbol for the optimal state-value function (e.g. v*).', ['v*', 'vstar', 'optimal value']);
sa(2, 1, 'One action, reward 5, then termination, $\\gamma=0.9$. Backed-up value?', 5);
sa(2, 1, 'Name for a policy taking max_a q(s,a) everywhere.', ['greedy']);
sa(2, 1, 'Backup of reward 2 followed by value 3 with $\\gamma=1$?', 5);
/* d2 */
mc(2, 2, 'Backup: reward 8 then $v=-3$, $\\gamma=0.9$?', ['5.3', '8', '-3', '10.7'], 0);
mc(2, 2, 'Branches 0.5/0.5: (r=4,v=6) and (r=0,v=2), $\\gamma=0.9$?', ['6.4', '4', '5.6', '8'], 2);
mc(2, 2, '$q_\\pi$ differs from $v_\\pi$ by...', ['conditioning on the first action', 'using gamma equal 1', 'needing no policy', 'averaging over states'], 0);
mc(2, 2, 'Evaluating a fixed policy means computing...', ['the optimal policy', 'transition models', 'reward rates', 'v_pi for that pi'], 3);
mc(2, 2, 'The policy improvement theorem says acting greedily wrt $v_\\pi$ gives...', ['a random policy', 'a worse policy', 'a policy at least as good', 'the optimal policy at once'], 2);
mc(2, 2, 'Backup diagrams show...', ['network weights', 'episode timelines', 'gradient paths', 'value flowing from successors to states'], 3);
sa(2, 2, 'Backup: reward 1, next value 9, $\\gamma=1$?', 10);
sa(2, 2, 'Backup: reward -2, next value 4, $\\gamma=0.5$?', 0);
sa(2, 2, 'What operator replaces averaging in the optimality equations?', ['max', 'maximum', 'maximization']);
sa(2, 2, 'Backup: 0.5 weight on reward 10 and 0.5 on reward 0, $\\gamma=0$?', 5);
/* d3 */
mc(2, 3, '$v(s) = \\max_a \\sum p[r+\\gamma v(s)]$ is the...', ['TD update', 'policy gradient', 'Bellman optimality equation', 'Monte Carlo return'], 2);
mc(2, 3, 'For a deterministic policy mu, the expectation sums over...', ['actions and successors', 'only successors of mu(s)', 'all policies', 'all episodes'], 1);
mc(2, 3, 'If $q(s,a1)=3$ and $q(s,a2)=7$, greedy picks...', ['a1', 'a random action', 'a2', 'both'], 2);
mc(2, 3, 'A Bellman backup with $\\gamma=0$ returns...', ['zero', 'infinity', 'the successor value', 'the expected immediate reward'], 3);
mc(2, 3, 'Two actions with q-values 2.5 and 2.4. Greedy state value?', ['2.4', '4.9', '0.1', '2.5'], 3);
mc(2, 3, 'The self-consistency condition for $v_\\pi$ is the...', ['Bellman expectation equation', 'Markov property', 'chain rule', 'Bayes rule'], 0);
sa(2, 3, 'Branches: 0.25 weight on (r=0,v=8), 0.75 on (r=4,v=0), $\\gamma=1$?', 5);
sa(2, 3, 'Max of q-values 1.2 and 4.8?', 4.8);
sa(2, 3, 'What is the value of any terminal state?', 0);
sa(2, 3, 'Backup: r=3, next value -4, $\\gamma=0.5$?', 1);
/* d4 */
mc(2, 4, 'The Bellman optimality operator is a...', ['contraction in max norm', 'norm expansion', 'linear map', 'gradient field'], 0);
mc(2, 4, 'The contraction factor of a Bellman backup is...', ['$\\alpha$', '$\\epsilon$', '$\\gamma$', '$\\lambda$'], 2);
mc(2, 4, 'Why does $q_*$ suffice for optimal control?', ['it reveals the model', 'it removes discounting', 'it ends episodes early', 'greedy wrt q_* is optimal without a model'], 3);
mc(2, 4, 'The fixed point of the Bellman expectation operator for pi is...', ['$v_*$', '$v_\\pi$', '$q_*$', '$G_t$'], 1);
mc(2, 4, 'Repeated backups converge because of...', ['the contraction property plus the Banach fixed-point theorem', 'luck', 'large step sizes', 'gamma equal to 1'], 0);
mc(2, 4, 'Nonlinear function approximation breaks...', ['the Markov property', 'sampling', 'episodic structure', 'contraction guarantees'], 3);
sa(2, 4, 'Contraction factor when $\\gamma=0.9$?', 0.9);
sa(2, 4, 'Error shrinks by about $\\gamma^k$: value for $\\gamma=0.5$, k=3?', 0.125);
sa(2, 4, 'Whose fixed-point theorem guarantees backup convergence?', ['banach']);
sa(2, 4, 'Error factor $\\gamma^2$ for $\\gamma=0.9$?', 0.81);
/* d5 */
mc(2, 5, 'The Bellman optimality equation is...', ['linear', 'nonlinear because of the max', 'quadratic', 'convex'], 1);
mc(2, 5, 'Solving Bellman optimality exactly costs, in states...', ['exponential time', 'O(1)', 'log time', 'polynomial time via linear programming'], 3);
mc(2, 5, 'All optimal policies share...', ['the same v_* and q_*', 'the same actions', 'the same trajectories', 'the same gamma'], 0);
mc(2, 5, 'Stochastic optimal policies can be needed in...', ['finite MDPs', 'tabular DP', 'POMDPs or adversarial settings', 'deterministic mazes'], 2);
mc(2, 5, '$v_*$ is unique because...', ['the contraction fixed point is unique', 'rewards are positive', 'gamma is 0', 'actions are finite'], 0);
mc(2, 5, 'Multi-step Bellman targets with n steps interpolate between...', ['DP and policy gradients', 'SARSA and Q-learning', 'actor and critic', 'TD and Monte Carlo'], 3);
sa(2, 5, 'The LP for optimal control with 50 states has how many variables?', 50);
sa(2, 5, 'An n-step return with n=1 is just the ___ target.', ['td', 'one-step']);
sa(2, 5, '$\\gamma^k$ for $\\gamma=0.9$, k=10 (4 decimals)?', 0.3487);
sa(2, 5, 'Optimal value of a state whose every action ends with reward 6?', 6);
/* Section 3: Dynamic programming */
/* d1 */
mc(3, 1, 'Dynamic programming requires...', ['a perfect model of the environment', 'no model at all', 'complete episodes', 'a neural network'], 0);
mc(3, 1, 'Policy evaluation computes...', ['the optimal policy', 'v_pi for the current policy', 'gradients', 'features'], 1);
mc(3, 1, 'Policy improvement acts...', ['randomly', 'greedily with respect to values', 'first-visit', 'offline'], 1);
mc(3, 1, 'Value iteration applies the ___ backup.', ['expectation', 'TD', 'Monte Carlo', 'optimality (max)'], 3);
mc(3, 1, 'GPI stands for...', ['generalized policy iteration', 'greedy policy idea', 'gamma policy identity', 'gradient PI'], 0);
mc(3, 1, 'One DP sweep touches...', ['a single state', 'every state once', 'one episode', 'one action'], 1);
sa(3, 1, 'DP needs a ___ of the environment dynamics.', ['model']);
sa(3, 1, 'Policy iteration alternates evaluation and ___.', ['improvement']);
sa(3, 1, 'Value iteration backup uses max or expectation?', ['max', 'maximum']);
sa(3, 1, 'With 25 states, how many states does one sweep touch?', 25);
/* d2 */
mc(3, 2, 'Policy iteration converges in...', ['infinitely many steps', 'finitely many steps', 'a single sweep', 'no known bound'], 1);
mc(3, 2, 'Value iteration converges to...', ['$v_\\pi$', 'zero', '$G_t$', '$v_*$'], 2);
mc(3, 2, 'A common stopping rule for evaluation is...', ['max delta below theta', 'exactly one sweep', 'gamma equal 0', 'a fixed episode count'], 0);
mc(3, 2, 'In-place DP updates...', ['two arrays alternately', 'one array reusing new values immediately', 'from episodes', 'from gradients'], 1);
mc(3, 2, 'The policy improvement theorem guarantees...', ['strict improvement always', 'optimality in one step', 'faster sweeps', 'monotone non-worsening'], 3);
mc(3, 2, 'Truncated policy iteration...', ['runs k evaluation sweeps then improves', 'evaluates to convergence', 'never improves', 'uses Monte Carlo'], 0);
sa(3, 2, 'With $v_1(A)=1, v_1(B)=2$: $v_2(A) = \\max(1+2, 0+1)$?', 3);
sa(3, 2, 'In that same example, $v_2(B)$?', 2);
sa(3, 2, 'Value iteration takes the ___ over actions each sweep.', ['max', 'maximum']);
sa(3, 2, 'If max delta is 0.001 and theta is 0.01, should evaluation stop? (yes/no)', ['yes']);
/* d3 */
mc(3, 3, 'Asynchronous DP updates...', ['all states per sweep', 'states in any order', 'only terminal states', 'only the start state'], 1);
mc(3, 3, 'Prioritized sweeping updates...', ['random states', 'terminal states only', 'alphabetical order', 'largest Bellman error first'], 3);
mc(3, 3, 'Real-time DP focuses sweeps on...', ['states relevant to the start state', 'all states equally', 'terminal states', 'random subsets'], 0);
mc(3, 3, 'Cost of one DP sweep is about...', ['O(|S| |A|)', 'O(1)', 'O(log |S|)', 'O(episodes)'], 0);
mc(3, 3, 'Value iteration with $\\gamma=0$ converges in...', ['100 sweeps', 'infinitely many', 'never', '1 sweep'], 3);
mc(3, 3, 'Which evaluates its policy fully before improving?', ['value iteration', 'policy iteration', 'both do', 'neither does'], 1);
sa(3, 3, 'With |S|=100 and |A|=4, backups per sweep?', 400);
sa(3, 3, 'Sweeps for value iteration to converge with $\\gamma=0$?', 1);
sa(3, 3, 'Asynchronous DP updates states in ___ order.', ['any']);
sa(3, 3, 'RTDP focuses on states relevant to the ___ state.', ['start', 'initial']);
/* d4 */
mc(3, 4, 'Huge state spaces inflict the...', ['overfitting curse', 'bias curse', 'noise curse', 'curse of dimensionality'], 3);
mc(3, 4, 'Approximate DP uses...', ['exact tables', 'sampled or approximate values', 'no backups', 'random policies'], 1);
mc(3, 4, 'Why is exact DP seldom applied directly?', ['it is too fast', 'it is too simple', 'it needs a model plus full sweeps', 'it needs no math'], 2);
mc(3, 4, 'Gauss-Seidel DP means...', ['in-place updates', 'two arrays', 'no model', 'async random choice'], 0);
mc(3, 4, 'Value iteration converges slower when...', ['$\\alpha$ is small', '$\\epsilon$ is small', '$\\gamma$ is near 1', '$\\lambda$ is 0'], 2);
mc(3, 4, 'The policy loss from Bellman residual e scales like...', ['e', 'e squared', 'zero', 'error times gamma/(1-gamma)'], 3);
sa(3, 4, 'With |S|=10^6 and |A|=10, backups per sweep?', 10000000);
sa(3, 4, 'With $\\gamma=0.99$, roughly how many sweeps (horizon)?', 100);
sa(3, 4, 'In-place DP is also called ___-Seidel updating.', ['gauss']);
sa(3, 4, 'DP planning needs a ___ of $p(s,r|s,a)$.', ['model']);
/* d5 */
mc(3, 5, 'Linear programming solves MDPs in...', ['exponential time', 'polynomial time', 'O(1)', 'undecidable time'], 1);
mc(3, 5, 'Modified policy iteration...', ['interpolates PI and VI via k sweeps', 'is exact PI', 'is model-free', 'uses gradients'], 0);
mc(3, 5, 'DP with a learned model is...', ['model-free', 'bandits', 'supervised learning', 'model-based RL'], 3);
mc(3, 5, 'Dyna combines...', ['two critics', 'Monte Carlo plus TD', 'DP planning plus direct RL', 'actor plus actor'], 2);
mc(3, 5, 'Certainty-equivalence control...', ['plans on the estimated model as if true', 'avoids models', 'uses gamma equal 0', 'is off-policy'], 0);
mc(3, 5, 'Prioritized sweeping propagates via...', ['gradients', 'predecessor models', 'episode buffers', 'baselines'], 1);
sa(3, 5, 'LP constraints (one per state-action pair) for |S|=20, |A|=3?', 60);
sa(3, 5, 'Dyna learns its model from ___ experience.', ['real']);
sa(3, 5, 'Modified policy iteration with k=1 equals ___ iteration.', ['value']);
sa(3, 5, 'Modified policy iteration with k=infinity equals ___ iteration.', ['policy']);
/* Section 4: Monte Carlo and TD */
/* d1 */
mc(4, 1, 'Monte Carlo prediction learns from...', ['complete episodes', 'single steps', 'gradients', 'a model'], 0);
mc(4, 1, 'TD(0) updates its estimates...', ['only at episode end', 'after every step', 'never online', 'only at termination'], 1);
mc(4, 1, 'The TD error is...', ['$R+\\gamma V(S)-V(S)$ on the same state', '$G_t - V(S_t)$ with the full return', '$R_{t+1}+\\gamma V(S_{t+1})-V(S_t)$', '$\\alpha V(S_t)$'], 2);
mc(4, 1, 'Bootstrapping means...', ['waiting for termination', 'updating from other estimates', 'using a model', 'randomizing actions'], 1);
mc(4, 1, 'TD works for continuing tasks, while MC...', ['works online too', 'is faster there', 'needs no episodes', 'needs complete episodes'], 3);
mc(4, 1, 'First-visit MC averages returns after...', ['all visits', 'first visits to each state per episode', 'last visits', 'random visits'], 1);
sa(4, 1, 'TD target with R=2, next value 10, $\\gamma=0.9$?', 11);
sa(4, 1, 'TD error when the target is 11 and V=4?', 7);
sa(4, 1, 'Monte Carlo methods need complete ___.', ['episodes']);
sa(4, 1, 'Update: V=4, TD error 7, $\\alpha=0.1$. New V?', 4.7);
/* d2 */
mc(4, 2, 'V=6, next value 8, R=5, $\\gamma=0.5$, $\\alpha=0.2$. New V?', ['6.6', '5', '9', '6'], 0);
mc(4, 2, 'MC estimates are ___ while TD estimates are ___.', ['biased then unbiased', 'unbiased but high-variance; biased but lower-variance', 'both unbiased', 'both highly biased'], 1);
mc(4, 2, 'TD usually converges ___ than MC.', ['slower', 'equally fast', 'at the same rate', 'faster'], 3);
mc(4, 2, 'Every-visit MC averages returns after...', ['first visits', 'all visits to each state', 'no visits', 'the last visit only'], 1);
mc(4, 2, 'The TD target uses...', ['the full return', 'the true v_pi', 'random values', 'the current estimate of next-state value'], 3);
mc(4, 2, 'Online learning means...', ['updating during the episode', 'updating at the end', 'no updates', 'batch updates only'], 0);
sa(4, 2, 'TD target with R=0, next value 5, $\\gamma=0.8$?', 4);
sa(4, 2, 'New V when V=10, target 4, $\\alpha=0.5$?', 7);
sa(4, 2, 'Which has higher variance: MC or TD?', ['mc', 'monte carlo']);
sa(4, 2, 'TD error with R=1, V=2, next value 2, $\\gamma=1$?', 1);
/* d3 */
mc(4, 3, 'TD(lambda) with $\\lambda=0$ equals...', ['Monte Carlo', 'TD(0)', 'dynamic programming', 'REINFORCE'], 1);
mc(4, 3, 'TD(lambda) with $\\lambda=1$ equals...', ['TD(0)', 'dynamic programming', 'Q-learning', 'Monte Carlo'], 3);
mc(4, 3, 'Eligibility traces assign credit to...', ['recently visited states', 'future states', 'random states', 'terminal states only'], 0);
mc(4, 3, 'n-step returns with larger n behave more like...', ['TD(0)', 'Monte Carlo', 'dynamic programming', 'random search'], 1);
mc(4, 3, 'Accumulating traces ___ when a state is revisited.', ['reset to zero', 'freeze', 'decay to zero', 'increment'], 3);
mc(4, 3, 'The lambda parameter trades...', ['bias against variance', 'speed against memory', 'on-policy against off-policy', 'model against model-free'], 0);
sa(4, 3, '2-step target: R1=1, R2=2, value 4, $\\gamma=1$?', 7);
sa(4, 3, 'Trace decay per step with $\\lambda=0.8$, $\\gamma=1$?', 0.8);
sa(4, 3, '$\\lambda=0$ gives the ___ method.', ['td', 'td(0)']);
sa(4, 3, '$\\lambda=1$ gives the ___ method.', ['mc', 'monte carlo']);
/* d4 */
mc(4, 4, 'Why does TD often beat MC early in learning?', ['lower-variance bootstrapped targets', 'zero bias', 'it uses a model', 'bigger step sizes'], 0);
mc(4, 4, 'MC control with exploring starts...', ['needs episodic tasks with exploring starts', 'is online per step', 'needs no exploration', 'is off-policy'], 0);
mc(4, 4, 'Batch TD on repeated data converges to...', ['the MC solution', 'zero', 'random values', 'certainty-equivalence estimates'], 3);
mc(4, 4, 'Naive MC with function approximation...', ['diverges always', 'updates only at episode end, wasting data', 'is online per step', 'needs no episodes'], 1);
mc(4, 4, 'The forward view of TD(lambda)...', ['is directly implementable online', 'averages n-step returns as theory', 'needs traces', 'is the mechanism'], 1);
mc(4, 4, 'The backward view implements lambda via...', ['n-step averaging', 'full episodes', 'a model', 'eligibility traces'], 3);
sa(4, 4, 'Weight of the 3-step return in the lambda-return, $\\lambda=0.5$?', 0.125);
sa(4, 4, 'The weights of the lambda-return sum to?', 1);
sa(4, 4, 'Batch TD fixed point: ___-equivalence.', ['certainty']);
sa(4, 4, 'Trace decay per step with $\\gamma=0.9$, $\\lambda=0.5$?', 0.45);
/* d5 */
mc(4, 5, 'True-online TD(lambda) fixes...', ['trace staleness via Dutch traces', 'nothing', 'Monte Carlo', 'dynamic programming'], 0);
mc(4, 5, 'Compound returns generalize...', ['one-step targets', 'n-step mixtures', 'bandits', 'policy gradients'], 1);
mc(4, 5, 'Emphatic TD reweights updates by...', ['uniform weights', 'gamma only', 'an alpha schedule', 'the followon measure'], 3);
mc(4, 5, 'Gradient TD methods converge with...', ['tables only', 'off-policy data plus approximation', 'Monte Carlo only', 'dynamic programming'], 1);
mc(4, 5, 'The deadly triad excludes...', ['bootstrapping', 'approximation', 'off-policy data', 'on-policy sampling'], 3);
mc(4, 5, 'Least-squares TD...', ['solves the projected fixed point directly', 'follows gradients', 'solves bandits', 'solves PDEs'], 0);
sa(4, 5, 'Dutch factor $\\alpha\\gamma\\lambda$ with $\\alpha=0.1, \\gamma=0.9, \\lambda=0.8$?', 0.072);
sa(4, 5, 'LSTD solves a linear system sized by the number of ___.', ['features', 'weights', 'parameters']);
sa(4, 5, 'Divergence triad: bootstrapping, function ___, off-policy sampling.', ['approximation']);
sa(4, 5, 'GTD keeps a second weight vector for the ___ term.', ['gradient', 'correction']);
/* Section 5: Q-learning, SARSA, approximation */
/* d1 */
mc(5, 1, 'SARSA updates Q toward...', ['$R+\\gamma Q(S,A)$ of the taken next action', '$R+\\gamma \\max Q(S)$', 'the full return', 'V(S)'], 0);
mc(5, 1, 'Q-learning updates Q toward...', ['$R+\\gamma Q(S,A)$ taken', '$R+\\gamma \\max_a Q(S,a)$', 'the full return', 'V(S)'], 1);
mc(5, 1, 'SARSA is ___ and Q-learning is ___.', ['off-policy then on-policy', 'on-policy then off-policy', 'both on-policy', 'both off-policy'], 1);
mc(5, 1, 'The SARSA tuple is...', ['(S,A,R,S,A)', '(S,R,S,R,A)', '(A,R,A,R,S)', '(S,S,A,A,R)'], 0);
mc(5, 1, 'Off-policy learning needs...', ['one policy', 'behavior plus target policies', 'no policy', 'complete episodes'], 1);
mc(5, 1, 'Q-learning directly learns ___ while exploring.', ['$v_\\pi$', 'the model', 'nothing new', '$q_*$'], 3);
sa(5, 1, 'Q-learning target with R=1, max next Q 6, $\\gamma=0.9$?', 6.4);
sa(5, 1, 'New Q when Q=3, target 6.4, $\\alpha=0.5$?', 4.7);
sa(5, 1, 'SARSA is on-policy or off-policy?', ['on-policy', 'onpolicy', 'on']);
sa(5, 1, 'Q-learning is on-policy or off-policy?', ['off-policy', 'offpolicy', 'off']);
/* d2 */
mc(5, 2, 'Q=2, R=4, max next Q 0, $\\gamma=0.9$, $\\alpha=0.2$. New Q?', ['2.4', '4', '2', '6'], 0);
mc(5, 2, 'Epsilon-greedy, $\\epsilon=0.1$, 4 actions: P(greedy action)?', ['0.9', '0.925', '0.1', '0.25'], 1);
mc(5, 2, 'Near a cliff, SARSA learns the ___ path.', ['risky', 'random', 'longest', 'safe'], 3);
mc(5, 2, 'Near a cliff, Q-learning learns the ___ path.', ['safe', 'optimal but risky', 'random', 'none'], 1);
mc(5, 2, 'The behavior policy in Q-learning is typically...', ['pure greedy', 'optimal', 'always uniform', 'epsilon-greedy'], 3);
mc(5, 2, 'The target policy in Q-learning is...', ['epsilon-greedy', 'greedy', 'random', 'the behavior policy'], 1);
sa(5, 2, 'With $\\epsilon=0.2$ and 4 actions, P(one specific non-greedy action)?', 0.05);
sa(5, 2, 'SARSA target with R=0, next Q 5, $\\gamma=1$?', 5);
sa(5, 2, 'The Q-learning target takes the ___ over next actions.', ['max', 'maximum']);
sa(5, 2, 'New Q when Q=0, target 10, $\\alpha=0.1$?', 1);
/* d3 */
mc(5, 3, 'Expected SARSA averages over...', ['next states', 'next-action probabilities under pi', 'episodes', 'models'], 1);
mc(5, 3, 'Double Q-learning fixes...', ['slow learning', 'maximization bias', 'missing exploration', 'large gamma'], 1);
mc(5, 3, 'Double Q-learning uses ___ estimators.', ['one', 'zero', 'ten', 'two'], 3);
mc(5, 3, 'With function approximation the Q-learning update is...', ['an exact gradient', 'a semi-gradient', 'Monte Carlo', 'dynamic programming'], 1);
mc(5, 3, 'DQN stabilizes training with...', ['experience replay plus target networks', 'a bigger alpha', 'gamma equal 1', 'no exploration'], 0);
mc(5, 3, 'DQN target networks update...', ['fully every step', 'slowly or periodically', 'never', 'randomly'], 1);
sa(5, 3, 'Semi-gradient TD steps weights along the ___ error times the gradient.', ['td']);
sa(5, 3, 'DQN reuses past transitions via experience ___.', ['replay']);
sa(5, 3, 'Double Q-learning: net A picks the action, net ___ evaluates it.', ['b']);
sa(5, 3, 'Q=5 with target 5: what is the TD error?', 0);
/* d4 */
mc(5, 4, 'Maximization bias arises because...', ['the max of noisy estimates is optimistic', 'alpha is large', 'gamma is 1', 'replay is used'], 0);
mc(5, 4, 'Dueling DQN splits the network into...', ['actor and critic', 'value and advantage streams', 'two Q heads', 'MC and TD heads'], 1);
mc(5, 4, 'Prioritized replay samples transitions by...', ['uniform chance', 'recency', 'reward size', 'TD-error magnitude'], 3);
mc(5, 4, 'Multi-step DQN targets use...', ['one-step returns', 'n-step returns', 'Monte Carlo only', 'no target'], 1);
mc(5, 4, 'Distributional RL learns...', ['the mean only', 'the full return distribution', 'the policy', 'the model'], 1);
mc(5, 4, 'C51 represents the distribution with...', ['51 atoms', 'a single value', 'Gaussians', 'an MDP'], 0);
sa(5, 4, 'Dueling: Q = V + (A - mean A). V=3, advantages [1,-1]: Q of arm 1?', 4);
sa(5, 4, '3-step target: rewards 1,1,1 then max Q 2, $\\gamma=1$?', 5);
sa(5, 4, 'Prioritized replay corrects bias with importance-___ weights.', ['sampling']);
sa(5, 4, 'How many atoms does C51 use?', 51);
/* d5 */
mc(5, 5, 'The deadly triad may make Q-learning with approximation...', ['converge', 'diverge', 'speed up', 'need episodes'], 1);
mc(5, 5, 'Averagers such as kNN with TD are...', ['always divergent', 'only slow', 'always biased', 'stable because non-expansive'], 3);
mc(5, 5, 'Gradient TD converges under...', ['on-policy only', 'off-policy data plus linear approximation', 'tables only', 'never'], 1);
mc(5, 5, 'A Polyak target update sets w_target to...', ['w', '(1-tau) w_target + tau w', 'zero', 'a random vector'], 1);
mc(5, 5, 'Overestimation in actor-critic is addressed by...', ['TD3 twin critics', 'bigger networks', 'gamma equal 0', 'Monte Carlo'], 0);
mc(5, 5, 'A convergent off-policy linear TD method is...', ['Q-learning', 'SARSA', 'REINFORCE', 'GTD/TDC'], 3);
sa(5, 5, 'Polyak update: target 2, online 4, tau 0.5. New target?', 3);
sa(5, 5, 'Deadly triad: bootstrapping, function ___, off-policy data.', ['approximation']);
sa(5, 5, 'TD3 takes the ___ of its twin critics for the target.', ['min', 'minimum']);
sa(5, 5, 'Emphatic TD follows the ___ measure.', ['followon']);
/* Section 6: Policy gradients and actor-critic */
/* d1 */
mc(6, 1, 'Policy gradient methods optimize...', ['value tables', 'a parameterized policy directly', 'the model', 'the rewards'], 1);
mc(6, 1, 'The REINFORCE update is proportional to...', ['$G \\nabla \\log \\pi$', 'the TD error only', 'the model gradient', 'a random vector'], 0);
mc(6, 1, 'The score function is...', ['$\\nabla \\log \\pi(a|s)$', '$\\nabla V(s)$', '$\\nabla Q(s,a)$', '$\\nabla R$'], 0);
mc(6, 1, 'Subtracting a baseline is...', ['biased', 'an unbiased variance cut', 'incorrect', 'model-based'], 1);
mc(6, 1, 'In actor-critic, the actor is the...', ['value function', 'policy', 'model', 'reward'], 1);
mc(6, 1, 'In actor-critic, the critic learns...', ['the policy', 'the model', 'a zero baseline', 'state values'], 3);
sa(6, 1, 'Score term 1-pi for the taken arm with pi=0.6?', 0.4);
sa(6, 1, 'REINFORCE change with pi=0.6, G=10, alpha=0.01?', 0.04);
sa(6, 1, 'Policy gradients ascend the expected-___ gradient.', ['return']);
sa(6, 1, 'The actor updates the ___.', ['policy']);
/* d2 */
mc(6, 2, 'With pi=0.7, G=5, alpha=0.02, the REINFORCE change is...', ['0.03', '0.3', '0.007', '3'], 0);
mc(6, 2, 'Softmax pi(a1) with preferences [1, 0]?', ['0.5', '0.7311', '0.2689', '1'], 1);
mc(6, 2, 'The advantage function is...', ['Q + V', 'V - Q', 'V times Q', 'Q - V'], 3);
mc(6, 2, 'Compatible function approximation matches...', ['the score features', 'any network', 'tables', 'random features'], 0);
mc(6, 2, 'REINFORCE needs...', ['single steps', 'full episodes', 'a model', 'dynamic programming'], 1);
mc(6, 2, 'A common baseline b(s) is...', ['V(s)', 'Q(s,a)', 'R', 'gamma'], 0);
sa(6, 2, 'Softmax pi(a1) with preferences [0, 0]?', 0.5);
sa(6, 2, 'Advantage with Q=7 and V=5?', 2);
sa(6, 2, 'The REINFORCE change for the untaken arm is ___ (sign)?', ['negative']);
sa(6, 2, 'Change with G=4, (1-pi)=0.25, alpha=0.1?', 0.1);
/* d3 */
mc(6, 3, 'The policy gradient theorem needs no...', ['values', 'derivatives of the environment', 'returns', 'log probabilities'], 1);
mc(6, 3, 'A2C differs from A3C by being...', ['asynchronous', 'synchronous', 'model-based', 'off-policy'], 1);
mc(6, 3, 'TRPO constrains each update...', ['to a trust region of nearby policies', 'to gamma', 'to alpha', 'to one episode'], 0);
mc(6, 3, 'PPO clips the...', ['values', 'probability ratio', 'rewards', 'gradients hard'], 1);
mc(6, 3, 'Continuous actions are handled via...', ['argmax', 'tables', 'dynamic programming', 'Gaussian policies'], 3);
mc(6, 3, 'An entropy bonus encourages...', ['greed', 'exploration', 'speed', 'depth'], 1);
sa(6, 3, 'Ratio 1.3 clipped to [0.8, 1.2]?', 1.2);
sa(6, 3, 'KL divergence between identical policies?', 0);
sa(6, 3, 'PPO clips the probability ___.', ['ratio']);
sa(6, 3, 'A Gaussian policy outputs a mean and a ___.', ['variance', 'std', 'standard deviation']);
/* d4 */
mc(6, 4, 'Natural policy gradients use the ___ metric.', ['Euclidean', 'Fisher', 'total variation', 'Hamming'], 1);
mc(6, 4, 'The natural gradient direction is...', ['$F^{-1} g$', '$F g$', 'g', '-g'], 0);
mc(6, 4, 'TRPO guarantees...', ['instant optimality', 'speed', 'off-policy use', 'monotone improvement'], 3);
mc(6, 4, 'GAE mixes...', ['Monte Carlo and TD', 'TD errors across horizons', 'policy gradients and DP', 'two actors'], 1);
mc(6, 4, 'GAE with lambda=0 gives...', ['Monte Carlo', 'one-step TD errors', 'REINFORCE', 'zero'], 1);
mc(6, 4, 'GAE with lambda=1 gives...', ['TD(0)', 'zero', 'dynamic programming', 'a Monte-Carlo-like error sum'], 3);
sa(6, 4, 'GAE with all delta=1, gamma=1, lambda=0.5 over 2 steps: d0 + 0.5 d1?', 1.5);
sa(6, 4, 'Natural gradients invert the ___ matrix.', ['fisher']);
sa(6, 4, 'TRPO bounds the ___ divergence per step.', ['kl']);
sa(6, 4, 'GAE sum with lambda=0 and d0=2?', 2);
/* d5 */
mc(6, 5, 'Deterministic policy gradients learn...', ['a stochastic pi', 'a deterministic mu plus a Q gradient', 'tables', 'models'], 1);
mc(6, 5, 'DDPG is DPG plus...', ['DQN-style tricks', 'Monte Carlo', 'dynamic programming', 'bandits'], 0);
mc(6, 5, 'SAC maximizes reward plus...', ['a KL term', 'an error term', 'speed', 'entropy'], 3);
mc(6, 5, 'MAML for RL learns...', ['one fixed policy', 'a fast-adapting initialization', 'a model', 'values only'], 1);
mc(6, 5, 'Off-policy policy gradients need ___ correction.', ['no', 'importance-sampling', 'a bigger alpha', 'gamma equal 1'], 1);
mc(6, 5, 'The importance weight rho equals...', ['pi/mu', 'mu/pi', '1', 'gamma'], 0);
sa(6, 5, 'Importance weight pi/mu with pi=0.6, mu=0.3?', 2);
sa(6, 5, 'The SAC temperature weights the ___ bonus.', ['entropy']);
sa(6, 5, 'The DPG action gradient chains through ___.', ['q', 'critic', 'q-function']);
sa(6, 5, 'min(1.5, 1.2) in a clipped ratio?', 1.2);
})();
window.OPEN_POOL = window.OPEN_POOL || [];
window.OPEN_POOL.push(
{
section: 1,
q: 'An episode yields rewards 4, -2, 6, 0 and terminates. Compute $G_0$ for $\\gamma=0.5$ and $\\gamma=1$, and explain in one sentence how the discount changes the weight of late rewards.',
maxScore: 10,
steps: ['Write the return as a weighted sum of the four rewards.', 'Evaluate it for gamma = 0.5.', 'Evaluate it for gamma = 1.', 'State how discounting weights late rewards.'],
components: ['Correct discounted sum setup', 'Correct gamma=0.5 value', 'Correct gamma=1 value', 'Correct interpretation sentence'],
criteria: ['Correct setup of the weighted sum (2 pts)', 'Correct gamma=0.5 computation (3 pts)', 'Correct gamma=1 computation (2 pts)', 'Valid interpretation of discounting (3 pts)'],
solution: 'G0 = 4 + g(-2) + g^2(6) + g^3(0). For g=0.5: 4 - 1 + 1.5 + 0 = 4.5. For g=1: 4 - 2 + 6 + 0 = 8. A smaller discount shrinks the contribution of late rewards, making the agent short-sighted.'
},
{
section: 1,
q: 'Formulate a 3x3 grid treasure hunt (start corner, treasure corner, one trap cell, step cost -1) as an MDP: name states, actions, transition style, rewards, and whether it is episodic or continuing.',
maxScore: 10,
steps: ['Define the state set.', 'Define the action set.', 'Describe transitions and rewards.', 'Classify episodic vs continuing with a reason.'],
components: ['State and action sets', 'Transition description', 'Reward function', 'Episodic classification'],
criteria: ['States and actions correct (3 pts)', 'Transitions sensible (2 pts)', 'Rewards match costs/goal/trap (3 pts)', 'Correct episodic verdict with reason (2 pts)'],
solution: 'States: 9 cells (plus optional terminal). Actions: up/down/left/right. Transitions: deterministic moves (or slippery variants); treasure and trap end the episode. Rewards: -1 per step, +10 treasure, -10 trap. Episodic because every run terminates at treasure, trap, or a step cap.'
},
{
section: 1,
q: 'Derive the effective horizon $1/(1-\\gamma)$: for $\\gamma=0.9$, after how many steps does a reward weight drop below 0.35? Show the calculation.',
maxScore: 10,
steps: ['State the weight of a reward k steps ahead.', 'Set up the inequality gamma^k < 0.35.', 'Solve with logs for gamma = 0.9.', 'Connect to the 1/(1-gamma) rule of thumb.'],
components: ['Weight formula', 'Inequality setup', 'Log solution', 'Horizon interpretation'],
criteria: ['Correct weight formula (2 pts)', 'Correct inequality (2 pts)', 'Correct step count (4 pts)', 'Valid horizon link (2 pts)'],
solution: 'Weight is 0.9^k. Solve 0.9^k < 0.35: k > ln(0.35)/ln(0.9) = (-1.0498)/(-0.1054) = 9.96, so k = 10 steps. This matches the 1/(1-0.9) = 10 horizon rule: weights decay to ~1/e near the horizon.'
},
{
section: 1,
q: 'Explain why continuing tasks need $\\gamma<1$ while episodic tasks may use $\\gamma=1$. Give one example of each and compute one infinite-horizon return.',
maxScore: 10,
steps: ['State the divergence problem for continuing tasks.', 'Give one episodic and one continuing example.', 'Compute reward 2 forever with gamma = 0.5.', 'Summarize the rule.'],
components: ['Divergence argument', 'Two valid examples', 'Correct infinite sum', 'Clear rule statement'],
criteria: ['Valid divergence explanation (3 pts)', 'Correct examples (2 pts)', 'Correct sum = 4 (3 pts)', 'Clear rule (2 pts)'],
solution: 'With gamma = 1 an infinite stream of positive rewards sums to infinity, so values are undefined. Episodic: chess. Continuing: pole balancing. Reward 2 forever at gamma 0.5: 2/(1-0.5) = 4. Rule: episodic tasks may use gamma = 1; continuing tasks need gamma < 1.'
},
{
section: 2,
q: 'State $s$ has two actions. Action $x$: reward 2, then $s_1$ with $v=5$. Action $y$: reward 8, then $s_2$ with $v=-2$. With $\\gamma=0.9$, compute $q(s,x)$, $q(s,y)$, and the greedy action.',
maxScore: 10,
steps: ['Compute q(s,x) = 2 + 0.9*5.', 'Compute q(s,y) = 8 + 0.9*(-2).', 'Compare the two values.', 'Name the greedy action.'],
components: ['Correct q(s,x)', 'Correct q(s,y)', 'Valid comparison', 'Correct greedy action'],
criteria: ['q(s,x) = 6.5 (3 pts)', 'q(s,y) = 6.2 (3 pts)', 'Correct comparison (2 pts)', 'Greedy action x (2 pts)'],
solution: 'q(s,x) = 2 + 4.5 = 6.5. q(s,y) = 8 - 1.8 = 6.2. Since 6.5 > 6.2, the greedy action is x, and v(s) = 6.5 under the greedy policy.'
},
{
section: 2,
q: 'Write the Bellman expectation equation for $v_\\pi$ and label each symbol. Then explain in two sentences what fixed point its repeated application finds.',
maxScore: 10,
steps: ['Write the full equation.', 'Label v_pi, pi, p, r, gamma.', 'State the fixed point.', 'Explain why iteration converges there.'],
components: ['Correct equation', 'Complete symbol labels', 'Fixed-point identification', 'Convergence reason'],
criteria: ['Correct equation (3 pts)', 'All symbols labeled (3 pts)', 'Fixed point v_pi (2 pts)', 'Contraction argument (2 pts)'],
solution: 'v_pi(s) = sum_a pi(a|s) sum_{s,r} p(s,r|s,a)[r + g v_pi(s)]. v_pi: state value; pi: policy; p: dynamics; r: reward; g: discount. Repeated backups converge to v_pi, the true values of pi, because the operator is a gamma-contraction with a unique fixed point.'
},
{
section: 2,
q: 'A two-state MDP: A -> B always (reward 1), B terminates (reward 3). With $\\gamma=1$, solve for $v(A)$ and $v(B)$ exactly using the Bellman equations, showing each substitution.',
maxScore: 10,
steps: ['Write the equation for v(B).', 'Write the equation for v(A).', 'Substitute v(B) into v(A).', 'Report both values.'],
components: ['v(B) equation', 'v(A) equation', 'Substitution step', 'Final values'],
criteria: ['v(B) = 3 (3 pts)', 'v(A) equation correct (3 pts)', 'Substitution shown (2 pts)', 'v(A) = 4 (2 pts)'],
solution: 'v(B) = 3 + v(terminal) = 3. v(A) = 1 + v(B). Substituting: v(A) = 1 + 3 = 4. Final: v(A) = 4, v(B) = 3.'
},
{
section: 2,
q: 'Contrast the Bellman expectation and optimality equations: where does each get its action weighting, and which one directly yields an optimal policy? Justify with the greedy argument.',
maxScore: 10,
steps: ['State the action weighting in the expectation equation.', 'State the weighting (max) in the optimality equation.', 'Say which yields an optimal policy.', 'Give the greedy justification.'],
components: ['Expectation weighting', 'Optimality weighting', 'Correct choice', 'Greedy argument'],
criteria: ['pi-weighting stated (2 pts)', 'max stated (2 pts)', 'Optimality equation chosen (3 pts)', 'Valid greedy justification (3 pts)'],
solution: 'Expectation weights actions by pi(a|s); optimality takes max_a. The optimality equation directly yields an optimal policy because acting greedily wrt q_* attains the max at every state, and the improvement theorem then certifies optimality.'
},
{
section: 3,
q: 'Run two value-iteration sweeps on: states A, B ($v_0=0$, $\\gamma=1$). From A: x gives 1 then B, y gives 0 then A. From B: reward 2 then terminal. Report $v_1$ and $v_2$ for both states.',
maxScore: 10,
steps: ['Compute v_1(B).', 'Compute v_1(A) via the max.', 'Compute v_2(B).', 'Compute v_2(A) via the max.'],
components: ['v_1 values', 'v_2(B)', 'v_2(A)', 'Max reasoning shown'],
criteria: ['v_1(A)=1, v_1(B)=2 (3 pts)', 'v_2(B)=2 (2 pts)', 'v_2(A)=3 with max shown (3 pts)', 'All steps shown (2 pts)'],
solution: 'Sweep 1: v_1(B) = 2; v_1(A) = max(1+0, 0+0) = 1. Sweep 2: v_2(B) = 2; v_2(A) = max(1+2, 0+1) = 3. So v_1 = (1,2), v_2 = (3,2).'
},
{
section: 3,
q: 'Trace one policy-iteration round on a 2-state MDP: start with a uniform random policy, evaluate it in one line per state, then state the greedy improved policy. Use any consistent numbers and show they are consistent.',
maxScore: 10,
steps: ['Define a tiny 2-state MDP with rewards.', 'Evaluate the uniform policy.', 'List q-values for improvement.', 'State the improved policy.'],
components: ['Valid MDP definition', 'Correct evaluation', 'Correct q-values', 'Greedy policy'],
criteria: ['MDP well-defined (2 pts)', 'Evaluation consistent (3 pts)', 'q-values correct (3 pts)', 'Improved policy correct (2 pts)'],
solution: 'Example: A: left ends +1, right goes to B +0; B: either ends +2; gamma = 1. Uniform random: v(B) = 2, v(A) = 0.5*1 + 0.5*(0+2) = 1.5. q(A,left) = 1, q(A,right) = 2, so the improved policy picks right at A (B arbitrary). Values and argmax are consistent.'
},
{
section: 3,
q: 'A gridworld has |S|=400 states and |A|=4 actions. How many backups does one value-iteration sweep perform? If each backup costs 2 microseconds and 200 sweeps are needed, what is the total planning time? Comment on scaling.',
maxScore: 10,
steps: ['Compute backups per sweep.', 'Compute total backups.', 'Convert to time.', 'Comment on scaling with |S|.'],
components: ['Per-sweep count', 'Total backups', 'Time conversion', 'Scaling comment'],
criteria: ['1600 per sweep (2 pts)', '320000 total (3 pts)', '0.64 s (3 pts)', 'Linear-in-|S| comment (2 pts)'],
solution: 'Per sweep: 400*4 = 1600 backups. Total: 1600*200 = 320000 backups. Time: 320000 * 2e-6 s = 0.64 s. Cost scales linearly in |S| per sweep, which is why huge state spaces need approximation or sampling.'
},
{
section: 4,
q: 'Starting from V(S)=4, V(next)=10, apply one TD(0) update with R=2, $\\gamma=0.9$, $\\alpha=0.1$. Show the target, the error, and the new value, and say what changes if $\\alpha$ doubles.',
maxScore: 10,
steps: ['Compute the TD target.', 'Compute the TD error.', 'Apply the update.', 'Describe the effect of doubling alpha.'],
components: ['Correct target', 'Correct error', 'Correct new value', 'Alpha analysis'],
criteria: ['Target 11 (3 pts)', 'Error 7 (2 pts)', 'New value 4.7 (3 pts)', 'Doubled step explanation (2 pts)'],
solution: 'Target = 2 + 0.9*10 = 11. Error = 11 - 4 = 7. New V = 4 + 0.1*7 = 4.7. Doubling alpha to 0.2 doubles the step: V = 4 + 1.4 = 5.4, moving twice as far toward the target.'
},
{
section: 4,
q: 'Compare Monte Carlo and TD(0) on bias, variance, online updates, and continuing tasks. Recommend one for a robot learning to walk while operating, with a reason.',
maxScore: 10,
steps: ['Compare bias.', 'Compare variance.', 'Compare online/continuing behavior.', 'Make and justify a recommendation.'],
components: ['Bias comparison', 'Variance comparison', 'Online/continuing comparison', 'Recommendation'],
criteria: ['Bias correct (2 pts)', 'Variance correct (3 pts)', 'Online/continuing correct (3 pts)', 'TD recommendation justified (2 pts)'],
solution: 'MC is unbiased but high-variance, offline, episodic-only. TD is biased (bootstrapping) with lower variance, online, and works for continuing tasks. For a walking robot that must learn while operating, TD is the choice: it updates every step without waiting for falls to end.'
},
{
section: 4,
q: 'Explain eligibility traces in TD(lambda): what the trace stores, how it decays with $\\gamma\\lambda$, and what $\\lambda=0$ and $\\lambda=1$ recover. Give the decay factor for $\\gamma=0.9$, $\\lambda=0.5$.',
maxScore: 10,
steps: ['State what the trace stores.', 'Give the decay rule.', 'Identify the lambda extremes.', 'Compute 0.9*0.5.'],
components: ['Trace meaning', 'Decay rule', 'Extreme cases', 'Numeric decay'],
criteria: ['Trace meaning (3 pts)', 'Decay rule (2 pts)', 'Both extremes (3 pts)', 'Decay 0.45 (2 pts)'],
solution: 'The trace records recently visited states (credit). Each step it decays by gamma*lambda (0.9*0.5 = 0.45) and increments for the current state. Lambda = 0 recovers TD(0); lambda = 1 recovers Monte Carlo.'
},
{
section: 5,
q: 'From Q(S,A)=3 with R=1, next values (taken action 4, max 6), $\\gamma=0.9$, $\\alpha=0.5$: apply the SARSA update and the Q-learning update, and explain why they differ.',
maxScore: 10,
steps: ['Compute the SARSA target with the taken action.', 'Compute the Q-learning target with the max.', 'Apply both updates.', 'Explain the on/off-policy difference.'],
components: ['SARSA target', 'Q-learning target', 'Both new values', 'Explanation'],
criteria: ['SARSA target 4.6 (2 pts)', 'Q target 6.4 (2 pts)', 'New values 3.8 and 4.7 (4 pts)', 'Valid on/off-policy reason (2 pts)'],
solution: 'SARSA target = 1 + 0.9*4 = 4.6, new Q = 3 + 0.5*1.6 = 3.8. Q-learning target = 1 + 0.9*6 = 6.4, new Q = 3 + 0.5*3.4 = 4.7. They differ because SARSA follows the taken (exploratory) action while Q-learning targets the greedy max.'
},
{
section: 5,
q: 'With $\\epsilon=0.2$ and 5 actions, compute the epsilon-greedy probability of the greedy action and of each other action. Explain why nonzero probabilities matter for SARSA.',
maxScore: 10,
steps: ['Compute P(greedy) = 1-eps+eps/5.', 'Compute P(each other) = eps/5.', 'State the GLIE/continuing-exploration reason.', 'Link to SARSA convergence.'],
components: ['P(greedy)', 'P(other)', 'Exploration reason', 'SARSA link'],
criteria: ['P(greedy) = 0.84 (3 pts)', 'P(other) = 0.04 (3 pts)', 'Exploration reason (2 pts)', 'SARSA convergence link (2 pts)'],
solution: 'P(greedy) = 0.8 + 0.04 = 0.84; each other action 0.04. Nonzero probabilities keep exploring every action, which SARSA needs (with decaying epsilon) to keep improving toward the optimal policy.'
},
{
section: 5,
q: 'Name the two stabilizing tricks of DQN and explain what failure mode each one fixes. Then state the deadly triad.',
maxScore: 10,
steps: ['Name trick 1 and its failure mode.', 'Name trick 2 and its failure mode.', 'State the triad.', 'Explain why the triad can diverge.'],
components: ['Replay + correlation fix', 'Target net + moving-target fix', 'Triad statement', 'Divergence reason'],
criteria: ['Replay correct (3 pts)', 'Target network correct (3 pts)', 'Triad correct (2 pts)', 'Divergence reason (2 pts)'],
solution: 'Experience replay breaks correlated sequential updates by sampling random minibatches. Target networks freeze the bootstrap target so updates stop chasing a moving target. Deadly triad: bootstrapping + function approximation + off-policy data, which can diverge because updates are no longer contractions.'
},
{
section: 6,
q: 'Derive the REINFORCE update for a 2-armed bandit: with pi(a)=0.6, G=10, alpha=0.01, compute the score term and the preference change, and explain why the untaken arm moves oppositely.',
maxScore: 10,
steps: ['Write the score term for the taken arm.', 'Compute its value.', 'Compute the preference change.', 'Explain the opposite move.'],
components: ['Score formula', 'Score value', 'Change value', 'Opposite-move reason'],
criteria: ['Score formula (2 pts)', 'Score 0.4 (3 pts)', 'Change 0.04 (3 pts)', 'Sum-to-zero reasoning (2 pts)'],
solution: 'Score = 1 - pi(a) = 0.4. Change = 0.01*10*0.4 = 0.04 upward. The untaken arm moves down because softmax gradients sum to zero (its score term is -pi = -0.6 scaled the same way).'
},
{
section: 6,
q: 'Prove in three lines that subtracting a state-dependent baseline b(s) from REINFORCE keeps the gradient unbiased, then explain why it reduces variance.',
maxScore: 10,
steps: ['Write the baseline term expectation.', 'Show E[grad log pi] = 0.', 'Conclude unbiasedness and explain variance cut.'],
components: ['Baseline term', 'Zero-expectation score', 'Unbiased conclusion', 'Variance explanation'],
criteria: ['Term written (2 pts)', 'Score expectation zero shown (4 pts)', 'Unbiased conclusion (2 pts)', 'Variance reasoning (2 pts)'],
solution: 'Extra term: E[b(s) grad log pi(a|s)]. Since sum_a pi(a|s) grad log pi = grad sum_a pi = grad 1 = 0, the term vanishes: unbiased. It cuts variance because returns centered near b(s) (e.g. V(s)) fluctuate less than raw returns.'
},
{
section: 6,
q: 'Sketch an actor-critic for cart-pole: what the actor outputs, what the critic outputs, what signal trains each, and why this beats raw REINFORCE there.',
maxScore: 10,
steps: ['Specify the actor I/O.', 'Specify the critic I/O.', 'Name both training signals.', 'Argue the advantage over REINFORCE.'],
components: ['Actor spec', 'Critic spec', 'Training signals', 'Comparison argument'],
criteria: ['Actor correct (2 pts)', 'Critic correct (2 pts)', 'TD error signals (3 pts)', 'Variance/online argument (3 pts)'],
solution: 'Actor: state -> push-left/right probabilities. Critic: state -> V(s). The TD error trains the critic (regression) and scales the actor gradient (advantage). It beats REINFORCE via lower-variance bootstrapped updates every step instead of noisy whole-episode returns.'
}
);
