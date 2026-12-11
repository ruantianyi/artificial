window.QUIZ_EXTRA = window.QUIZ_EXTRA || [];
window.QUIZ_EXTRA.push(
  { section: 1, d: 1, t: 'mc', q: 'A plane cuts one nappe of a double cone perpendicular to its axis. What curve results?', o: ['Parabola', 'Circle', 'Hyperbola', 'Line'], a: 1 },
  { section: 1, d: 1, t: 'mc', q: 'A plane cuts both nappes of a double cone. What curve results?', o: ['Hyperbola', 'Parabola', 'Point', 'Ellipse'], a: 0 },
  { section: 1, d: 1, t: 'mc', q: 'A plane cuts one nappe at a shallow tilt (not parallel to any generator). What curve results?', o: ['Parabola', 'Line', 'Hyperbola', 'Ellipse'], a: 3 },
  { section: 1, d: 1, t: 'mc', q: 'A plane passes exactly through the apex of a double cone. What kind of conic results?', o: ['A circle', 'A full ellipse', 'A degenerate conic', 'A parabola'], a: 2 },
  { section: 1, d: 1, t: 'sa', q: 'How many nappes of a double cone must a plane cut to produce a hyperbola?', a: 2 },
  { section: 1, d: 1, t: 'sa', q: 'What is one half of a double cone called? Answer with one word.', a: ['nappe'] },
  { section: 1, d: 1, t: 'sa', q: 'A plane through the apex lying along a generator produces what degenerate curve? Answer with one word.', a: ['line'] },
  { section: 1, d: 2, t: 'mc', q: 'A circle can be viewed as a special ellipse with eccentricity:', o: ['Infinite', '$1$', '$0$', '$2$'], a: 2 },
  { section: 1, d: 2, t: 'mc', q: 'Which comparison determines the type of a plane-cone cut?', o: ['Plane size versus cone size', 'Cutting angle versus generator angle', 'Cone color versus plane color', 'Cutting speed'], a: 1 },
  { section: 1, d: 2, t: 'mc', q: 'Dandelin spheres inscribed in the cone touch the cutting plane at the conic:', o: ['Foci', 'Center', 'Asymptotes', 'Vertices'], a: 0 },
  { section: 1, d: 2, t: 'mc', q: 'A parabola arises when the cutting angle relative to the axis equals:', o: ['Ninety degrees', 'Twice the generator angle', 'Zero', 'The generator angle'], a: 3 },
  { section: 1, d: 2, t: 'sa', q: 'A cone has half-angle $30^{\\circ}$ and the cutting plane sits at $40^{\\circ}$ to the axis. Which conic results? Answer with one word.', a: ['ellipse'] },
  { section: 1, d: 2, t: 'sa', q: 'A cone has half-angle $30^{\\circ}$ and the cutting plane sits at $30^{\\circ}$ to the axis. Which conic results? Answer with one word.', a: ['parabola'] },
  { section: 1, d: 2, t: 'sa', q: 'A cone has half-angle $30^{\\circ}$ and the cutting plane sits at $20^{\\circ}$ to the axis. Which conic results? Answer with one word.', a: ['hyperbola'] },
  { section: 1, d: 3, t: 'mc', q: 'A plane through the apex steeper than the generators leaves which degenerate curve?', o: ['A full hyperbola', 'A circle', 'Two lines', 'A single point'], a: 3 },
  { section: 1, d: 3, t: 'mc', q: 'A plane through the apex shallower than the generators leaves which degenerate curve?', o: ['An ellipse', 'A single point', 'Two intersecting lines', 'A parabola'], a: 2 },
  { section: 1, d: 3, t: 'mc', q: 'The real graph of $x^2 + y^2 = 0$ consists of:', o: ['Two lines', 'A single point', 'A unit circle', 'Nothing at all'], a: 1 },
  { section: 1, d: 3, t: 'mc', q: 'A plane tangent to the cone along one generator cuts which degenerate curve?', o: ['A single line', 'Two parallel lines', 'A parabola', 'A point'], a: 0 },
  { section: 1, d: 3, t: 'sa', q: 'The equation $y^2 = 0$ represents how many (real) lines?', a: 1 },
  { section: 1, d: 3, t: 'sa', q: 'A plane through the apex perpendicular to the cone axis leaves what? Answer with one word.', a: ['point'] },
  { section: 1, d: 3, t: 'sa', q: 'A steep plane through the apex (steeper than the generators) leaves what? Answer with one word.', a: ['point'] },
  { section: 1, d: 4, t: 'mc', q: 'Dandelin spheres prove the ellipse constant-sum rule using which fact?', o: ['Tangent segments from one point are equal', 'Angles in a circle are equal', 'The cone is hollow', 'Parallel lines never meet'], a: 0 },
  { section: 1, d: 4, t: 'mc', q: 'The eccentricity of a cone cut equals the ratio of which two cosines?', o: ['Apex to plane', 'Radius to slant height', 'Cone height to base', 'Cutting angle to generator angle (from axis)'], a: 3 },
  { section: 1, d: 4, t: 'mc', q: 'Stretching a circle differently in $x$ and $y$ (an affine map) produces:', o: ['A line', 'A hyperbola', 'An ellipse', 'A parabola'], a: 2 },
  { section: 1, d: 4, t: 'mc', q: 'In projective geometry, all non-degenerate conics are equivalent because:', o: ['They look alike', 'A projective map sends any one to any other', 'They share one focus', 'They have equal area'], a: 1 },
  { section: 1, d: 4, t: 'sa', q: 'How many Dandelin spheres fit between the cone and the plane for an ellipse?', a: 2 },
  { section: 1, d: 4, t: 'sa', q: 'How many Dandelin spheres fit between the cone and the plane for a parabola?', a: 1 },
  { section: 1, d: 5, t: 'mc', q: 'The cutting plane sits at $45^{\\circ}$ to the axis and the generators at $30^{\\circ}$. With $e = \\cos\\beta/\\cos\\alpha$, the cut is:', o: ['A circle', 'A hyperbola', 'An ellipse with $e = 0.82$', 'A parabola'], a: 2 },
  { section: 1, d: 5, t: 'mc', q: 'A parabola has eccentricity exactly $1$ because its two defining angles are:', o: ['Supplementary', 'Equal', 'Complementary', 'Zero'], a: 1 },
  { section: 1, d: 5, t: 'mc', q: 'Degenerate conics (points, lines) have eccentricity that is:', o: ['Not well-defined as a single number', 'Always $2$', 'Always $1$', 'Always $0.5$'], a: 0 },
  { section: 1, d: 5, t: 'mc', q: 'A right cone (half-angle $45^{\\circ}$) cut by a plane at $45^{\\circ}$ to the axis gives:', o: ['A hyperbola', 'A point', 'An ellipse', 'A parabola'], a: 3 },
  { section: 1, d: 5, t: 'sa', q: 'The cutting plane sits at $60^{\\circ}$ and the generators at $30^{\\circ}$ to the axis. Using $e = \\cos\\beta/\\cos\\alpha$, what is $e$?', a: 0.577 },
  { section: 1, d: 5, t: 'sa', q: 'The cutting plane sits at $20^{\\circ}$ and the generators at $40^{\\circ}$ to the axis. Using $e = \\cos\\beta/\\cos\\alpha$, what is $e$?', a: 1.23 },
  { section: 2, d: 1, t: 'mc', q: 'A parabola is the set of points equidistant from:', o: ['A focus and a directrix', 'Two directrices', 'The origin and the axis', 'Two foci'], a: 0 },
  { section: 2, d: 1, t: 'mc', q: 'The parabola $x^2 = 4py$ with $p > 0$ opens:', o: ['Left', 'Right', 'Downward', 'Upward'], a: 3 },
  { section: 2, d: 1, t: 'mc', q: 'The vertex of the parabola $x^2 = 8y$ is at:', o: ['(0, 8)', '(0, 2)', '(0, 0)', '(2, 0)'], a: 2 },
  { section: 2, d: 1, t: 'mc', q: 'The axis of symmetry of $x^2 = 4py$ is:', o: ['The $x$-axis', 'The $y$-axis', 'The line $y = x$', 'The directrix'], a: 1 },
  { section: 2, d: 1, t: 'sa', q: 'The parabola $y^2 = 20x$ has focal length $p$ equal to what?', a: 5 },
  { section: 2, d: 1, t: 'sa', q: 'The parabola $y = x^2/4$ has its focus at $(0, 1)$. What is the focus $y$-coordinate?', a: 1 },
  { section: 2, d: 1, t: 'sa', q: 'What is the point midway between a parabola focus and its directrix called? Answer with one word.', a: ['vertex'] },
  { section: 2, d: 2, t: 'mc', q: 'A parabola has focal length $p = 5$ with equation $x^2 = 4py$. What is the coefficient of $y$?', o: ['5', '20', '10', '25'], a: 1 },
  { section: 2, d: 2, t: 'mc', q: 'A parabola has focus $(0, 2)$ and vertex at the origin. What is its equation?', o: ['$x^2 = 8y$', '$y^2 = 8x$', '$x^2 = 4y$', '$x^2 = 2y$'], a: 0 },
  { section: 2, d: 2, t: 'mc', q: 'A parabola has directrix $y = -3$ and vertex at the origin. What is its equation?', o: ['$y^2 = 12x$', '$x^2 = 6y$', '$x^2 = 3y$', '$x^2 = 12y$'], a: 3 },
  { section: 2, d: 2, t: 'mc', q: 'The parabola $y^2 = -16x$ opens toward the:', o: ['Bottom', 'Right', 'Left', 'Top'], a: 2 },
  { section: 2, d: 2, t: 'sa', q: 'A parabola has equation $x^2 = 24y$. What is its focal length $p$?', a: 6 },
  { section: 2, d: 2, t: 'sa', q: 'A parabola has focus $(0, -2)$ and vertex at the origin. What is the $y$-value of its directrix?', a: 2 },
  { section: 2, d: 2, t: 'sa', q: 'The parabola $x^2 = 20y$ has latus rectum length $4p$ equal to what?', a: 20 },
  { section: 2, d: 3, t: 'mc', q: 'The latus rectum (focal width) of a parabola with focal length $p$ has length:', o: ['$p^2$', '$p$', '$4|p|$', '$2|p|$'], a: 2 },
  { section: 2, d: 3, t: 'mc', q: 'Which point lies on the parabola $y = x^2/8$?', o: ['(2, 4)', '(4, 2)', '(8, 4)', '(4, 8)'], a: 1 },
  { section: 2, d: 3, t: 'mc', q: 'For the parabola $y = ax^2$ with $a > 0$, the focal length is $p$ equal to:', o: ['$1/(4a)$', '$4a$', '$a^2$', '$a$'], a: 0 },
  { section: 2, d: 3, t: 'mc', q: 'The endpoints of the latus rectum of $x^2 = 4py$ are at which height?', o: ['$y = 2p$', '$y = 4p$', '$y = 0$', '$y = p$'], a: 3 },
  { section: 2, d: 3, t: 'sa', q: 'The parabola $y = 2x^2$ has focal length $p$ equal to what?', a: 0.125 },
  { section: 2, d: 3, t: 'sa', q: 'The parabola $x^2 = -12y$ has its focus how far from the vertex?', a: 3 },
  { section: 2, d: 3, t: 'sa', q: 'The parabola $y^2 = 12x$ has its focus at $(3, 0)$. What is the focus $x$-coordinate?', a: 3 },
  { section: 2, d: 4, t: 'mc', q: 'The tangent line to a parabola at its vertex is:', o: ['Through the focus', 'The directrix itself', 'Parallel to the axis', 'Perpendicular to the axis'], a: 3 },
  { section: 2, d: 4, t: 'mc', q: 'The reflective property of a parabola sends incoming rays parallel to the axis:', o: ['To infinity', 'Back parallel', 'Through the focus', 'Along the directrix'], a: 2 },
  { section: 2, d: 4, t: 'mc', q: 'Rewriting $y = x^2 - 6x + 10$ in vertex form requires which technique?', o: ['The quadratic formula', 'Completing the square', 'Long division', 'Partial fractions'], a: 1 },
  { section: 2, d: 4, t: 'mc', q: 'How many foci does a parabola have?', o: ['One', 'Two', 'Infinitely many', 'Zero'], a: 0 },
  { section: 2, d: 4, t: 'sa', q: 'A parabola $y = ax^2$ passes through $(2, 1)$. What is $a$?', a: 0.25 },
  { section: 2, d: 4, t: 'sa', q: 'The parabola $y = x^2/6$ has focal length $p$ equal to what?', a: 1.5 },
  { section: 2, d: 5, t: 'mc', q: 'The path of a projectile with no air resistance is:', o: ['An ellipse', 'A parabola', 'A hyperbola', 'A circle'], a: 1 },
  { section: 2, d: 5, t: 'mc', q: 'A suspension-bridge main cable hangs in approximately which curve?', o: ['A parabola', 'A circle', 'A straight line', 'A catenary'], a: 0 },
  { section: 2, d: 5, t: 'mc', q: 'Archimedes showed a parabolic segment area equals $4/3$ of:', o: ['The latus rectum', 'The focus distance', 'The bounding rectangle', 'The inscribed triangle'], a: 3 },
  { section: 2, d: 5, t: 'mc', q: 'A parabola can be viewed as the limit of ellipses with $e$ approaching $1$ and $a$ approaching:', o: ['The focus', 'Zero', 'Infinity', 'One'], a: 2 },
  { section: 2, d: 5, t: 'sa', q: 'A parabolic segment with base $6.0\\,\\mathrm{m}$ and height $2.0\\,\\mathrm{m}$ has area $(2/3)\\times base \\times height$. What is the area?', a: 8 },
  { section: 2, d: 5, t: 'sa', q: 'A bridge cable $y = ax^2$ (vertex at center) passes through $(50, 10)$ in meters. What is $a$?', a: 0.004 },
  { section: 3, d: 1, t: 'mc', q: 'An ellipse is the set of points where the sum of the distances to two foci equals:', o: ['The eccentricity', 'The directrix distance', 'Zero', 'The constant $2a$'], a: 3 },
  { section: 3, d: 1, t: 'mc', q: 'The center of the ellipse $x^2/25 + y^2/9 = 1$ is at:', o: ['(0, 3)', '(5, 3)', '(0, 0)', '(5, 0)'], a: 2 },
  { section: 3, d: 1, t: 'mc', q: 'An ellipse has vertices at $(\\pm 4, 0)$. What is the value of $a$?', o: ['2', '4', '8', '16'], a: 1 },
  { section: 3, d: 1, t: 'mc', q: 'The major axis of an ellipse is:', o: ['The longer axis', 'Always horizontal', 'The latus rectum', 'The shorter axis'], a: 0 },
  { section: 3, d: 1, t: 'sa', q: 'An ellipse has foci $(\\pm 3, 0)$ and passes through $(0, 4)$. Each focal distance from $(0,4)$ is $5$. What is the constant sum $2a$?', a: 10 },
  { section: 3, d: 1, t: 'sa', q: 'An ellipse has constant focal sum $20$. What is the semi-major axis $a$?', a: 10 },
  { section: 3, d: 1, t: 'sa', q: 'What is the plural of the word focus? Answer with one word.', a: ['foci'] },
  { section: 3, d: 2, t: 'mc', q: 'An ellipse has $a = 13$ and $b = 5$. What is the focal distance $c$?', o: ['12', '18', '10', '8'], a: 0 },
  { section: 3, d: 2, t: 'mc', q: 'An ellipse has $a = 13$ and $c = 5$. What is its eccentricity?', o: ['2.6', '0.167', '0.60', '0.385'], a: 3 },
  { section: 3, d: 2, t: 'mc', q: 'The ellipse $x^2/25 + y^2/9 = 1$ has vertices at:', o: ['(+/-4, 0)', '(0, +/-5)', '(+/-5, 0)', '(+/-3, 0)'], a: 2 },
  { section: 3, d: 2, t: 'mc', q: 'The ellipse $x^2/25 + y^2/9 = 1$ has co-vertices at:', o: ['(+/-5, 0)', '(0, +/-3)', '(0, +/-5)', '(+/-4, 0)'], a: 1 },
  { section: 3, d: 2, t: 'sa', q: 'An ellipse has $a = 10$ and $b = 6$. What is the focal distance $c$?', a: 8 },
  { section: 3, d: 2, t: 'sa', q: 'An ellipse has $b = 8$ and $c = 6$. What is the semi-major axis $a$?', a: 10 },
  { section: 3, d: 2, t: 'sa', q: 'An ellipse has constant sum $2a = 26$ and focal distance $c = 5$. What is the semi-minor axis $b$?', a: 12 },
  { section: 3, d: 3, t: 'mc', q: 'An ellipse has vertices $(\\pm 13, 0)$ and foci $(\\pm 5, 0)$. What is its equation?', o: ['$x^2/25 + y^2/169 = 1$', '$x^2/169 + y^2/144 = 1$', '$x^2/169 + y^2/25 = 1$', '$x^2/144 + y^2/169 = 1$'], a: 1 },
  { section: 3, d: 3, t: 'mc', q: 'The latus rectum length of an ellipse with semi-axes $a$ and $b$ is:', o: ['$2b^2/a$', '$4a$', '$b^2$', '$2a^2/b$'], a: 0 },
  { section: 3, d: 3, t: 'mc', q: 'A whispering gallery lets two people whisper across a room because sound from one focus:', o: ['Cancels out', 'Turns into light', 'Escapes through the dome', 'Reflects to the other focus'], a: 3 },
  { section: 3, d: 3, t: 'mc', q: 'The area enclosed by an ellipse with semi-axes $a$ and $b$ is:', o: ['$\\pi(a^2 + b^2)$', '$2\\pi(a + b)$', '$\\pi ab$', '$4\\pi ab$'], a: 2 },
  { section: 3, d: 3, t: 'sa', q: 'An ellipse has $a = 8$, $b = 6$. What is $c$ to two decimals? ($c = \\sqrt{28}$)', a: 5.29 },
  { section: 3, d: 3, t: 'sa', q: 'An ellipse has $a = 5$, $b = 3$. What is its area to two decimals?', a: 47.12 },
  { section: 3, d: 3, t: 'sa', q: 'An ellipse has $a = 9$, $b = 6$. What is its latus rectum length?', a: 8 },
  { section: 3, d: 4, t: 'mc', q: 'The auxiliary circle of an ellipse $x^2/a^2 + y^2/b^2 = 1$ has radius:', o: ['$2a$', '$b$', '$a$', '$c$'], a: 2 },
  { section: 3, d: 4, t: 'mc', q: 'The director circle of that ellipse (locus of perpendicular-tangent crossings) has radius:', o: ['$a - b$', '$\\sqrt{a^2 + b^2}$', '$a + b$', '$ab$'], a: 1 },
  { section: 3, d: 4, t: 'mc', q: 'In the parametrization $x = a\\cos E$, $y = b\\sin E$, the angle $E$ is called the:', o: ['Eccentric anomaly', 'Inclination', 'Azimuth', 'True anomaly'], a: 0 },
  { section: 3, d: 4, t: 'mc', q: 'Two diameters of an ellipse are conjugate when each bisects chords parallel to the:', o: ['Directrix', 'Latus rectum', 'Major axis', 'Other diameter'], a: 3 },
  { section: 3, d: 4, t: 'sa', q: 'An ellipse has perimeter $25.53$ and area $47.12$. What is the ratio perimeter/area to two decimals?', a: 0.54 },
  { section: 3, d: 4, t: 'sa', q: 'On an ellipse with $a = 10$, one focal radius is $7$. What is the other focal radius?', a: 13 },
  { section: 3, d: 5, t: 'mc', q: 'Kepler first law says each planet orbit is an ellipse with the Sun at:', o: ['One focus', 'A vertex', 'The directrix', 'The center'], a: 0 },
  { section: 3, d: 5, t: 'mc', q: 'The slow precession of Mercury orbit beyond Newton predictions is explained by:', o: ['Other planets only', 'Tides', 'Solar wind', 'General relativity'], a: 3 },
  { section: 3, d: 5, t: 'mc', q: 'Elliptical gears are used in machines to produce:', o: ['Circular output only', 'Constant speed', 'A varying speed ratio', 'No motion'], a: 2 },
  { section: 3, d: 5, t: 'mc', q: 'A lithotripter crushes kidney stones using shock waves aimed from one focus of an ellipsoid to:', o: ['The center', 'The other focus', 'The skin surface', 'The air'], a: 1 },
  { section: 3, d: 5, t: 'sa', q: 'Halley comet has $a = 17.8\\,\\mathrm{AU}$ and $e = 0.967$. What is its perihelion distance $a(1-e)$ in $\\mathrm{AU}$?', a: 0.587 },
  { section: 3, d: 5, t: 'sa', q: 'With the same $a$ and $e$, what is its aphelion distance $a(1+e)$ in $\\mathrm{AU}$?', a: 35 },
  { section: 4, d: 1, t: 'mc', q: 'A hyperbola is the set of points where the absolute difference of distances to two foci equals:', o: ['The asymptote slope', 'Zero', 'The constant $2a$', 'The eccentricity'], a: 2 },
  { section: 4, d: 1, t: 'mc', q: 'The center of the hyperbola $x^2/16 - y^2/9 = 1$ is at:', o: ['(4, 3)', '(0, 0)', '(4, 0)', '(0, 3)'], a: 1 },
  { section: 4, d: 1, t: 'mc', q: 'The transverse axis of a hyperbola is the axis that:', o: ['Passes through both vertices', 'Is the directrix', 'Has length $2b$', 'Never meets the curve'], a: 0 },
  { section: 4, d: 1, t: 'mc', q: 'A hyperbola has vertices at $(\\pm 3, 0)$. What is the value of $a$?', o: ['6', '1.5', '9', '3'], a: 3 },
  { section: 4, d: 1, t: 'sa', q: 'A hyperbola has constant focal difference $12$. What is the semi-transverse axis $a$?', a: 6 },
  { section: 4, d: 1, t: 'sa', q: 'What two-word name is given to the axis through the vertices of a hyperbola?', a: ['transverse axis'] },
  { section: 4, d: 1, t: 'sa', q: 'How many foci does a hyperbola have?', a: 2 },
  { section: 4, d: 2, t: 'mc', q: 'A hyperbola has $x^2/25 - y^2/144 = 1$. What are the slopes of its asymptotes?', o: ['+/-13/5', '+/-1', '+/-5/12', '+/-12/5'], a: 3 },
  { section: 4, d: 2, t: 'mc', q: 'For a hyperbola, the focal distance $c$ relates to $a$ and $b$ by:', o: ['$c^2 = ab$', '$c^2 = a^2 - b^2$', '$c^2 = a^2 + b^2$', '$c = a + b$'], a: 2 },
  { section: 4, d: 2, t: 'mc', q: 'A hyperbola has $a = 3$ and $b = 4$. What is the focal distance $c$?', o: ['7', '5', '1', '12'], a: 1 },
  { section: 4, d: 2, t: 'mc', q: 'The conjugate axis of a hyperbola has length:', o: ['$2b$', '$2c$', '$a + b$', '$2a$'], a: 0 },
  { section: 4, d: 2, t: 'sa', q: 'A hyperbola has $a = 5$, $b = 12$. What is the focal distance $c$?', a: 13 },
  { section: 4, d: 2, t: 'sa', q: 'A hyperbola has $a = 6$, $c = 10$. What is the semi-conjugate axis $b$?', a: 8 },
  { section: 4, d: 2, t: 'sa', q: 'The hyperbola $y^2/9 - x^2/16 = 1$ has asymptotes $y = \\pm 0.75x$. What is the positive slope?', a: 0.75 },
  { section: 4, d: 3, t: 'mc', q: 'A hyperbola has vertices $(\\pm 8, 0)$ and foci $(\\pm 10, 0)$. What is the semi-conjugate axis $b$?', o: ['6', '2', '12', '18'], a: 0 },
  { section: 4, d: 3, t: 'mc', q: 'The hyperbola $y^2/25 - x^2/144 = 1$ has vertices at:', o: ['(0, +/-12)', '(+/-13, 0)', '(+/-5, 0)', '(0, +/-5)'], a: 3 },
  { section: 4, d: 3, t: 'mc', q: 'A rectangular hyperbola is one whose asymptotes are:', o: ['Curved', 'Parallel', 'Perpendicular', 'Coincident'], a: 2 },
  { section: 4, d: 3, t: 'mc', q: 'The rectangular hyperbola $xy = 4$ has vertices at:', o: ['(+/-4, +/-4)', '(+/-2, +/-2)', '(+/-1, +/-4)', '(0, +/-2)'], a: 1 },
  { section: 4, d: 3, t: 'sa', q: 'A hyperbola has vertices $(\\pm 6, 0)$ and asymptote slopes $\\pm 4/3$. What is the focal distance $c$?', a: 10 },
  { section: 4, d: 3, t: 'sa', q: 'A hyperbola has $a = 4$, $b = 6$. What is its latus rectum length $2b^2/a$?', a: 18 },
  { section: 4, d: 3, t: 'sa', q: 'A hyperbola has constant difference $2a = 16$. For any point, $|r_1 - r_2|$ equals what?', a: 16 },
  { section: 4, d: 4, t: 'mc', q: 'The conjugate hyperbola of $x^2/a^2 - y^2/b^2 = 1$ is:', o: ['$x^2/a^2 + y^2/b^2 = 1$', '$y^2/b^2 - x^2/a^2 = 1$', '$x^2/b^2 - y^2/a^2 = 0$', '$xy = ab$'], a: 1 },
  { section: 4, d: 4, t: 'mc', q: 'For any point on a hyperbola, the difference of the focal radii is:', o: ['The constant $2a$ (in magnitude)', 'The eccentricity', 'Infinite', 'Zero'], a: 0 },
  { section: 4, d: 4, t: 'mc', q: 'The LORAN radio-navigation system located ships using:', o: ['Circular radar', 'Elliptical orbits', 'Parabolic mirrors', 'Hyperbolic lines of position'], a: 3 },
  { section: 4, d: 4, t: 'mc', q: 'The eccentricity of any hyperbola is always:', o: ['Zero', 'Less than 1', 'Greater than 1', 'Exactly 1'], a: 2 },
  { section: 4, d: 4, t: 'sa', q: 'A hyperbola has asymptotes $y = \\pm 2x$ and vertex $(3, 0)$. What is the semi-conjugate axis $b$?', a: 6 },
  { section: 4, d: 4, t: 'sa', q: 'A hyperbola has $c = 13$, $a = 5$. What is its eccentricity $e = c/a$?', a: 2.6 },
  { section: 4, d: 5, t: 'mc', q: 'A spacecraft flying past a planet for a gravity assist follows which path?', o: ['A parabola', 'A circle', 'An ellipse', 'A hyperbola'], a: 3 },
  { section: 4, d: 5, t: 'mc', q: 'The intersection of a sonic-boom cone with the ground is which curve?', o: ['A straight line', 'A circle', 'A hyperbola', 'A parabola'], a: 2 },
  { section: 4, d: 5, t: 'mc', q: 'Nuclear cooling towers use a hyperboloid shape mainly because it is:', o: ['Pretty', 'Strong and builds a natural draft', 'Easy to paint', 'Soundproof'], a: 1 },
  { section: 4, d: 5, t: 'mc', q: 'Rutherford scattering trajectories of alpha particles past nuclei are:', o: ['Hyperbolas', 'Parabolas', 'Spirals', 'Ellipses'], a: 0 },
  { section: 4, d: 5, t: 'sa', q: 'A polar conic $r = 2/(1 + 1.5\\cos\\theta)$ at $\\theta = 0$ gives $r$ equal to what?', a: 0.8 },
  { section: 4, d: 5, t: 'sa', q: 'A hyperbolic flyby has $a = 2.0$ and $e = 1.5$. What is the closest-approach distance $a(e-1)$?', a: 1 },
  { section: 5, d: 1, t: 'mc', q: 'The eccentricity of a conic directly measures its:', o: ['Size', 'Shape (elongation)', 'Position', 'Color'], a: 1 },
  { section: 5, d: 1, t: 'mc', q: 'An ellipse always has eccentricity $e$ in which range?', o: ['$0 < e < 1$', '$e = 1$', '$e < 0$', '$e > 1$'], a: 0 },
  { section: 5, d: 1, t: 'mc', q: 'A hyperbola always has eccentricity $e$ in which range?', o: ['$e = 0$', '$e = 1$', '$0 < e < 1$', '$e > 1$'], a: 3 },
  { section: 5, d: 1, t: 'mc', q: 'A conic with eccentricity $e = 0$ is a:', o: ['Line', 'Parabola', 'Circle', 'Hyperbola'], a: 2 },
  { section: 5, d: 1, t: 'sa', q: 'An ellipse has $a = 10$ and $c = 4$. What is its eccentricity?', a: 0.4 },
  { section: 5, d: 1, t: 'sa', q: 'The ratio $c/a$ of a conic is called its what? Answer with one word.', a: ['eccentricity'] },
  { section: 5, d: 2, t: 'mc', q: 'An ellipse with $e = 0.9$ looks:', o: ['Like a parabola', 'Like a line', 'Nearly circular', 'Very elongated'], a: 3 },
  { section: 5, d: 2, t: 'mc', q: 'For an ellipse, the eccentricity is computed as:', o: ['$e = ab$', '$e = a/c$', '$e = c/a$', '$e = b/a$'], a: 2 },
  { section: 5, d: 2, t: 'mc', q: 'As an ellipse eccentricity grows toward $1$, the ellipse becomes:', o: ['Rounder', 'Flatter and more elongated', 'Smaller', 'A circle'], a: 1 },
  { section: 5, d: 2, t: 'mc', q: 'A conic with eccentricity $e = 1$ is a:', o: ['Parabola', 'Ellipse', 'Hyperbola', 'Circle'], a: 0 },
  { section: 5, d: 2, t: 'sa', q: 'A hyperbola has $c = 6$, $a = 4$. What is its eccentricity $e = c/a$?', a: 1.5 },
  { section: 5, d: 2, t: 'sa', q: 'An ellipse has $a = 25$, $c = 7$. What is its eccentricity?', a: 0.28 },
  { section: 5, d: 3, t: 'mc', q: 'The focus-directrix definition says $e$ equals the ratio:', o: ['Directrix to focus distance', 'Focus distance to directrix distance', 'Major to minor axis', 'Area to perimeter'], a: 1 },
  { section: 5, d: 3, t: 'mc', q: 'A point on a conic with $e = 0.5$ sits twice as far from the directrix as from the:', o: ['Focus', 'Vertex', 'Asymptote', 'Center'], a: 0 },
  { section: 5, d: 3, t: 'mc', q: 'All parabolas are similar (same shape) because they share:', o: ['One vertex', 'One focus', 'The same size', 'Eccentricity $1$'], a: 3 },
  { section: 5, d: 3, t: 'mc', q: 'All circles are similar because they share:', o: ['One tangent', 'The same radius', 'Eccentricity $0$', 'One center'], a: 2 },
  { section: 5, d: 3, t: 'sa', q: 'A point is $6.0$ from the focus and $8.0$ from the directrix. What is the conic eccentricity?', a: 0.75 },
  { section: 5, d: 3, t: 'sa', q: 'A point is $10$ from the focus and $4.0$ from the directrix. What is the conic eccentricity?', a: 2.5 },
  { section: 5, d: 4, t: 'mc', q: 'For an ellipse with semi-axes $a$ and $b$, the eccentricity can be found from:', o: ['$e = a/b$', '$e = ab$', '$e = b/a$', '$e = \\sqrt{1 - b^2/a^2}$'], a: 3 },
  { section: 5, d: 4, t: 'mc', q: 'For a hyperbola with semi-axes $a$ and $b$, the eccentricity can be found from:', o: ['$e = 1 - b/a$', '$e = b/a$', '$e = \\sqrt{1 + b^2/a^2}$', '$e = a/b$'], a: 2 },
  { section: 5, d: 4, t: 'mc', q: 'Venus has orbital eccentricity $0.007$. Its orbit is best described as:', o: ['Very elongated', 'Nearly circular', 'Parabolic', 'Hyperbolic'], a: 1 },
  { section: 5, d: 4, t: 'mc', q: 'Mercury ($e = 0.206$) is notable among planets for having the:', o: ['Most eccentric orbit', 'Largest orbit', 'Fastest spin', 'Roundest orbit'], a: 0 },
  { section: 5, d: 4, t: 'sa', q: 'An ellipse has $a = 5$, $b = 3$. What is its eccentricity?', a: 0.8 },
  { section: 5, d: 4, t: 'sa', q: 'A hyperbola has $a = 3$, $b = 4$. What is its eccentricity $e = c/a$ to two decimals?', a: 1.67 },
  { section: 5, d: 4, t: 'sa', q: 'A conic has eccentricity exactly $2$. Which conic is it? Answer with one word.', a: ['hyperbola'] },
  { section: 5, d: 5, t: 'mc', q: 'The interstellar object Oumuamua ($e = 1.2$) follows which kind of solar path?', o: ['A hyperbolic flyby', 'A circular orbit', 'A parabolic landing', 'A bound ellipse'], a: 0 },
  { section: 5, d: 5, t: 'mc', q: 'Bound Kepler orbits have eccentricity $e$ satisfying:', o: ['$e = 1$', '$e = 0$ only', '$e > 1$', '$e < 1$'], a: 3 },
  { section: 5, d: 5, t: 'mc', q: 'A parabolic trajectory ($e = 1$) represents the boundary case of:', o: ['Re-entry heating', 'Landing', 'Escape from a body', 'Circular motion'], a: 2 },
  { section: 5, d: 5, t: 'sa', q: 'An orbit has $e = 0.967$ and $a = 17.8$. What is the focal distance $c = ae$ to two decimals?', a: 17.21 },
  { section: 5, d: 5, t: 'sa', q: 'An ellipse has $a = 10$ and $e = 0.6$. Using $b = a\\sqrt{1-e^2}$, what is $b$?', a: 8 },
  { section: 5, d: 5, t: 'sa', q: 'A hyperbola has $e = 2$ and $a = 3$. What is the focal distance $c = ae$?', a: 6 },
  { section: 5, d: 5, t: 'sa', q: 'An orbit has perihelion $0.59$ and aphelion $35$. Using $e = (Q-q)/(Q+q)$, what is $e$ to three decimals?', a: 0.967 },
  { section: 6, d: 1, t: 'mc', q: 'The circle $(x-1)^2 + (y+2)^2 = 16$ has center at:', o: ['(1, 2)', '(1, -2)', '(-1, 2)', '(0, 0)'], a: 1 },
  { section: 6, d: 1, t: 'mc', q: 'Rewriting $x^2 + 6x + y^2 = 7$ in center-radius form requires:', o: ['Completing the square', 'Factoring only', 'Graphing', 'The quadratic formula'], a: 0 },
  { section: 6, d: 1, t: 'mc', q: 'Translating a conic to a new center $(h, k)$ changes its:', o: ['Eccentricity', 'Type', 'Shape', 'Position only'], a: 3 },
  { section: 6, d: 1, t: 'mc', q: 'The graph of $(x-3)^2 + (y-4)^2 = 25$ is a circle of radius:', o: ['3', '25', '5', '10'], a: 2 },
  { section: 6, d: 1, t: 'sa', q: 'The circle $(x-3)^2 + (y-4)^2 = 25$ has radius equal to what?', a: 5 },
  { section: 6, d: 1, t: 'sa', q: 'In the shifted form $(x-h)^2 + (y-k)^2 = r^2$, the point $(h, k)$ is the what? Answer with one word.', a: ['center'] },
  { section: 6, d: 2, t: 'mc', q: 'An ellipse centered at $(-2, 3)$ has $a = 5$ along the horizontal. Its vertices are at:', o: ['(-2, 8) and (-2, -2)', '(5, 3) and (-5, 3)', '(3, 3) and (-7, 3)', '(3, 3) and (7, 3)'], a: 2 },
  { section: 6, d: 2, t: 'mc', q: 'An ellipse centered at $(1, 2)$ has $a = 3$ along the vertical. Its top vertex is at:', o: ['(3, 2)', '(4, 2)', '(1, 5)', '(1, -1)'], a: 2 },
  { section: 6, d: 2, t: 'mc', q: 'A hyperbola centered at $(-1, 2)$ with $a = 4$ transverse-horizontal has vertices at:', o: ['(-1, 6) and (-1, -2)', '(3, 2) and (-5, 2)', '(4, 2) and (-4, 2)', '(-1, 4) and (-1, 0)'], a: 1 },
  { section: 6, d: 2, t: 'mc', q: 'The parabola $(x-2)^2 = 8(y+1)$ has its vertex at:', o: ['(2, -1)', '(-2, 1)', '(8, 1)', '(2, 1)'], a: 0 },
  { section: 6, d: 2, t: 'sa', q: 'An ellipse centered at $(0, 1)$ has $b = 4$ along the vertical. What is the top co-vertex $y$-coordinate?', a: 5 },
  { section: 6, d: 2, t: 'sa', q: 'A hyperbola centered at $(-1, 1)$ has asymptotes crossing at the center. What is the crossing $y$-coordinate?', a: 1 },
  { section: 6, d: 3, t: 'mc', q: 'Completing the square in $x^2 + 6x + y^2 - 4y = 12$ gives a circle centered at:', o: ['(3, -2)', '(-3, 2)', '(6, -4)', '(0, 0)'], a: 1 },
  { section: 6, d: 3, t: 'mc', q: 'That same circle ($x^2 + 6x + y^2 - 4y = 12$) has radius:', o: ['5', '25', '7', '12'], a: 0 },
  { section: 6, d: 3, t: 'mc', q: 'The $y$-terms $y^2 - 8y$ complete the square to:', o: ['$(y - 2)^2$', '$(y + 4)^2$', '$(y - 8)^2$', '$(y - 4)^2$'], a: 3 },
  { section: 6, d: 3, t: 'mc', q: 'The parabola $y = x^2 - 4x + 3$ has its vertex at:', o: ['(4, 3)', '(2, 3)', '(2, -1)', '(-2, -1)'], a: 2 },
  { section: 6, d: 3, t: 'sa', q: 'The circle $x^2 - 10x + y^2 + 6y + 18 = 0$ has center $x$-coordinate equal to what?', a: 5 },
  { section: 6, d: 3, t: 'sa', q: 'That same circle has radius equal to what?', a: 4 },
  { section: 6, d: 4, t: 'mc', q: 'The equation $x^2 + y^2 + 2x + 2y + 2 = 0$ represents:', o: ['An ellipse', 'Nothing real', 'A circle of radius 2', 'The single point (-1, -1)'], a: 3 },
  { section: 6, d: 4, t: 'mc', q: 'The equation $(x-1)^2 + (y-2)^2 = -9$ represents:', o: ['A parabola', 'A circle of radius 3', 'No real points', 'The point (1, 2)'], a: 2 },
  { section: 6, d: 4, t: 'mc', q: 'The asymptotes of a shifted hyperbola $(x-h)^2/a^2 - (y-k)^2/b^2 = 1$ pass through:', o: ['The origin', 'The center $(h, k)$', 'The foci', 'Infinity only'], a: 1 },
  { section: 6, d: 4, t: 'mc', q: 'Translating a parabola changes its latus rectum length by what factor?', o: ['One (unchanged)', 'Four', 'Zero', 'Two'], a: 0 },
  { section: 6, d: 4, t: 'sa', q: 'The equation $x^2 + 4x + y^2 - 6y + 13 = 0$ gives $r^2 = 0$. What is $r$?', a: 0 },
  { section: 6, d: 4, t: 'sa', q: 'The circle $x^2 - 2x + y^2 + 8y + 8 = 0$ has radius equal to what?', a: 3 },
  { section: 6, d: 4, t: 'sa', q: 'The graph of $(x-1)^2 + (y-2)^2 = -9$ contains how many real points? Answer with one word.', a: ['none', 'zero', 'empty'] },
  { section: 6, d: 5, t: 'mc', q: 'To find where a line meets a shifted conic, the standard method is to:', o: ['Substitute the line into the conic equation', 'Rotate first', 'Complete the square twice', 'Guess points'], a: 0 },
  { section: 6, d: 5, t: 'mc', q: 'Translating a graph by $(h, k)$ replaces every $x$ with $x - h$ and every $y$ with:', o: ['$ky$', '$y/k$', '$y + k$', '$y - k$'], a: 3 },
  { section: 6, d: 5, t: 'mc', q: 'The tangent line to $(x-1)^2 + (y-1)^2 = 25$ at $(4, 5)$ has slope:', o: ['0', '1', '-3/4', '4/3'], a: 2 },
  { section: 6, d: 5, t: 'sa', q: 'The line $y = x$ meets the circle $(x-2)^2 + y^2 = 2$ at $x = 0$ and $x = 2$. What is the sum of the $x$-values?', a: 2 },
  { section: 6, d: 5, t: 'sa', q: 'The line $x = 1$ meets the circle $x^2 + y^2 = 25$ at $y = \\pm 4.90$. What is the positive $y$-value to two decimals?', a: 4.9 },
  { section: 6, d: 5, t: 'sa', q: 'The parabola $y = 2x^2 - 8x + 6$ has its vertex $x$-coordinate equal to what?', a: 2 },
  { section: 6, d: 5, t: 'sa', q: 'The parabola $(x-1)^2 = 12(y-2)$ has its focus at $(1, 5)$. What is the focus $y$-coordinate?', a: 5 },
  { section: 7, d: 1, t: 'mc', q: 'Which equation is the general second-degree (conic) form?', o: ['$Ax + By + C = 0$', '$Ax^2 + Bxy + Cy^2 + Dx + Ey + F = 0$', '$y = mx + b$', '$r = a\\theta$'], a: 1 },
  { section: 7, d: 1, t: 'mc', q: 'A conic equation with $B = 0$ has axes that are:', o: ['Aligned with the coordinate axes', 'Curved', 'Missing', 'Rotated'], a: 0 },
  { section: 7, d: 1, t: 'mc', q: 'An equation with $A = C \\ne 0$ and $B = 0$ represents a:', o: ['Hyperbola', 'Line', 'Parabola', 'Circle'], a: 3 },
  { section: 7, d: 1, t: 'mc', q: 'An equation with $A$ and $C$ nonzero and the same sign represents an:', o: ['Empty set always', 'Hyperbola', 'Ellipse', 'Parabola'], a: 2 },
  { section: 7, d: 1, t: 'sa', q: 'For $x^2 + 2y^2 = 1$, the discriminant $B^2 - 4AC$ is negative. What is its sign? Answer with one word.', a: ['negative'] },
  { section: 7, d: 1, t: 'sa', q: 'For $x^2 - y^2 = 1$, what is the discriminant $B^2 - 4AC$?', a: 4 },
  { section: 7, d: 2, t: 'mc', q: 'A positive discriminant $B^2 - 4AC > 0$ signals which conic?', o: ['Parabola', 'Circle', 'Ellipse', 'Hyperbola'], a: 3 },
  { section: 7, d: 2, t: 'mc', q: 'The equation $2x^2 + 3y^2 = 5$ represents which conic?', o: ['Two lines', 'Hyperbola', 'Ellipse', 'Parabola'], a: 2 },
  { section: 7, d: 2, t: 'mc', q: 'A nonzero $xy$ term in a conic equation means the graph is:', o: ['Translated', 'Rotated', 'Scaled only', 'Empty'], a: 1 },
  { section: 7, d: 2, t: 'mc', q: 'The equation $y^2 = 4$ represents:', o: ['Two parallel lines', 'A parabola', 'A point', 'One line'], a: 0 },
  { section: 7, d: 2, t: 'sa', q: 'For $3x^2 - 2y^2 = 1$, what is the discriminant $B^2 - 4AC$?', a: 24 },
  { section: 7, d: 2, t: 'sa', q: 'For $x^2 - y = 0$, what is the discriminant $B^2 - 4AC$?', a: 0 },
  { section: 7, d: 3, t: 'mc', q: 'The rotation killing the $xy$ term satisfies which angle equation?', o: ['$\\tan\\theta = B$', '$\\cot 2\\theta = (A-C)/B$', '$\\sin\\theta = A$', '$\\theta = B$'], a: 1 },
  { section: 7, d: 3, t: 'mc', q: 'To remove the $xy$ term from $xy = 1$ alone, the rotation angle is:', o: ['45 deg', '60 deg', '90 deg', '30 deg'], a: 0 },
  { section: 7, d: 3, t: 'mc', q: 'Which combination stays unchanged (invariant) under rotation?', o: ['$B^2$', '$D + E$', '$A - C$', '$A + C$'], a: 3 },
  { section: 7, d: 3, t: 'mc', q: 'Rotating $x^2 - y^2 = 1$ by $45^{\\circ}$ gives an equation of the form:', o: ['$X^2 + XY = 0$', '$X^2 + Y^2 = 1$', '$XY = -1/2$', '$Y = X^2$'], a: 2 },
  { section: 7, d: 3, t: 'sa', q: 'Removing the $xy$ term from $x^2 + xy + y^2 = 1$ needs rotation by how many degrees?', a: 45 },
  { section: 7, d: 3, t: 'sa', q: 'For $2x^2 + 3xy - 2y^2 = 0$, what is the discriminant $B^2 - 4AC$?', a: 25 },
  { section: 7, d: 4, t: 'mc', q: 'A conic is degenerate (point, lines, or empty) exactly when which determinant vanishes?', o: ['The discriminant $B^2 - 4AC$', 'The trace $A + C$', 'The $2\\times 2$ Hessian', 'The $3\\times 3$ conic determinant'], a: 3 },
  { section: 7, d: 4, t: 'mc', q: 'The equation $(x+1)^2 + (y-5)^2 = 0$ represents:', o: ['Two lines', 'A circle of radius 1', 'The single point (-1, 5)', 'A parabola'], a: 2 },
  { section: 7, d: 4, t: 'mc', q: 'The equation $x^2 + y^2 + 1 = 0$ over the reals represents:', o: ['A unit circle', 'The empty set', 'A single point', 'A hyperbola'], a: 1 },
  { section: 7, d: 4, t: 'mc', q: 'A pair of intersecting lines is classified as a degenerate:', o: ['Hyperbola', 'Ellipse', 'Circle', 'Parabola'], a: 0 },
  { section: 7, d: 4, t: 'sa', q: 'The equation $x^2 + 4x + y^2 - 2y + 5 = 0$ represents one point. What is its $y$-coordinate?', a: 1 },
  { section: 7, d: 4, t: 'sa', q: 'The equation $4x^2 + 4y^2 - 8x + 16y + 20 = 0$ represents one point. What is its $x$-coordinate?', a: 1 },
  { section: 7, d: 4, t: 'sa', q: 'What one-word name covers the point, line, and empty cases of conics?', a: ['degenerate'] },
  { section: 7, d: 5, t: 'mc', q: 'Classifying a conic fully (type plus degeneracy) needs the discriminant plus:', o: ['The $3\\times 3$ determinant sign', 'The focus', 'The area', 'The vertex'], a: 0 },
  { section: 7, d: 5, t: 'mc', q: 'A pencil of conics is best described as:', o: ['A degenerate pair', 'A circle bundle only', 'A drawing tool', 'A one-parameter family through fixed base points'], a: 3 },
  { section: 7, d: 5, t: 'mc', q: 'Five points in general position (no four collinear) determine:', o: ['Exactly two conics', 'Infinitely many conics', 'A unique conic', 'No conic'], a: 2 },
  { section: 7, d: 5, t: 'sa', q: 'How many points in general position determine a unique conic?', a: 5 },
  { section: 7, d: 5, t: 'sa', q: 'The diagonal matrix diag(1, 2, 3) has determinant equal to what?', a: 6 },
  { section: 7, d: 5, t: 'sa', q: 'For $x^2 + 6xy + 9y^2 = 1$, what is the discriminant $B^2 - 4AC$?', a: 0 },
  { section: 7, d: 5, t: 'sa', q: 'Rotating $xy = 2$ by $45^{\\circ}$ gives $X^2 - Y^2$ equal to what?', a: 4 },
  { section: 8, d: 1, t: 'mc', q: 'A satellite dish has the shape of a:', o: ['Sphere', 'Paraboloid', 'Cone', 'Cylinder'], a: 1 },
  { section: 8, d: 1, t: 'mc', q: 'The receiver of a dish antenna sits at the paraboloid:', o: ['Focus', 'Rim', 'Base', 'Vertex'], a: 0 },
  { section: 8, d: 1, t: 'mc', q: 'A flashlight reflector is shaped as a paraboloid so that light from the bulb:', o: ['Returns to the bulb', 'Turns red', 'Spreads everywhere', 'Exits in parallel beams'], a: 3 },
  { section: 8, d: 1, t: 'mc', q: 'A satellite dish points its axis at the satellite so incoming signals arrive:', o: ['At random', 'From all sides', 'Parallel to the axis', 'Perpendicular'], a: 2 },
  { section: 8, d: 1, t: 'sa', q: 'A dish has focal length $0.50\\,\\mathrm{m}$. How high in $\\mathrm{cm}$ above the vertex is its receiver?', a: 50 },
  { section: 8, d: 1, t: 'sa', q: 'What one-word solid is formed by spinning a parabola about its axis?', a: ['paraboloid'] },
  { section: 8, d: 2, t: 'mc', q: 'A dish $8.0\\,\\mathrm{m}$ wide and $2.0\\,\\mathrm{m}$ deep has $p = D^2/(16d)$ equal to:', o: ['1.0 m', '8.0 m', '4.0 m', '2.0 m'], a: 3 },
  { section: 8, d: 2, t: 'mc', q: 'For a fixed dish width, making the dish deeper moves the focus:', o: ['To infinity', 'Farther out', 'Closer to the vertex', 'Off the axis'], a: 2 },
  { section: 8, d: 2, t: 'mc', q: 'In an elliptical planetary orbit, the Sun sits at:', o: ['The center', 'One focus', 'A vertex', 'The directrix'], a: 1 },
  { section: 8, d: 2, t: 'mc', q: 'A perfectly circular orbit has eccentricity:', o: ['0', '0.5', '2', '1'], a: 0 },
  { section: 8, d: 2, t: 'sa', q: 'A dish $6.0\\,\\mathrm{m}$ wide and $1.5\\,\\mathrm{m}$ deep has $p = D^2/(16d)$ equal to what in meters?', a: 1.5 },
  { section: 8, d: 2, t: 'sa', q: 'A dish with $p = 2.0\\,\\mathrm{m}$ and width $8.0\\,\\mathrm{m}$ has depth $d = D^2/(16p)$ equal to what in meters?', a: 2 },
  { section: 8, d: 3, t: 'mc', q: 'Kepler first law states that orbits are:', o: ['Circles', 'Ellipses with the Sun at one focus', 'Parabolas', 'Straight lines'], a: 1 },
  { section: 8, d: 3, t: 'mc', q: 'Kepler second law (equal areas in equal times) is equivalent to conservation of:', o: ['Angular momentum', 'Mass', 'Charge', 'Energy'], a: 0 },
  { section: 8, d: 3, t: 'mc', q: 'Kepler third law relates orbital period $T$ and semi-major axis $a$ by:', o: ['$T \\propto a^2$', '$T^3 \\propto a^2$', '$T \\propto a$', '$T^2 \\propto a^3$'], a: 3 },
  { section: 8, d: 3, t: 'mc', q: 'Halley comet returns to the inner solar system about every:', o: ['1000 years', '12 years', '76 years', '200 years'], a: 2 },
  { section: 8, d: 3, t: 'sa', q: 'An asteroid has $a = 4.0\\,\\mathrm{AU}$. Using $T^2 = a^3$ with $T$ in years, what is $T$?', a: 8 },
  { section: 8, d: 3, t: 'sa', q: 'A body has orbital period $27$ years. Using $T^2 = a^3$, what is $a$ in $\\mathrm{AU}$?', a: 9 },
  { section: 8, d: 4, t: 'mc', q: 'A geostationary satellite orbits with which period and path?', o: ['12 hours, elliptical', 'One year, circular', '90 minutes, polar', '24 hours, circular equatorial'], a: 3 },
  { section: 8, d: 4, t: 'mc', q: 'Molniya communications orbits use high eccentricity (about $0.7$) to:', o: ['Re-enter yearly', 'Save fuel only', 'Linger over high latitudes', 'Avoid the equator'], a: 2 },
  { section: 8, d: 4, t: 'mc', q: 'A Hohmann transfer between circular orbits follows:', o: ['A straight line', 'Half of an ellipse', 'A full circle', 'A hyperbola'], a: 1 },
  { section: 8, d: 4, t: 'mc', q: 'An object exceeding escape speed follows which trajectory?', o: ['A parabola or hyperbola', 'A circle', 'A straight drop', 'An ellipse'], a: 0 },
  { section: 8, d: 4, t: 'sa', q: 'A satellite orbits Earth every $92.4$ minutes. How many orbits per day ($1440$ minutes) does it complete? Give two decimals.', a: 15.58 },
  { section: 8, d: 4, t: 'sa', q: 'A geostationary orbit has radius $42164\\,\\mathrm{km}$ and Earth radius is $6378\\,\\mathrm{km}$. What is the altitude in $\\mathrm{km}$?', a: 35786 },
  { section: 8, d: 4, t: 'sa', q: 'What hyphenated transfer follows half an ellipse between two circular orbits?', a: ['hohmann', 'hohmann transfer'] },
  { section: 8, d: 5, t: 'mc', q: 'The Voyager probes leaving the solar system follow which trajectories?', o: ['Hyperbolic escape paths', 'Circular orbits', 'Parabolic landings', 'Bound ellipses'], a: 0 },
  { section: 8, d: 5, t: 'mc', q: 'Lagrange points are special because a small object there:', o: ['Escapes at once', 'Burns up', 'Falls into the Sun', 'Keeps station with two larger bodies'], a: 3 },
  { section: 8, d: 5, t: 'mc', q: 'Gravitational focusing of a comet stream by a planet bends paths into:', o: ['Squares', 'Circles', 'Hyperbolas', 'Straight lines'], a: 2 },
  { section: 8, d: 5, t: 'sa', q: 'An orbit has $a = 2.5$ and $e = 0.6$. What is the perihelion distance $q = a(1-e)$?', a: 1 },
  { section: 8, d: 5, t: 'sa', q: 'With the same $a$ and $e$, what is the aphelion distance $Q = a(1+e)$?', a: 4 },
  { section: 8, d: 5, t: 'sa', q: 'An orbit has perihelion $0.5$ and aphelion $1.5$. Using $e = (Q-q)/(Q+q)$, what is $e$?', a: 0.5 },
  { section: 8, d: 5, t: 'sa', q: 'An orbit has $a = 1.5\\,\\mathrm{AU}$. Using $T = a^{1.5}$ in years, what is $T$ to two decimals?', a: 1.84 }
);
window.OPEN_POOL = window.OPEN_POOL || [];
window.OPEN_POOL.push(
  {
    section: 1,
    q: 'A double cone has half-angle $35^{\\circ}$. Planes cut it at $50^{\\circ}$, $35^{\\circ}$ and $20^{\\circ}$ to the axis. (a) Name each resulting conic. (b) Explain the angle rule used.',
    maxScore: 10,
    steps: [
      'Compare each cutting angle with the half-angle.',
      'Apply the greater/equal/less rule.',
      'State the rule in words.'
    ],
    components: ['Correct three names', 'Correct comparisons', 'Correct rule statement'],
    criteria: [
      'Ellipse, parabola, hyperbola in order (4 pts)',
      'Correct $50/35/20$ comparisons (3 pts)',
      'Angle rule stated (3 pts)'
    ],
    solution: 'Compared with the $35^{\\circ}$ half-angle: $50^{\\circ}$ (steeper) cuts one nappe in an ellipse, $35^{\\circ}$ (equal) runs parallel to a generator giving a parabola, and $20^{\\circ}$ (shallower) cuts both nappes in a hyperbola. Greater angle than the generators means ellipse, equal means parabola, smaller means hyperbola.'
  },
  {
    section: 1,
    q: 'Explain how the three degenerate conics (point, line, two lines) arise from planes through the cone apex, sketching each case.',
    maxScore: 10,
    steps: [
      'Pass a steep plane through the apex.',
      'Pass a generator-parallel plane through the apex.',
      'Pass a shallow plane through the apex.'
    ],
    components: ['Correct point case', 'Correct line case', 'Correct two-line case'],
    criteria: [
      'Steep plane gives a point (3 pts)',
      'Generator-parallel plane gives a line (4 pts)',
      'Shallow plane gives two lines (3 pts)'
    ],
    solution: 'A plane through the apex steeper than the generators touches only the apex: a point. A plane through the apex parallel to (containing) one generator slices along it: a single line. A plane through the apex shallower than the generators cuts both nappes: two intersecting lines.'
  },
  {
    section: 1,
    q: 'A cone has half-angle $30^{\\circ}$ and the cutting plane sits at $50^{\\circ}$ to the axis. (a) Which conic results? (b) Use $e = \\cos\\beta/\\cos\\alpha$ to find its eccentricity to two decimals.',
    maxScore: 10,
    steps: [
      'Compare the angles for the type.',
      'Evaluate the cosine ratio.',
      'Round and interpret.'
    ],
    components: ['Correct type', 'Correct ratio', 'Correct value'],
    criteria: [
      'Ellipse (3 pts)',
      'Ratio $\\cos 50/\\cos 30$ (3 pts)',
      '$e = 0.74$ (4 pts)'
    ],
    solution: 'Since $50^{\\circ} > 30^{\\circ}$, the cut is an ellipse. Eccentricity is $e = \\cos 50^{\\circ}/\\cos 30^{\\circ} = 0.6428/0.8660 = 0.74$, a moderately elongated ellipse.'
  },
  {
    section: 2,
    q: 'A parabola has focus $(0, 4)$ and directrix $y = -4$. (a) Find $p$. (b) Write its equation. (c) Find its latus rectum length.',
    maxScore: 10,
    steps: [
      'Read $p$ from the focus or directrix.',
      'Use $x^2 = 4py$.',
      'Apply $4|p|$.'
    ],
    components: ['Correct $p$', 'Correct equation', 'Correct latus rectum'],
    criteria: [
      '$p = 4$ (3 pts)',
      'Equation $x^2 = 16y$ (4 pts)',
      'Latus rectum $16$ (3 pts)'
    ],
    solution: 'The focus $(0,4)$ gives $p = 4$ (vertex at origin, midway to $y = -4$). The equation is $x^2 = 4(4)y = 16y$, and the latus rectum is $4p = 16$.'
  },
  {
    section: 2,
    q: 'Derive the equation of the parabola with focus $(0, p)$ and directrix $y = -p$ from the definition (equidistance), showing each algebra step.',
    maxScore: 10,
    steps: [
      'Equate distances to focus and directrix.',
      'Square and expand both sides.',
      'Simplify to $x^2 = 4py$.'
    ],
    components: ['Correct distance setup', 'Correct squaring', 'Correct final form'],
    criteria: [
      'Setup $\\sqrt{x^2+(y-p)^2} = |y+p|$ (4 pts)',
      'Correct expansion (3 pts)',
      'Simplification to $x^2 = 4py$ (3 pts)'
    ],
    solution: 'Equidistance gives $\\sqrt{x^2 + (y-p)^2} = |y + p|$. Squaring: $x^2 + y^2 - 2py + p^2 = y^2 + 2py + p^2$. Cancelling $y^2$ and $p^2$ leaves $x^2 = 4py$, the standard parabola.'
  },
  {
    section: 2,
    q: 'A parabola $y = ax^2$ passes through $(4, 8)$. (a) Find $a$. (b) Find its focal length $p$. (c) Give its focus.',
    maxScore: 10,
    steps: [
      'Substitute the point to find $a$.',
      'Use $a = 1/(4p)$.',
      'Write the focus $(0, p)$.'
    ],
    components: ['Correct $a$', 'Correct $p$', 'Correct focus'],
    criteria: [
      '$a = 0.5$ (3 pts)',
      '$p = 0.5$ (4 pts)',
      'Focus $(0, 0.5)$ (3 pts)'
    ],
    solution: 'Substituting gives $8 = 16a$, so $a = 0.5$. From $a = 1/(4p)$, $p = 1/(4\\times 0.5) = 0.5$. The focus is $(0, p) = (0, 0.5)$.'
  },
  {
    section: 3,
    q: 'An ellipse has vertices $(\\pm 10, 0)$ and foci $(\\pm 6, 0)$. (a) Find $a$, $c$ and $b$. (b) Write its equation. (c) Find its eccentricity.',
    maxScore: 10,
    steps: [
      'Read $a$ and $c$ from vertices and foci.',
      'Use $b^2 = a^2 - c^2$.',
      'Write the equation and $e = c/a$.'
    ],
    components: ['Correct $a$, $c$', 'Correct $b$', 'Correct equation and $e$'],
    criteria: [
      '$a = 10$, $c = 6$ (3 pts)',
      '$b = 8$ (3 pts)',
      'Equation plus $e = 0.6$ (4 pts)'
    ],
    solution: 'Vertices give $a = 10$ and foci give $c = 6$, so $b = \\sqrt{100-36} = 8$. The equation is $x^2/100 + y^2/64 = 1$ with $e = c/a = 0.6$.'
  },
  {
    section: 3,
    q: 'A whispering gallery is an ellipse with $a = 15\\,\\mathrm{m}$, $b = 9\\,\\mathrm{m}$. (a) Find $c$. (b) How far apart are the two foci? (c) Explain why whispers travel between them.',
    maxScore: 10,
    steps: [
      'Apply $c^2 = a^2 - b^2$.',
      'Double for the focal separation.',
      'State the reflective property.'
    ],
    components: ['Correct $c$', 'Correct separation', 'Correct reflection explanation'],
    criteria: [
      '$c = 12\\,\\mathrm{m}$ (4 pts)',
      'Foci $24\\,\\mathrm{m}$ apart (3 pts)',
      'Focus-to-focus reflection (3 pts)'
    ],
    solution: 'Here $c = \\sqrt{225 - 81} = 12\\,\\mathrm{m}$, so the foci are $24\\,\\mathrm{m}$ apart. Every ray from one focus reflects off the ellipse to the other focus, all with equal path length $2a$, so whispers gather there.'
  },
  {
    section: 3,
    q: 'Verify that $(6, 0)$ and $(0, 8)$ cannot both lie on one centered ellipse $x^2/a^2 + y^2/b^2 = 1$ with $a > b$, and explain what goes wrong.',
    maxScore: 10,
    steps: [
      'Assume both points satisfy the equation.',
      'Solve for $a^2$ and $b^2$.',
      'Check the $a > b$ condition.'
    ],
    components: ['Correct substitution', 'Correct $a$, $b$', 'Correct contradiction'],
    criteria: [
      'Substitution giving $a = 6$, $b = 8$ (4 pts)',
      'Values $a^2 = 36$, $b^2 = 64$ (3 pts)',
      'Contradiction $b > a$ with explanation (3 pts)'
    ],
    solution: 'The points force $a^2 = 36$ and $b^2 = 64$, but then $b = 8 > 6 = a$, contradicting $a > b$. With $a$ defined as the larger semi-axis, the major axis is actually vertical here: the data describe an ellipse with $a = 8$, $b = 6$, not $a = 6$.'
  },
  {
    section: 4,
    q: 'A hyperbola has vertices $(\\pm 6, 0)$ and asymptotes $y = \\pm (3/2)x$. (a) Find $a$ and $b$. (b) Write its equation. (c) Find its foci.',
    maxScore: 10,
    steps: [
      'Read $a$ from the vertices.',
      'Use slope $b/a$ for $b$.',
      'Write the equation and $c$.'
    ],
    components: ['Correct $a$', 'Correct $b$', 'Correct equation and foci'],
    criteria: [
      '$a = 6$ (3 pts)',
      '$b = 9$ (3 pts)',
      'Equation plus foci $(\\pm 3\\sqrt{13}, 0)$ (4 pts)'
    ],
    solution: 'Vertices give $a = 6$; slope $b/a = 3/2$ gives $b = 9$. The equation is $x^2/36 - y^2/81 = 1$ with $c = \\sqrt{36+81} = 3\\sqrt{13} \\approx 10.8$, so foci $(\\pm 3\\sqrt{13}, 0)$.'
  },
  {
    section: 4,
    q: 'Verify that the point $(5, 32/3)$ lies on $x^2/9 - y^2/64 = 1$, and find the equations of both asymptotes.',
    maxScore: 10,
    steps: [
      'Substitute the point into the equation.',
      'Check both sides match.',
      'Write $y = \\pm (b/a)x$.'
    ],
    components: ['Correct substitution', 'Correct verification', 'Correct asymptotes'],
    criteria: [
      'Substitution $25/9 - (1024/9)/64$ (4 pts)',
      'Both sides equal $1$ (3 pts)',
      'Asymptotes $y = \\pm (8/3)x$ (3 pts)'
    ],
    solution: 'Substituting gives $25/9 - (1024/9)/64 = 25/9 - 16/9 = 1$, so the point lies on the curve. With $a = 3$ and $b = 8$, the asymptotes are $y = \\pm (8/3)x$'
  },
  {
    section: 4,
    q: 'Two ships receive a radio pulse from stations $100\\,\\mathrm{km}$ apart with a time difference fixing $|r_1 - r_2| = 60\\,\\mathrm{km}$. (a) What curve is the ship line of position? (b) Find $a$ and $c$ for it.',
    maxScore: 10,
    steps: [
      'Recognize the constant-difference locus.',
      'Read $2a$ and $2c$ from the data.',
      'Solve for $a$, $c$.'
    ],
    components: ['Correct curve name', 'Correct $a$', 'Correct $c$'],
    criteria: [
      'Hyperbola branch (4 pts)',
      '$a = 30\\,\\mathrm{km}$ (3 pts)',
      '$c = 50\\,\\mathrm{km}$ (3 pts)'
    ],
    solution: 'Constant $|r_1 - r_2|$ defines a hyperbola (one branch, nearer the first station). Here $2a = 60\\,\\mathrm{km}$ so $a = 30\\,\\mathrm{km}$, and the stations are the foci with $2c = 100\\,\\mathrm{km}$ so $c = 50\\,\\mathrm{km}$.'
  },
  {
    section: 5,
    q: 'An ellipse has $a = 20$ and $b = 12$. (a) Find $c$. (b) Find $e$. (c) A second ellipse has the same $a$ but $e = 0.9$: find its $b$.',
    maxScore: 10,
    steps: [
      'Use $c^2 = a^2 - b^2$.',
      'Compute $e = c/a$.',
      'Invert $e^2 = 1 - b^2/a^2$.'
    ],
    components: ['Correct $c$', 'Correct $e$', 'Correct second $b$'],
    criteria: [
      '$c = 16$ (3 pts)',
      '$e = 0.8$ (3 pts)',
      '$b = 8.72$ (4 pts)'
    ],
    solution: 'First: $c = \\sqrt{400-144} = 16$ and $e = 16/20 = 0.8$. Second: $b = 20\\sqrt{1-0.81} = 20\\sqrt{0.19} = 8.72$. Higher eccentricity with the same $a$ squeezes $b$ down.'
  },
  {
    section: 5,
    q: 'Order these by eccentricity and name each conic: Earth orbit ($e = 0.017$), Halley ($e = 0.967$), a parabola, Comet West ($e = 1.0007$).',
    maxScore: 10,
    steps: [
      'Recall $e$ of a parabola.',
      'Sort the four values.',
      'Name each type.'
    ],
    components: ['Correct parabola $e$', 'Correct order', 'Correct names'],
    criteria: [
      'Parabola $e = 1$ (2 pts)',
      'Order $0.017 < 0.967 < 1 < 1.0007$ (4 pts)',
      'Ellipse, ellipse, parabola, hyperbola (4 pts)'
    ],
    solution: 'A parabola has $e = 1$. Sorted: Earth $0.017$ (ellipse), Halley $0.967$ (ellipse), parabola $1$, Comet West $1.0007$ (hyperbola). Values below $1$ are bound ellipses; above $1$ is an unbound hyperbola.'
  },
  {
    section: 5,
    q: 'A point $P$ is $9.0$ from focus $F$ and $6.0$ from directrix $d$. (a) Find the conic eccentricity. (b) Name the conic. (c) If $P$ moves so both distances double, what happens to $e$?',
    maxScore: 10,
    steps: [
      'Apply $e = PF/Pd$.',
      'Classify by $e$.',
      'Consider the ratio under scaling.'
    ],
    components: ['Correct $e$', 'Correct name', 'Correct scaling verdict'],
    criteria: [
      '$e = 1.5$ (4 pts)',
      'Hyperbola (3 pts)',
      '$e$ unchanged; it is a ratio (3 pts)'
    ],
    solution: 'Eccentricity is $e = 9/6 = 1.5$, so the conic is a hyperbola. Doubling both distances leaves the ratio $18/12 = 1.5$ unchanged: eccentricity is scale-free.'
  },
  {
    section: 6,
    q: 'Complete the square in $x^2 - 8x + y^2 + 2y + 8 = 0$ to find the center and radius, showing each step.',
    maxScore: 10,
    steps: [
      'Group and complete $x$-terms.',
      'Group and complete $y$-terms.',
      'Read off center and radius.'
    ],
    components: ['Correct $x$ completion', 'Correct $y$ completion', 'Correct center and radius'],
    criteria: [
      '$(x-4)^2$ with $+16$ (3 pts)',
      '$(y+1)^2$ with $+1$ (3 pts)',
      'Center $(4,-1)$, $r = 3$ (4 pts)'
    ],
    solution: 'Grouping: $(x^2-8x+16) + (y^2+2y+1) = -8+16+1 = 9$. So $(x-4)^2 + (y+1)^2 = 9$: center $(4,-1)$, radius $3$.'
  },
  {
    section: 6,
    q: 'An ellipse centered at $(3, -2)$ has $a = 5$ (horizontal) and $b = 3$. (a) Write its equation. (b) Give its vertices and foci.',
    maxScore: 10,
    steps: [
      'Shift the standard equation.',
      'Add $\\pm a$ horizontally for vertices.',
      'Add $\\pm c$ with $c = 4$.'
    ],
    components: ['Correct equation', 'Correct vertices', 'Correct foci'],
    criteria: [
      'Equation $(x-3)^2/25 + (y+2)^2/9 = 1$ (4 pts)',
      'Vertices $(8,-2)$, $(-2,-2)$ (3 pts)',
      'Foci $(7,-2)$, $(-1,-2)$ (3 pts)'
    ],
    solution: 'The equation is $(x-3)^2/25 + (y+2)^2/9 = 1$. Vertices: $(3\\pm 5, -2) = (8,-2), (-2,-2)$. With $c = \\sqrt{25-9} = 4$, foci $(3\\pm 4, -2) = (7,-2), (-1,-2)$.'
  },
  {
    section: 6,
    q: 'Show that $(x-2)^2 + (y+1)^2 = -4$ has no real graph, and contrast with $(x-2)^2 + (y+1)^2 = 0$.',
    maxScore: 10,
    steps: [
      'Note squares are non-negative.',
      'Conclude the sum cannot be $-4$.',
      'Identify the zero case as a point.'
    ],
    components: ['Correct non-negativity', 'Correct empty verdict', 'Correct point contrast'],
    criteria: [
      'Squares $\\ge 0$ argument (4 pts)',
      'Empty real graph (3 pts)',
      'Zero case is the point $(2,-1)$ (3 pts)'
    ],
    solution: 'Real squares are $\\ge 0$, so their sum is $\\ge 0$ and can never equal $-4$: the graph is empty. With $0$ on the right, both squares must vanish, giving the single point $(2,-1)$.'
  },
  {
    section: 7,
    q: 'Classify each equation with the discriminant $B^2 - 4AC$: (a) $4x^2 + 9y^2 = 36$, (b) $x^2 - 4y^2 = 8$, (c) $x^2 - 6x - y + 5 = 0$.',
    maxScore: 10,
    steps: [
      'Compute $B^2 - 4AC$ for each.',
      'Apply the sign rules.',
      'Name each conic.'
    ],
    components: ['Correct discriminants', 'Correct rule use', 'Correct names'],
    criteria: [
      'Discriminants $-144$, $16$, $0$ (4 pts)',
      'Sign rules applied (3 pts)',
      'Ellipse, hyperbola, parabola (3 pts)'
    ],
    solution: '(a) $0 - 4(4)(9) = -144 < 0$: ellipse. (b) $0 - 4(1)(-4) = 16 > 0$: hyperbola. (c) $A = 1$, $B = 0$, $C = 0$ gives $0$: parabola. The $x$-terms and constants never affect the discriminant.'
  },
  {
    section: 7,
    q: 'Factor $4x^2 - 25y^2 = 0$ into lines, and explain why its discriminant still signals a hyperbola.',
    maxScore: 10,
    steps: [
      'Take square roots of both sides.',
      'Write the two line equations.',
      'Connect factors to degenerate hyperbola.'
    ],
    components: ['Correct factoring', 'Correct lines', 'Correct discriminant link'],
    criteria: [
      'Factoring $(2x-5y)(2x+5y) = 0$ (4 pts)',
      'Lines $y = \\pm 0.4x$ (3 pts)',
      'Positive discriminant, zero determinant (3 pts)'
    ],
    solution: 'Taking roots: $2x = \\pm 5y$, so $y = \\pm 0.4x$: two lines through the origin. The discriminant is $0 - 4(4)(-25) = 400 > 0$ (hyperbola-type), but the $3\\times 3$ determinant vanishes, marking it as the degenerate case.'
  },
  {
    section: 7,
    q: 'The equation $x^2 + xy + y^2 = 3$ has a rotated graph. (a) Find the rotation angle removing $xy$. (b) Classify the conic.',
    maxScore: 10,
    steps: [
      'Use $\\cot 2\\theta = (A-C)/B$.',
      'Note $A = C$ for the angle.',
      'Evaluate the discriminant.'
    ],
    components: ['Correct angle equation', 'Correct angle', 'Correct classification'],
    criteria: [
      '$\\cot 2\\theta = 0$ (3 pts)',
      'Angle $45^{\\circ}$ (4 pts)',
      'Ellipse (discriminant $-3$) (3 pts)'
    ],
    solution: 'With $A = C = 1$ and $B = 1$, $\\cot 2\\theta = 0$, so $2\\theta = 90^{\\circ}$ and $\\theta = 45^{\\circ}$. The discriminant is $1 - 4 = -3 < 0$: an ellipse, rotated $45^{\\circ}$.'
  },
  {
    section: 8,
    q: 'A dish antenna is $10\\,\\mathrm{m}$ wide and $2.5\\,\\mathrm{m}$ deep. (a) Find $p = D^2/(16d)$. (b) Where is the receiver? (c) Explain why all collected signals arrive in phase.',
    maxScore: 10,
    steps: [
      'Substitute into the dish formula.',
      'Place the receiver at the focus.',
      'Use the equal-path property.'
    ],
    components: ['Correct $p$', 'Correct receiver spot', 'Correct phase explanation'],
    criteria: [
      '$p = 2.5\\,\\mathrm{m}$ (4 pts)',
      'Receiver $2.5\\,\\mathrm{m}$ above the vertex (3 pts)',
      'Equal path lengths focus in phase (3 pts)'
    ],
    solution: 'Here $p = 100/(16\\times 2.5) = 2.5\\,\\mathrm{m}$, so the receiver sits $2.5\\,\\mathrm{m}$ above the vertex at the focus. Every axial ray reflects through the focus with the same total path length, so signals arrive in phase and add up.'
  },
  {
    section: 8,
    q: 'Mars orbits with $a = 1.52\\,\\mathrm{AU}$ and $e = 0.093$. (a) Find its period in years. (b) Find its perihelion and aphelion distances.',
    maxScore: 10,
    steps: [
      'Apply $T^2 = a^3$.',
      'Compute $q = a(1-e)$.',
      'Compute $Q = a(1+e)$.'
    ],
    components: ['Correct period', 'Correct perihelion', 'Correct aphelion'],
    criteria: [
      '$T = 1.87$ years (4 pts)',
      '$q = 1.38\\,\\mathrm{AU}$ (3 pts)',
      '$Q = 1.66\\,\\mathrm{AU}$ (3 pts)'
    ],
    solution: 'Period: $T = 1.52^{1.5} = 1.87$ years. Perihelion $q = 1.52(1-0.093) = 1.38\\,\\mathrm{AU}$ and aphelion $Q = 1.52(1+0.093) = 1.66\\,\\mathrm{AU}$.'
  },
  {
    section: 8,
    q: 'A satellite moves from a circular orbit of radius $7000\\,\\mathrm{km}$ to one of $42000\\,\\mathrm{km}$ by a Hohmann transfer. (a) What is the transfer ellipse semi-major axis? (b) What shape is each burn arc?',
    maxScore: 10,
    steps: [
      'Average the two radii for $a_t$.',
      'Identify the half-ellipse arcs.',
      'State the burn directions.'
    ],
    components: ['Correct transfer $a$', 'Correct arc shapes', 'Correct burn logic'],
    criteria: [
      '$a_t = 24500\\,\\mathrm{km}$ (4 pts)',
      'Two half-ellipse arcs (3 pts)',
      'Prograde burns at perigee and apogee (3 pts)'
    ],
    solution: 'The transfer ellipse touches both circles, so $a_t = (7000+42000)/2 = 24500\\,\\mathrm{km}$. The craft flies half this ellipse outward, then a second prograde burn at apogee circularizes: both burns raise energy at the apsides.'
  }
);
window.QUIZ_EXTRA = window.QUIZ_EXTRA || [];
window.QUIZ_EXTRA.push(
{"section":1,"d":1,"t":"mc","q":"A plane perpendicular to the axis cuts one nappe of a double cone, away from the vertex. The section is a:","o":["Circle","Ellipse","Parabola","Hyperbola"],"a":0},
{"section":1,"d":2,"t":"mc","q":"A plane parallel to one generator of the cone cuts a single nappe. The curve obtained is a:","o":["Ellipse","Parabola","Hyperbola","Circle"],"a":1},
{"section":1,"d":3,"t":"mc","q":"When the cutting-plane angle equals the generator angle, e = cos(beta)/cos(beta) equals what number?","a":2,"o":["0","2","1","1/2"]},
{"section":1,"d":4,"t":"mc","q":"As a cutting plane tilts away from perpendicular toward parallel with a generator, the elliptical section becomes:","o":["More circular","A single point","A pair of lines","More elongated"],"a":3},
{"section":1,"d":5,"t":"sa","q":"A plane through the vertex parallel to a generator meets the double cone in how many distinct straight lines?","a":1},
{"section":2,"d":1,"t":"mc","q":"The directrix of the parabola $x^2 = 12y$ is the line:","o":["$y = -3$","$y = 3$","$x = -3$","$y = 0$"],"a":0},
{"section":2,"d":2,"t":"mc","q":"The focus of the parabola $y^2 = 8x$ is:","o":["$(0, 2)$","$(2, 0)$","$(-2, 0)$","$(0, -2)$"],"a":1},
{"section":2,"d":3,"t":"sa","q":"For the parabola $x^2 = 20y$, the focal parameter $p$ equals what number?","a":5},
{"section":2,"d":4,"t":"ms","q":"Which points lie on the parabola $y^2 = 12x$? Select all that apply.","o":["$(3, 6)$","$(6, 3)$","$(12, 12)$","$(0, 0)$","$(1, 2)$"],"a":[0,2,3]},
{"section":2,"d":5,"t":"sa","q":"The parabola $x^2 = 4ay$ passes through $(4, 8)$. What is the value of $a$?","a":0.5},
{"section":3,"d":1,"t":"mc","q":"The foci of the ellipse $x^2/36 + y^2/20 = 1$ are:","o":["$(\\pm 6, 0)$","$(0, \\pm 4)$","$(\\pm 4, 0)$","$(\\pm \\sqrt{56}, 0)$"],"a":2},
{"section":3,"d":2,"t":"mc","q":"On an ellipse the sum of the distances from any point to the two foci is the constant $2a$. If $a = 7$, that constant sum is:","o":["$7$","$21$","$49$","$14$"],"a":3},
{"section":3,"d":3,"t":"mc","q":"For the ellipse $x^2/49 + y^2/24 = 1$, what is $c$?","a":0,"o":["5","3","4","6"]},
{"section":3,"d":4,"t":"mc","q":"The eccentricity of the ellipse $x^2/25 + y^2/9 = 1$ is:","o":["$0.6$","$0.8$","$0.36$","$1.25$"],"a":1},
{"section":3,"d":5,"t":"sa","q":"An ellipse has semi-major axis $a = 10$ and eccentricity $e = 0.6$. How far apart are its two foci, in the same length units?","a":12},
{"section":4,"d":1,"t":"mc","q":"The asymptotes of the hyperbola $x^2/9 - y^2/16 = 1$ are:","o":["$y = \\pm (3/4)x$","$y = \\pm 3x$","$y = \\pm (4/3)x$","$y = \\pm (16/9)x$"],"a":2},
{"section":4,"d":2,"t":"mc","q":"For $x^2/9 - y^2/16 = 1$, the length of the conjugate axis $2b$ is:","o":["$6$","$12$","$16$","$8$"],"a":3},
{"section":4,"d":3,"t":"sa","q":"For the hyperbola $x^2/16 - y^2/9 = 1$, how far apart are the two foci?","a":10},
{"section":4,"d":4,"t":"ms","q":"Which points lie on the hyperbola $x^2/4 - y^2 = 1$? Select all that apply.","o":["$(2, 0)$","$(0, 2)$","$(-2, 0)$","$(3, 2)$","$(0, 0)$"],"a":[0,2]},
{"section":4,"d":5,"t":"sa","q":"A hyperbola has $a = 3$ and eccentricity $e = 2$. What is $c = ae$?","a":6},
{"section":5,"d":1,"t":"mc","q":"Doubling both $a$ and $c$ of an ellipse (same shape, twice the size) leaves its eccentricity:","o":["Unchanged","Doubled","Halved","Reduced to zero"],"a":0},
{"section":5,"d":2,"t":"mc","q":"An elliptical orbit has $a = 2$ AU and $e = 0.5$. Its aphelion distance $a(1+e)$ is:","o":["$1$ AU","$3$ AU","$4$ AU","$0.5$ AU"],"a":1},
{"section":5,"d":3,"t":"sa","q":"An orbit has $a = 8$ and $e = 0.75$. What is its perihelion distance $a(1-e)$?","a":2},
{"section":5,"d":4,"t":"ms","q":"Which statements about eccentricity near $1$ are correct? Select all that apply.","o":["An ellipse with $e$ close to $1$ is highly elongated","A circle has $e = 0$","Any conic with $e$ close to $1$ must be a hyperbola","Perihelion $a(1-e)$ shrinks toward zero as $e$ approaches $1$ for fixed $a$"],"a":[0,1,3]},
{"section":5,"d":5,"t":"sa","q":"An orbit has $a = 4$ AU and eccentricity $e = 0.5$. What is its aphelion distance in AU?","a":6},
{"section":6,"d":1,"t":"mc","q":"For the circle $x^2 + y^2 + Dx + Ey + F = 0$, the center is:","o":["$(D/2, E/2)$","$(-D, -E)$","$(-D/2, -E/2)$","$(0, 0)$"],"a":2},
{"section":6,"d":2,"t":"mc","q":"The radius of the circle $x^2 + y^2 - 6x + 4y = 12$ is:","o":["$25$","$4$","$12$","$5$"],"a":3},
{"section":6,"d":3,"t":"mc","q":"The circle $(x+3)^2 + (y-1)^2 = 49$ has what center $x$-coordinate?","a":0,"o":["-3","3","1","-1"]},
{"section":6,"d":4,"t":"mc","q":"The parabola $(y-2)^2 = 8(x+1)$ opens toward:","o":["The left","The right","Upward","Downward"],"a":1},
{"section":6,"d":5,"t":"sa","q":"The ellipse $(x-2)^2/25 + (y+3)^2/9 = 1$ has what center $y$-coordinate?","a":-3},
{"section":7,"d":1,"t":"mc","q":"For a non-degenerate conic $Ax^2 + Bxy + Cy^2 + Dx + Ey + F = 0$ with $B^2 - 4AC > 0$, the curve is a:","o":["Ellipse","Parabola","Hyperbola","Circle"],"a":2},
{"section":7,"d":2,"t":"mc","q":"Rotating the coordinate axes can remove the $xy$ term from a general conic equation:","o":["Never","Only for circles","Only when $B = 0$ already","Always, for a suitable rotation angle"],"a":3},
{"section":7,"d":3,"t":"sa","q":"With $A = 5$, $B = 2$ and $C = 5$, what is the discriminant $B^2 - 4AC$?","a":-96},
{"section":7,"d":4,"t":"mc","q":"Completing the square in $2x^2 + 2y^2 - 4x + 6y = 10$ shows the center at:","o":["$(1, -3/2)$","$(-1, 3/2)$","$(2, -3)$","$(-2, 3)$"],"a":0},
{"section":7,"d":5,"t":"ms","q":"Which statements about conic classification by $B^2 - 4AC$ are correct? Select all that apply.","o":["$B^2 - 4AC < 0$ indicates ellipse type","$B^2 - 4AC = 0$ indicates parabola type","$B^2 - 4AC > 0$ indicates hyperbola type","The discriminant alone always rules out degenerate cases","A circle has $A = C \\ne 0$ with $B = 0$"],"a":[0,1,2,4]},
{"section":8,"d":1,"t":"mc","q":"In an ellipsoidal whispering room, a sound made at one focus is reflected by the wall to:","o":["The ceiling center only","The other focus","Everywhere uniformly","Straight back to the source"],"a":1},
{"section":8,"d":2,"t":"mc","q":"A paraboloid dish follows $y = x^2/(4f)$ with focal length $f = 1$ m. At rim radius $x = 2$ m, the depth from vertex to rim is:","o":["$2$ m","$4$ m","$1$ m","$0.5$ m"],"a":2},
{"section":8,"d":3,"t":"sa","q":"A parabolic reflector follows $y = x^2/8$. How deep is it at $x = 4$, in the same units?","a":2},
{"section":8,"d":4,"t":"mc","q":"A planet with semi-major axis $a = 4$ AU has period $T = a^{1.5} = 8$ years. A planet with $a = 9$ AU would have period:","o":["$18$ years","$9$ years","$81$ years","$27$ years"],"a":3},
{"section":8,"d":5,"t":"sa","q":"A comet has semi-major axis $a = 16$ AU. Using $T = a^{1.5}$ in years, what is its period in years?","a":64}
);
