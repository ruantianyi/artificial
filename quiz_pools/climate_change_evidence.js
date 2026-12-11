window.QUIZ_EXTRA = window.QUIZ_EXTRA || [];
window.QUIZ_EXTRA.push(
  { section: 1, d: 1, t: 'mc', q: 'Energy from the Sun arrives at Earth mainly as:', o: ['Infrared heat', 'Visible and shortwave radiation', 'Ultraviolet only', 'Radio waves'], a: 1 },
  { section: 1, d: 1, t: 'mc', q: 'Earth radiates energy back to space mainly as:', o: ['Infrared (longwave) radiation', 'X-rays', 'Sound', 'Visible light'], a: 0 },
  { section: 1, d: 1, t: 'mc', q: 'Greenhouse gases warm the surface mainly by absorbing:', o: ['Solar wind', 'Ocean currents', 'Incoming visible light', 'Outgoing infrared radiation'], a: 3 },
  { section: 1, d: 1, t: 'mc', q: 'Planetary albedo is defined as the fraction of sunlight that is:', o: ['Stored', 'Absorbed', 'Reflected', 'Refracted'], a: 2 },
  { section: 1, d: 1, t: 'sa', q: 'Earth observed surface temperature is $288$ K and its effective temperature is $255$ K. How many kelvin warmer is the surface?', a: 33 },
  { section: 1, d: 1, t: 'sa', q: 'Total solar irradiance is $1361$ W/m2 spread over the globe (divide by $4$). What is the global-mean incoming flux in W/m2?', a: 340 },
  { section: 1, d: 1, t: 'sa', q: 'What one-word name is given to the fraction of sunlight a planet reflects?', a: ['albedo'] },
  { section: 1, d: 2, t: 'mc', q: 'A surface emitting $390$ W/m2 ($F = \\sigma T^4$) has temperature nearest:', o: ['303 K', '255 K', '288 K', '273 K'], a: 2 },
  { section: 1, d: 2, t: 'mc', q: 'With albedo $0.30$, the fraction of incoming sunlight absorbed is:', o: ['0.30', '0.70', '1.00', '0.15'], a: 1 },
  { section: 1, d: 2, t: 'mc', q: 'Doubling atmospheric $CO_2$ adds a radiative forcing of about:', o: ['3.7 W/m2', '10 W/m2', '0.1 W/m2', '1.0 W/m2'], a: 0 },
  { section: 1, d: 2, t: 'mc', q: 'Quadrupling $CO_2$ (280 to 1120 ppm) adds a forcing of about:', o: ['14.8 W/m2', '1.85 W/m2', '3.7 W/m2', '7.4 W/m2'], a: 3 },
  { section: 1, d: 2, t: 'sa', q: 'Global-mean incoming sunlight is $340$ W/m2 with albedo $0.30$. What is the absorbed flux in W/m2?', a: 238 },
  { section: 1, d: 2, t: 'sa', q: 'A blackbody at $255$ K emits $F = \\sigma T^4$ with $\\sigma = 5.67\\times 10^{-8}$. What is $F$ in W/m2?', a: 240 },
  { section: 1, d: 2, t: 'sa', q: 'With TSI $1361$ W/m2 and albedo $0.30$, what is the reflected flux in W/m2 averaged over the globe?', a: 102 },
  { section: 1, d: 3, t: 'mc', q: 'The Moon suffers extreme day-night temperature swings mainly because it has:', o: ['Dark soil', 'No iron core', 'Slow rotation only', 'No atmosphere or greenhouse effect'], a: 3 },
  { section: 1, d: 3, t: 'mc', q: 'Venus surface is $460^{\\circ}$C mainly because of:', o: ['A fast spin', 'Being closer to the Sun only', 'A massive $CO_2$ greenhouse effect', 'Volcanoes'], a: 2 },
  { section: 1, d: 3, t: 'mc', q: 'Mars has only a weak greenhouse effect mainly because its atmosphere is:', o: ['Too hot', 'Very thin', 'Pure oxygen', 'Too cloudy'], a: 1 },
  { section: 1, d: 3, t: 'mc', q: 'If 280 to 560 ppm adds $3.7$ W/m2, then 560 to 1120 ppm adds:', o: ['Another 3.7 W/m2', '1.85 W/m2', 'Nothing', '7.4 W/m2'], a: 0 },
  { section: 1, d: 3, t: 'sa', q: 'Use $dF = 5.35\\ln(C/C_0)$ with $C = 400$ ppm and $C_0 = 280$ ppm. What is the forcing in W/m2? Give two decimals.', a: 1.91 },
  { section: 1, d: 3, t: 'sa', q: 'With climate sensitivity parameter $\\lambda = 0.80$ K per W/m2 and forcing $2.0$ W/m2, what is the warming in degrees C?', a: 1.6 },
  { section: 1, d: 3, t: 'sa', q: 'With no-feedback response $0.31$ K per W/m2 and forcing $2.0$ W/m2, what is the warming in degrees C? Give two decimals.', a: 0.62 },
  { section: 1, d: 4, t: 'mc', q: '$CO_2$ forcing grows logarithmically (not linearly) mainly because its absorption bands:', o: ['Saturate at line centers', 'Move to visible', 'Disappear at night', 'Vanish'], a: 0 },
  { section: 1, d: 4, t: 'mc', q: 'Water vapor and $CO_2$ absorption bands partly overlap, which means their combined forcing is:', o: ['Zero', 'Doubled', 'Exactly additive', 'Slightly less than the sum'], a: 3 },
  { section: 1, d: 4, t: 'mc', q: 'Adding greenhouse gases raises the effective emission height to a:', o: ['Ground level', 'Warmer level', 'Colder level', 'Fixed level'], a: 2 },
  { section: 1, d: 4, t: 'mc', q: 'The 8-12 micron atmospheric window lets surface infrared:', o: ['Escape directly to space', 'Reflect back down', 'Turn visible', 'Heat the stratosphere'], a: 1 },
  { section: 1, d: 4, t: 'sa', q: 'Each $CO_2$ doubling adds $3.7$ W/m2. What total forcing in W/m2 results from three doublings (280 to 2240 ppm)?', a: 11.1 },
  { section: 1, d: 4, t: 'sa', q: 'What $CO_2$ in ppm gives $1.0$ W/m2 of forcing from $280$ ppm? (Use $C = 280e^{F/5.35}$.)', a: 338 },
  { section: 1, d: 5, t: 'mc', q: 'Transient warming lags equilibrium warming because the ocean:', o: ['Releases $CO_2$', 'Cools the air directly', 'Takes up heat for decades', 'Reflects sunlight'], a: 2 },
  { section: 1, d: 5, t: 'mc', q: 'Different forcings (solar, volcanic, GHG) differ slightly in efficacy per W/m2 because of:', o: ['Their color', 'Where they act vertically and geographically', 'Their age', 'Their names'], a: 1 },
  { section: 1, d: 5, t: 'mc', q: 'Solar output changes since 1750 contribute a forcing of roughly:', o: ['0.05 W/m2', '-1 W/m2', '10 W/m2', '2 W/m2'], a: 0 },
  { section: 1, d: 5, t: 'mc', q: 'Human aerosol pollution contributes a net forcing that is:', o: ['Zero', 'Unknown in sign', 'Strongly positive', 'Negative (cooling)'], a: 3 },
  { section: 1, d: 5, t: 'sa', q: 'Net forcing is $2.2$ W/m2 with $\\lambda = 0.81$ K per W/m2. What committed warming in degrees C? Give two decimals.', a: 1.78 },
  { section: 1, d: 5, t: 'sa', q: 'Committed warming is $1.8$ C but only $1.2$ C is realized. How much warming in C is still unrealized?', a: 0.6 },
  { section: 2, d: 1, t: 'mc', q: 'Warming of the global mean surface since the late 1800s is about:', o: ['1.2 C', '3.0 C', '0.0 C', '0.2 C'], a: 0 },
  { section: 2, d: 1, t: 'mc', q: 'Temperature anomalies are measured against a reference such as:', o: ['Body temperature', 'Boiling point', 'Absolute zero', '1850-1900 or 1951-1980 means'], a: 3 },
  { section: 2, d: 1, t: 'mc', q: 'Observed warming over land compared with over ocean is:', o: ['Reversed', 'Slower', 'Faster', 'Equal'], a: 2 },
  { section: 2, d: 1, t: 'mc', q: 'The fastest-warming large region on Earth is:', o: ['The tropics', 'The Arctic', 'Antarctica interior', 'The Sahara'], a: 1 },
  { section: 2, d: 1, t: 'sa', q: 'Two equal-area hemispheres have anomalies of $+1.6$ C and $+1.0$ C. What is the global mean anomaly in degrees C?', a: 1.3 },
  { section: 2, d: 1, t: 'sa', q: 'Warming of $1.2$ C equals how many degrees F? Give one decimal.', a: 2.2 },
  { section: 2, d: 1, t: 'sa', q: 'What four-letter acronym names the global mean surface temperature?', a: ['GMST', 'global mean surface temperature'] },
  { section: 2, d: 2, t: 'mc', q: 'The urban heat-island effect on the global record is handled by:', o: ['Ignoring cities', 'Detecting and adjusting urban stations', 'Deleting all land data', 'Warming rural data'], a: 1 },
  { section: 2, d: 2, t: 'mc', q: 'Ship intake versus bucket SST measurements required:', o: ['Bias adjustments between methods', 'Deleting ship data', 'Cooling buoys', 'No action'], a: 0 },
  { section: 2, d: 2, t: 'mc', q: 'Satellite microwave (MSU/AMSU) records measure mainly:', o: ['Ocean depth', 'Rainfall', 'Surface skin exactly', 'Bulk troposphere temperature'], a: 3 },
  { section: 2, d: 2, t: 'mc', q: 'The Berkeley Earth project confirmed the warming record by:', o: ['Deleting outliers only', 'Using models only', 'An independent analysis of station data', 'Guessing'], a: 2 },
  { section: 2, d: 2, t: 'sa', q: 'Three equal regions have anomalies $+0.9$, $+1.1$ and $+1.3$ C. What is the mean anomaly in degrees C?', a: 1.1 },
  { section: 2, d: 2, t: 'sa', q: 'Warming runs $0.20$ C per decade from 1970 to 2020 (5 decades). How much warming in C?', a: 1 },
  { section: 2, d: 2, t: 'sa', q: 'Warming totals $1.2$ C over $150$ years. What is that per decade in C? Give two decimals.', a: 0.08 },
  { section: 2, d: 3, t: 'mc', q: 'The slower surface warming around 1998-2012 is best explained by:', o: ['An ice age', 'CO2 stopping', 'Ocean heat uptake plus natural variability', 'Broken thermometers'], a: 2 },
  { section: 2, d: 3, t: 'mc', q: 'El Nino years (2016, 2024) spike warm mainly because the Pacific:', o: ['Cools', 'Releases stored heat to the air', 'Freezes', 'Stops currents'], a: 1 },
  { section: 2, d: 3, t: 'mc', q: 'The Pinatubo eruption cooled the globe about $0.5$ C for a few years by adding:', o: ['Reflective sulfate aerosols', 'Ash heat', 'Ozone', 'CO2'], a: 0 },
  { section: 2, d: 3, t: 'mc', q: 'Sparse Arctic stations once biased the global mean low; fixing coverage:', o: ['Changed nothing', 'Deleted the Arctic', 'Cooled the record', 'Raised recent warming slightly'], a: 3 },
  { section: 2, d: 3, t: 'sa', q: 'Warming runs $0.18$ C per decade for $3$ decades. How much warming in C? Give two decimals.', a: 0.54 },
  { section: 2, d: 3, t: 'sa', q: 'Land (30% of area) warms $1.8$ C and ocean (70%) warms $0.90$ C. What is the global mean in C? Give two decimals.', a: 1.17 },
  { section: 2, d: 3, t: 'sa', q: 'The Arctic warms $4$ times the global $1.2$ C mean. How much Arctic warming in C?', a: 4.8 },
  { section: 2, d: 4, t: 'mc', q: 'Homogenization of station records corrects for:', o: ['Seasons', 'Latitude', 'Real warming', 'Moves, instrument and shelter changes'], a: 3 },
  { section: 2, d: 4, t: 'mc', q: 'Surface, satellite, and ocean-heat records together:', o: ['Are all models', 'Contradict each other', 'Cross-check the same warming', 'Measure different planets'], a: 2 },
  { section: 2, d: 4, t: 'mc', q: 'Most excess heat of recent decades is found in:', o: ['The air', 'The deep ocean', 'The Moon', 'Rooftops'], a: 1 },
  { section: 2, d: 4, t: 'mc', q: 'Earth current energy imbalance is about:', o: ['0.9 W/m2', '0.09 W/m2', '90 W/m2', '9 W/m2'], a: 0 },
  { section: 2, d: 4, t: 'sa', q: 'An imbalance of $0.90$ W/m2 over Earth area $5.1\\times 10^{14}$ m2 traps how much power in units of $10^{14}$ W?', a: 4.6 },
  { section: 2, d: 4, t: 'sa', q: 'That $4.6\\times 10^{14}$ W equals how many Hiroshima bombs ($6.3\\times 10^{13}$ J) per second? Give one decimal.', a: 7.3 },
  { section: 2, d: 5, t: 'mc', q: 'Attribution of single extreme events uses:', o: ['Guessing', 'Model ensembles with and without warming', 'One thermometer', 'Folklore'], a: 1 },
  { section: 2, d: 5, t: 'mc', q: 'Fraction of attributable risk (FAR) near $1$ means the event was:', o: ['Almost entirely made more likely by warming', 'Impossible', 'Unchanged', 'Natural'], a: 0 },
  { section: 2, d: 5, t: 'mc', q: 'Detection-and-attribution studies use optimal fingerprinting to:', o: ['Detect lies', 'Print maps', 'Take fingerprints', 'Separate forced change from noise'], a: 3 },
  { section: 2, d: 5, t: 'mc', q: 'The 1850-1900 preindustrial baseline is uncertain by roughly:', o: ['Nothing', '1 C', '0.1 C', '5 C'], a: 2 },
  { section: 2, d: 5, t: 'sa', q: 'Warming is $1.2$ C rising $0.20$ C per decade. In how many years is $1.5$ C reached?', a: 15 },
  { section: 2, d: 5, t: 'sa', q: 'At the same rate, in how many years from $1.2$ C is $2.0$ C reached?', a: 40 },
  { section: 3, d: 1, t: 'mc', q: 'The longest continuous Antarctic ice cores reach back about:', o: ['80 million years', '800 years', '8,000 years', '800,000 years'], a: 3 },
  { section: 3, d: 1, t: 'mc', q: 'Famous deep cores (Vostok, Dome C) were drilled in:', o: ['The Alps', 'Greenland', 'Antarctica', 'Alaska'], a: 2 },
  { section: 3, d: 1, t: 'mc', q: 'Annual ice layers can be counted somewhat like:', o: ['Tree rings', 'Tides', 'Sunspots', 'Traffic'], a: 1 },
  { section: 3, d: 1, t: 'mc', q: 'Over glacial cycles, $CO_2$ swung roughly between:', o: ['180 and 300 ppm', '300 and 500 ppm', '400 and 800 ppm', '100 and 150 ppm'], a: 0 },
  { section: 3, d: 1, t: 'sa', q: 'Glacial-maximum $CO_2$ sat $100$ ppm below the $280$ ppm interglacial level. What was it in ppm?', a: 180 },
  { section: 3, d: 1, t: 'sa', q: 'An $800,000$-year record with $100,000$-year glacial cycles holds about how many cycles?', a: 8 },
  { section: 3, d: 1, t: 'sa', q: 'Which element isotopes (in water) form the ice-core thermometer? Answer with the element.', a: ['oxygen'] },
  { section: 3, d: 2, t: 'mc', q: 'More negative ice $\\delta^{18}O$ values indicate formation in:', o: ['Colder air', 'Wetter air', 'Windier air', 'Warmer air'], a: 0 },
  { section: 3, d: 2, t: 'mc', q: 'Deuterium excess in ice mainly records conditions at the:', o: ['Ocean floor', 'Lab', 'Drill site', 'Moisture source region'], a: 3 },
  { section: 3, d: 2, t: 'mc', q: 'Dusty ice layers indicate past atmospheres that were:', o: ['Empty', 'Calm and wet', 'Windy and arid', 'Warm and still'], a: 2 },
  { section: 3, d: 2, t: 'mc', q: 'Methane in ice cores swung roughly between:', o: ['100 and 200 ppb', '400 and 700 ppb', '1000 and 2000 ppb', '0 and 50 ppb'], a: 1 },
  { section: 3, d: 2, t: 'sa', q: 'An ice sample has isotope ratio $0.00194$ against a standard of $0.00200$. What is the depletion $\\delta^{18}O$ magnitude in per mil?', a: 30 },
  { section: 3, d: 2, t: 'sa', q: 'An ice sample has isotope ratio $0.00202$ against a standard of $0.00200$. What is $\\delta^{18}O$ in per mil?', a: 10 },
  { section: 3, d: 2, t: 'sa', q: 'An $800,000$-year record spans $3000$ m of ice. What is the mean years per meter of ice?', a: 267 },
  { section: 3, d: 3, t: 'mc', q: 'At glacial terminations, Antarctic temperature leads $CO_2$ by roughly:', o: ['8000 years', '800 years', '8 years', '0 years'], a: 1 },
  { section: 3, d: 3, t: 'mc', q: 'Milankovitch orbital wiggles trigger ice ages while $CO_2$ acts as:', o: ['An amplifier (feedback)', 'A coincidence', 'A coolant', 'A brake'], a: 0 },
  { section: 3, d: 3, t: 'mc', q: 'The $CO_2$ lag behind temperature at terminations shows $CO_2$ is:', o: ['Cooling', 'Constant', 'Irrelevant', 'A feedback then, a forcing now'], a: 3 },
  { section: 3, d: 3, t: 'mc', q: 'Nitrous oxide in ice cores tracks mainly:', o: ['Meteors', 'Volcanoes', 'Soils and agriculture', 'Lightning'], a: 2 },
  { section: 3, d: 3, t: 'sa', q: '$CO_2$ falls $280$ to $180$ ppm. What is the forcing magnitude in W/m2? (Use $dF = 5.35\\ln(C/C_0)$.) Give two decimals.', a: 2.36 },
  { section: 3, d: 3, t: 'sa', q: 'Ice $\\delta^{18}O$ drops $3$ per mil with slope $0.33$ per mil per C. What is the cooling magnitude in C?', a: 9 },
  { section: 3, d: 3, t: 'sa', q: '$CO_2$ rises $200$ to $280$ ppm. What is the forcing in W/m2? (Use $dF = 5.35\\ln(C/C_0)$.) Give two decimals.', a: 1.8 },
  { section: 3, d: 4, t: 'mc', q: 'Gas bubbles in ice are younger than the surrounding ice because air mixes in the:', o: ['Lab', 'Ocean', 'Firn', 'Bedrock'], a: 2 },
  { section: 3, d: 4, t: 'mc', q: 'Firn is best described as:', o: ['Solid ice', 'Compacting snow', 'Meltwater', 'Rock flour'], a: 1 },
  { section: 3, d: 4, t: 'mc', q: 'Melt layers in a core complicate dating because they:', o: ['Merge annual bands', 'Cool the ice', 'Add bubbles', 'Add years'], a: 0 },
  { section: 3, d: 4, t: 'mc', q: 'Volcanic ash (tephra) layers help dating as:', o: ['Fuel', 'Insulation', 'Noise', 'Tie points between cores'], a: 3 },
  { section: 3, d: 4, t: 'sa', q: 'Snow accumulates $3.0$ cm/yr and pores close at $100$ m depth. How old in years is the trapped air?', a: 3333 },
  { section: 3, d: 4, t: 'sa', q: 'An ice sample has $\\delta D = -70$ and $\\delta^{18}O = -10$ per mil. What is the deuterium excess $d = \\delta D - 8\\delta^{18}O$?', a: 10 },
  { section: 3, d: 5, t: 'mc', q: 'The Beyond-EPICA project aims to drill ice as old as:', o: ['1.5 million years', '10 million years', '1 billion years', '100,000 years'], a: 0 },
  { section: 3, d: 5, t: 'mc', q: 'Blue-ice areas are useful because ancient ice there:', o: ['Is warm', 'Holds no air', 'Melts fast', 'Outcrops at the surface'], a: 3 },
  { section: 3, d: 5, t: 'mc', q: 'Today $CO_2$ above $420$ ppm exceeds any point in the $800,000$-year record by more than:', o: ['1000 ppm', '10 ppm', '100 ppm', '1 ppm'], a: 2 },
  { section: 3, d: 5, t: 'mc', q: 'Methane clathrates matter for climate because they store:', o: ['Water', 'Huge carbon stocks', 'Oxygen', 'Sand'], a: 1 },
  { section: 3, d: 5, t: 'sa', q: 'Today $424$ ppm exceeds the past $800,000$-year maximum of $300$ ppm by how much in ppm?', a: 124 },
  { section: 3, d: 5, t: 'sa', q: 'Glacial $CO_2$ rose $100$ ppm over $5000$ years; modern $CO_2$ rose $100$ ppm in $60$ years. How many times faster is the modern rise?', a: 83 },
  { section: 4, d: 1, t: 'mc', q: 'Charles Keeling famous long-running measurement tracks:', o: ['Ozone', 'Temperature', 'Atmospheric $CO_2$', 'Sea level'], a: 2 },
  { section: 4, d: 1, t: 'mc', q: 'The yearly sawtooth on the Keeling curve is caused by:', o: ['Instrument noise', 'Northern vegetation breathing', 'Volcanoes', 'Tides'], a: 1 },
  { section: 4, d: 1, t: 'mc', q: 'Every year the Keeling curve on average:', o: ['Rises', 'Stays flat', 'Reverses', 'Falls'], a: 0 },
  { section: 4, d: 1, t: 'mc', q: 'The seasonal cycle is dominated by the Northern Hemisphere because it holds more:', o: ['Ice', 'Desert', 'Ocean', 'Land and vegetation'], a: 3 },
  { section: 4, d: 1, t: 'sa', q: '$CO_2$ rose $315.7$ to $424.6$ ppm over the Keeling record. What is the rise in ppm? Give one decimal.', a: 108.9 },
  { section: 4, d: 1, t: 'sa', q: 'What gas does the Keeling curve track? Give the formula.', a: ['CO2', 'carbon dioxide'] },
  { section: 4, d: 1, t: 'sa', q: 'The Keeling record started in $1958$. By $2024$, how many years long is it?', a: 66 },
  { section: 4, d: 2, t: 'mc', q: 'The Keeling curve minimum each year falls around:', o: ['January', 'March', 'May', 'September-October'], a: 3 },
  { section: 4, d: 2, t: 'mc', q: 'The Keeling curve maximum each year falls around:', o: ['July', 'September', 'May', 'December'], a: 2 },
  { section: 4, d: 2, t: 'mc', q: 'Recent $CO_2$ growth averages about:', o: ['0.5 ppm/yr', '2.5 ppm/yr', '10 ppm/yr', '0 ppm/yr'], a: 1 },
  { section: 4, d: 2, t: 'mc', q: 'Atmospheric $CO_2$ in 2024 stood near:', o: ['425 ppm', '280 ppm', '560 ppm', '315 ppm'], a: 0 },
  { section: 4, d: 2, t: 'sa', q: '$CO_2$ grows $2.5$ ppm/yr for $10$ years. How much does it rise in ppm?', a: 25 },
  { section: 4, d: 2, t: 'sa', q: 'One ppm of $CO_2$ equals $7.81$ GtCO2. A $2.5$ ppm rise equals how many GtCO2? Give one decimal.', a: 19.5 },
  { section: 4, d: 2, t: 'sa', q: 'The May maximum is $427$ ppm and the September minimum is $421$ ppm. What is the seasonal amplitude in ppm?', a: 6 },
  { section: 4, d: 3, t: 'mc', q: '$CO_2$ rising $280$ to $424$ ppm is a percent increase of about:', o: ['51%', '24%', '68%', '35%'], a: 0 },
  { section: 4, d: 3, t: 'mc', q: 'The airborne fraction (emissions staying in air) averages about:', o: ['90%', '100%', '10%', '45%'], a: 3 },
  { section: 4, d: 3, t: 'mc', q: 'The rest of emitted $CO_2$ is taken up by:', o: ['Cities', 'Space', 'Ocean and land sinks', 'Volcanoes'], a: 2 },
  { section: 4, d: 3, t: 'mc', q: 'El Nino years show faster $CO_2$ growth mainly because land sinks:', o: ['Strengthen', 'Weaken (heat/drought)', 'Freeze', 'Flood only'], a: 1 },
  { section: 4, d: 3, t: 'sa', q: 'Emissions are $40$ GtCO2 with $45\\%$ airborne. How many ppm does the airborne part add? (Use $7.81$ GtCO2/ppm.) Give one decimal.', a: 2.3 },
  { section: 4, d: 3, t: 'sa', q: 'The ocean sink takes $10$ Gt of $40$ Gt emitted $CO_2$. What percent is that?', a: 25 },
  { section: 4, d: 3, t: 'sa', q: 'The land sink takes $11$ Gt of $40$ Gt emitted $CO_2$. What percent is that? Give one decimal.', a: 27.5 },
  { section: 4, d: 4, t: 'mc', q: 'Falling $^{13}C$ in air ($\\delta^{13}C$) proves added $CO_2$ is fossil because fossil carbon is:', o: ['Heavy', 'Light (plant-derived)', 'Radioactive', 'Hot'], a: 1 },
  { section: 4, d: 4, t: 'mc', q: 'Atmospheric $O_2$ is slowly declining, consistent with:', o: ['Combustion', 'Rain', 'Wind', 'Photosynthesis'], a: 0 },
  { section: 4, d: 4, t: 'mc', q: 'The 1960s $^{14}C$ bomb spike in air traces:', o: ['Coal', 'Solar flares', 'Volcanoes', 'Nuclear testing'], a: 3 },
  { section: 4, d: 4, t: 'mc', q: 'Mauna Loa was chosen for clean air because it is:', o: ['At sea level', 'In a city', 'Remote and high', 'Near forests'], a: 2 },
  { section: 4, d: 4, t: 'sa', q: 'Air $\\delta^{13}C$ fell $-6.5$ to $-8.5$ per mil. What is the magnitude of the change?', a: 2 },
  { section: 4, d: 4, t: 'sa', q: 'What two-word effect names fossil-fuel dilution of $^{13}C$?', a: ['suess effect', 'suess'] },
  { section: 4, d: 5, t: 'mc', q: 'At $2.5$ ppm/yr from $425$ ppm, $450$ ppm arrives around:', o: ['2050', '2100', '2030', '2035'], a: 3 },
  { section: 4, d: 5, t: 'mc', q: 'The Keeling growth rate links directly to:', o: ['Earthquakes', 'Sunspots', 'The remaining carbon budget', 'Tides'], a: 2 },
  { section: 4, d: 5, t: 'mc', q: 'Stabilizing $CO_2$ needs net emissions to reach:', o: ['Double', 'Zero', 'Half', 'Peak'], a: 1 },
  { section: 4, d: 5, t: 'mc', q: 'Overshoot scenarios that return below $1.5$ C require:', o: ['Large-scale carbon removal', 'Higher emissions', 'Nothing', 'More coal'], a: 0 },
  { section: 4, d: 5, t: 'sa', q: 'From $425$ to $450$ ppm is $25$ ppm ($7.81$ GtCO2 each) airborne at $45\\%$. What emitted GtCO2 does that allow?', a: 434 },
  { section: 4, d: 5, t: 'sa', q: 'At $2.5$ ppm/yr from $425$ ppm, in how many years is $500$ ppm reached?', a: 30 },
  { section: 5, d: 1, t: 'mc', q: 'Observed warming matches greenhouse-gas forcing but not the Sun, showing the cause is mainly:', o: ['Solar', 'Human greenhouse gases', 'Volcanoes', 'Chance'], a: 1 },
  { section: 5, d: 1, t: 'mc', q: 'Solar output since about 1980 has trended:', o: ['Slightly down', 'Flat exactly', 'To zero', 'Up strongly'], a: 0 },
  { section: 5, d: 1, t: 'mc', q: 'Large volcanoes affect climate by cooling for:', o: ['Days', 'Millennia', 'Centuries', 'A few years'], a: 3 },
  { section: 5, d: 1, t: 'mc', q: 'Climate models reproduce the past century only with:', o: ['No forcings', 'Solar forcing', 'All forcings including GHGs', 'Volcanoes only'], a: 2 },
  { section: 5, d: 1, t: 'sa', q: 'What two-word name labels the extra-fast Arctic warming?', a: ['arctic amplification'] },
  { section: 5, d: 1, t: 'sa', q: 'Solar plus volcanic forcing alone after 1970 would give slight cooling. What one-word trend is that?', a: ['cooling'] },
  { section: 5, d: 2, t: 'mc', q: 'A warming troposphere plus a cooling stratosphere together signal:', o: ['Volcanoes', 'Ozone gain', 'Solar warming', 'Greenhouse warming'], a: 3 },
  { section: 5, d: 2, t: 'mc', q: 'The tropopause (troposphere top) with greenhouse warming is:', o: ['Splitting', 'Falling', 'Rising', 'Vanishing'], a: 2 },
  { section: 5, d: 2, t: 'mc', q: 'Instruments measure growing downwelling infrared from:', o: ['The Sun', 'Greenhouse gases', 'The ground', 'The Moon'], a: 1 },
  { section: 5, d: 2, t: 'mc', q: 'Satellites see falling outgoing radiation in $CO_2$ bands, meaning $CO_2$ traps:', o: ['More', 'Nothing', 'Visible light', 'Less'], a: 0 },
  { section: 5, d: 2, t: 'sa', q: 'The surface warms $0.20$ C/decade while the stratosphere cools $0.50$ C/decade. What is the sum of the magnitudes? Give two decimals.', a: 0.7 },
  { section: 5, d: 2, t: 'sa', q: '$CO_2$ forcing is $2.2$ of net $2.7$ W/m2. What percent is that?', a: 81 },
  { section: 5, d: 3, t: 'mc', q: 'Optimal fingerprinting in attribution studies:', o: ['Takes fingerprints', 'Separates forced change from natural noise', 'Detects fraud', 'Prints maps'], a: 1 },
  { section: 5, d: 3, t: 'mc', q: 'The CMIP6 model ensemble warms with greenhouse gases and, without them:', o: ['Fails to warm', 'Cools 5 C', 'Crashes', 'Warms anyway'], a: 0 },
  { section: 5, d: 3, t: 'mc', q: 'Internal variability (ENSO, AMO) causes:', o: ['Nothing', 'Cooling only', 'The trend', 'Wiggles around the trend'], a: 3 },
  { section: 5, d: 3, t: 'mc', q: 'HadCRUT, BEST, and GISTEMP temperature records:', o: ['Are secret', 'Disagree wildly', 'Agree closely', 'Measure different things'], a: 2 },
  { section: 5, d: 3, t: 'sa', q: 'Forcings sum: natural $-0.10$, GHG $+1.6$, aerosol $-0.40$ C. What is the total in C? Give one decimal.', a: 1.1 },
  { section: 5, d: 3, t: 'sa', q: 'Aerosols mask $0.40$ of $1.6$ C greenhouse warming. What percent is masked?', a: 25 },
  { section: 5, d: 4, t: 'mc', q: 'Attribution finds recent extreme heatwaves are:', o: ['Unchanged', 'Cooler', 'Less likely', 'Far more likely with warming'], a: 3 },
  { section: 5, d: 4, t: 'mc', q: 'Observed heavy-rainfall extremes are:', o: ['Random only', 'Falling', 'Rising about $7\\%$ per C', 'Flat'], a: 2 },
  { section: 5, d: 4, t: 'mc', q: 'Rising ocean heat content confirms:', o: ['Cooling', 'The energy imbalance', 'Less salt', 'Fewer fish only'], a: 1 },
  { section: 5, d: 4, t: 'mc', q: 'Distinct sea-level fingerprints (higher near melt sources) confirm:', o: ['Ice-sheet mass loss', 'Wind only', 'Nothing', 'Tides only'], a: 0 },
  { section: 5, d: 4, t: 'sa', q: 'Air moisture rises $7\\%$ per C of warming. With $1.2$ C warming, what is the rise in percent? Give one decimal.', a: 8.4 },
  { section: 5, d: 4, t: 'sa', q: 'A heatwave is $5$ times more likely with warming. What is FAR $= 1 - 1/5$? Give one decimal.', a: 0.8 },
  { section: 5, d: 4, t: 'sa', q: 'What three-letter acronym names the fraction of attributable risk?', a: ['FAR', 'far'] },
  { section: 5, d: 5, t: 'mc', q: 'Current orbital (Milankovitch) forcing points toward:', o: ['Slight cooling', 'No change', 'An ice age tomorrow', 'Rapid warming'], a: 0 },
  { section: 5, d: 5, t: 'mc', q: 'The cosmic-ray climate hypothesis fails because cosmic rays show:', o: ['Huge growth', 'Zero flux', 'A strong trend', 'No trend matching warming'], a: 3 },
  { section: 5, d: 5, t: 'mc', q: 'Urban heat cannot explain the record because oceans and rural areas:', o: ['Freeze', 'Cool', 'Warm too', 'Are ignored'], a: 2 },
  { section: 5, d: 5, t: 'sa', q: 'Orbital forcing is $-0.10$ C while observed warming is $+1.2$ C. What is the gap in C? Give one decimal.', a: 1.3 },
  { section: 5, d: 5, t: 'sa', q: 'GHG warming $1.6$ C versus solar $-0.020$ C: by what factor does GHG exceed solar in magnitude?', a: 80 },
  { section: 5, d: 5, t: 'sa', q: 'A $-0.30$ C volcanic dip against a $+0.020$ C/yr trend is offset in how many years?', a: 15 },
  { section: 5, d: 5, t: 'sa', q: 'Models without GHGs miss $1.3$ C of $1.2$ C warming. What percent is the miss?', a: 108 },
  { section: 6, d: 1, t: 'mc', q: 'Water vapor feedback is positive because warmer air holds:', o: ['Less vapor', 'More vapor, itself a GHG', 'Less cloud', 'More dust'], a: 1 },
  { section: 6, d: 1, t: 'mc', q: 'The lapse-rate feedback in the tropics is:', o: ['Negative', 'Zero', 'Infinite', 'Positive'], a: 0 },
  { section: 6, d: 1, t: 'mc', q: 'The Planck response (hotter bodies radiate more) is a:', o: ['Forcing', 'Tipping point', 'Positive feedback', 'Stabilizing negative feedback'], a: 3 },
  { section: 6, d: 1, t: 'mc', q: 'Cloud feedback overall is:', o: ['Cooling only', 'Known negative', 'Uncertain, likely slightly positive', 'Zero'], a: 2 },
  { section: 6, d: 1, t: 'sa', q: 'No-feedback warming is $1.2$ C per doubling versus $3.0$ C with feedbacks. What is the feedback amplification factor? Give one decimal.', a: 2.5 },
  { section: 6, d: 1, t: 'sa', q: 'What two-word name labels a self-amplifying loop?', a: ['positive feedback'] },
  { section: 6, d: 2, t: 'mc', q: 'Thawing permafrost adds $CO_2$ and methane, a:', o: ['Forcing', 'Hoax', 'Negative feedback', 'Positive feedback'], a: 3 },
  { section: 6, d: 2, t: 'mc', q: 'Forest dieback in heat and drought is a:', o: ['Solution', 'Negative feedback', 'Positive feedback', 'Forcing'], a: 2 },
  { section: 6, d: 2, t: 'mc', q: 'Warmer oceans absorb $CO_2$ less readily because gas solubility:', o: ['Rises', 'Falls with temperature', 'Stays fixed', 'Reverses'], a: 1 },
  { section: 6, d: 2, t: 'mc', q: 'Sea ice (albedo $0.6$) melting to ocean (albedo $0.06$) changes local absorption:', o: ['Up sharply', 'Not at all', 'To zero', 'Down'], a: 0 },
  { section: 6, d: 2, t: 'sa', q: 'Albedo falls $0.50$ where sunlight averages $340$ W/m2. How much extra is absorbed locally in W/m2?', a: 170 },
  { section: 6, d: 2, t: 'sa', q: 'Net feedback is $-1.2$ W/m2/K with $3.7$ W/m2 forcing. What is ECS $= 3.7/1.2$ in C? Give two decimals.', a: 3.08 },
  { section: 6, d: 3, t: 'mc', q: 'Equilibrium climate sensitivity (ECS) best estimate is about:', o: ['1 C', '3 C', '6 C', '0.5 C'], a: 1 },
  { section: 6, d: 3, t: 'mc', q: 'Transient climate response (TCR) is lower than ECS (about $1.8$ C) because:', o: ['Oceans delay full warming', 'Forcings stop', 'Aerosols grow', 'Models err'], a: 0 },
  { section: 6, d: 3, t: 'mc', q: 'The 1979 Charney report put ECS at:', o: ['5-10 C', 'Exactly 2 C', '0.5-1 C', '1.5-4.5 C'], a: 3 },
  { section: 6, d: 3, t: 'mc', q: 'The 2020 Sherwood assessment narrowed ECS using:', o: ['Ice only', 'One model', 'Multiple lines of evidence', 'Guesses'], a: 2 },
  { section: 6, d: 3, t: 'sa', q: 'TCR $1.8$ C versus ECS $3.0$ C: what percent of equilibrium is realized transiently?', a: 60 },
  { section: 6, d: 3, t: 'sa', q: 'Sensitivity $\\lambda = 0.81$ versus Planck-only $0.31$ K per W/m2: what is the ratio? Give one decimal.', a: 2.6 },
  { section: 6, d: 4, t: 'mc', q: 'Tipping elements include AMOC collapse and:', o: ['Rain stopping', 'Wind reversal', 'Clouds vanishing', 'Ice-sheet loss'], a: 3 },
  { section: 6, d: 4, t: 'mc', q: 'Amazon dieback risk grows with:', o: ['Shade', 'Cooling', 'Heat and drought', 'Flooding only'], a: 2 },
  { section: 6, d: 4, t: 'mc', q: 'The clathrate-gun hydrate release is now judged:', o: ['Imminent', 'Slow (millennial)', 'Impossible', 'Weekly'], a: 1 },
  { section: 6, d: 4, t: 'mc', q: 'Arctic amplification comes mainly from albedo plus:', o: ['Lapse-rate effects', 'Volcanoes', 'Cities', 'Clouds'], a: 0 },
  { section: 6, d: 4, t: 'sa', q: 'An ice-sheet threshold sits at $1.5$ C with $1.2$ C realized. What is the remaining margin in C? Give one decimal.', a: 0.3 },
  { section: 6, d: 4, t: 'sa', q: 'Permafrost holds $1500$ GtC; $10\\%$ release as $CO_2$ ($44/12$ mass ratio) gives how many GtCO2?', a: 550 },
  { section: 6, d: 4, t: 'sa', q: 'What four-letter acronym names the Atlantic overturning circulation?', a: ['AMOC', 'amoc'] },
  { section: 6, d: 5, t: 'mc', q: 'Hothouse Earth describes a possible future of:', o: ['Self-sustaining warming cascades', 'Ice growth', 'Stability', 'Cooling'], a: 0 },
  { section: 6, d: 5, t: 'mc', q: 'A Venus-like runaway greenhouse on Earth is judged:', o: ['Underway', 'Next year', 'Likely', 'Virtually impossible'], a: 3 },
  { section: 6, d: 5, t: 'mc', q: 'Silicate weathering acts as a slow negative feedback over:', o: ['Hours', 'Years', 'Hundreds of millennia', 'Days'], a: 2 },
  { section: 6, d: 5, t: 'sa', q: 'Weathering acts over $100,000$ years versus $100$ years of emissions. What is the timescale ratio?', a: 1000 },
  { section: 6, d: 5, t: 'sa', q: 'Feedback gain $g = 0.60$ amplifies warming by $1/(1-g)$. What is the factor? Give one decimal.', a: 2.5 },
  { section: 6, d: 5, t: 'sa', q: 'Feedback gain $g = 0.70$ amplifies warming by $1/(1-g)$. What is the factor? Give two decimals.', a: 3.33 },
  { section: 6, d: 5, t: 'sa', q: 'Forcing $3.7$ W/m2 with net response $1.6$ W/m2/K (no clouds) gives ECS of what in C? Give one decimal.', a: 2.3 },
  { section: 7, d: 1, t: 'mc', q: 'Warmer seawater expands, which raises sea level through:', o: ['More rain', 'Thermal expansion', 'More ice', 'Less salt'], a: 1 },
  { section: 7, d: 1, t: 'mc', q: 'Global sea level since 1900 has risen about:', o: ['20 cm', '2 m', '0 cm', '2 cm'], a: 0 },
  { section: 7, d: 1, t: 'mc', q: 'Greenland and Antarctica ice sheets are currently:', o: ['Stable', 'Gone', 'Growing', 'Losing mass'], a: 3 },
  { section: 7, d: 1, t: 'mc', q: 'Arctic summer sea ice extent is:', o: ['Gone all year', 'Growing', 'Shrinking fast', 'Stable'], a: 2 },
  { section: 7, d: 1, t: 'sa', q: 'Seas rose $200$ mm over $120$ years. What is the mean rate in mm/yr? Give one decimal.', a: 1.7 },
  { section: 7, d: 1, t: 'sa', q: 'Ice loss of $720$ Gt raises seas how many mm? (Use $360$ Gt $= 1$ mm.)', a: 2 },
  { section: 7, d: 2, t: 'mc', q: 'Halosteric sea-level change comes from changes in:', o: ['Pressure', 'Color', 'Temperature', 'Salinity'], a: 3 },
  { section: 7, d: 2, t: 'mc', q: 'The GRACE satellites weigh ice sheets by tracking:', o: ['Sound', 'Light', 'Gravity tugs on twin craft', 'Heat'], a: 2 },
  { section: 7, d: 2, t: 'mc', q: 'TOPEX/Jason satellites measure sea level with:', o: ['Thermometers', 'Radar altimetry', 'Rulers', 'Sonar'], a: 1 },
  { section: 7, d: 2, t: 'mc', q: 'Glacial isostatic adjustment (GIA) corrects sea-level data for:', o: ['Rebounding land', 'Waves', 'Ships', 'Tides'], a: 0 },
  { section: 7, d: 2, t: 'sa', q: 'A $700$ m ocean layer with $\\alpha = 1.7\\times 10^{-4}$ per K warms by $0.50$ K. What is the thermosteric rise in cm? Give two decimals.', a: 5.95 },
  { section: 7, d: 2, t: 'sa', q: 'Antarctica loses $150$ Gt of ice per year. How many mm/yr of sea level is that? (Use $360$ Gt $= 1$ mm.) Give two decimals.', a: 0.42 },
  { section: 7, d: 3, t: 'mc', q: 'The sea-level rise rate is accelerating at roughly:', o: ['0 mm/yr2', '0.1 mm/yr2', '10 mm/yr2', '1 m/yr2'], a: 1 },
  { section: 7, d: 3, t: 'mc', q: 'The West Antarctic Ice Sheet is vulnerable through:', o: ['Marine ice-sheet instability', 'Snow gain', 'Cooling', 'Volcanoes'], a: 0 },
  { section: 7, d: 3, t: 'mc', q: 'Fully melted, Greenland holds about how much sea-level rise?', o: ['70 m', '0.07 m', '0.7 m', '7 m'], a: 3 },
  { section: 7, d: 3, t: 'mc', q: 'Thermal expansion supplies roughly what share of current rise?', o: ['0%', '5%', '40%', '95%'], a: 2 },
  { section: 7, d: 3, t: 'sa', q: 'Seas rise $3.7$ mm/yr for $80$ years. How much rise in mm?', a: 296 },
  { section: 7, d: 3, t: 'sa', q: 'West Antarctica holds $3.3$ m over $500$ years of loss. What is the mean rate in mm/yr? Give one decimal.', a: 6.6 },
  { section: 7, d: 4, t: 'mc', q: 'Ocean acidification threatens corals by lowering:', o: ['Salinity', 'Pressure', 'Temperature', 'Aragonite saturation'], a: 3 },
  { section: 7, d: 4, t: 'mc', q: 'Ocean oxygen content (deoxygenation) is:', o: ['Zero', 'Rising', 'Falling', 'Stable'], a: 2 },
  { section: 7, d: 4, t: 'mc', q: 'Warming stratifies the upper ocean, which:', o: ['Mixes more', 'Mixes less with the deep', 'Cools it', 'Salts it'], a: 1 },
  { section: 7, d: 4, t: 'mc', q: 'Marine heatwaves are becoming:', o: ['More frequent and intense', 'Cooler', 'Shorter only', 'Rarer'], a: 0 },
  { section: 7, d: 4, t: 'sa', q: 'Ocean pH falls $8.1$ to $7.8$. By about what factor does acidity rise?', a: 2 },
  { section: 7, d: 4, t: 'sa', q: 'Ocean oxygen fell $2\\%$ since 1960 ($60$ years). What is that per decade in percent? Give two decimals.', a: 0.33 },
  { section: 7, d: 4, t: 'sa', q: 'What one-word calcium carbonate mineral builds coral skeletons?', a: ['aragonite'] },
  { section: 7, d: 5, t: 'mc', q: 'Sea level is committed to rise for centuries because of:', o: ['Slow ocean and ice response', 'Rain', 'Rivers', 'Tides'], a: 0 },
  { section: 7, d: 5, t: 'mc', q: 'A plausible high-end 2100 rise is about:', o: ['10 m', '30 m', '3 cm', '1 m'], a: 3 },
  { section: 7, d: 5, t: 'mc', q: 'Managed retreat as adaptation means:', o: ['Pumping oceans', 'Building walls only', 'Moving people and assets inland', 'Ignoring seas'], a: 2 },
  { section: 7, d: 5, t: 'sa', q: 'The full $4000$ m ocean warming $1.0$ K with $\\alpha = 1.7\\times 10^{-4}$ per K expands by how many meters? Give two decimals.', a: 0.68 },
  { section: 7, d: 5, t: 'sa', q: 'Greenland $7.4$ m plus West Antarctica $3.3$ m plus East Antarctica $52$ m hold what total in meters? Give one decimal.', a: 62.7 },
  { section: 7, d: 5, t: 'sa', q: 'Today $3.7$ mm/yr versus $1.7$ mm/yr last century: what is the ratio? Give one decimal.', a: 2.2 },
  { section: 7, d: 5, t: 'sa', q: 'Sea-level rise of $3.7$ mm/yr equals how many Gt/yr of water? (Use $360$ Gt $= 1$ mm.)', a: 1332 },
  { section: 8, d: 1, t: 'mc', q: 'The SSP scenarios combine greenhouse pathways with:', o: ['Weather only', 'Socioeconomic storylines', 'Tides', 'Volcanoes'], a: 1 },
  { section: 8, d: 1, t: 'mc', q: 'A low-emissions RCP2.6-like path holds warming near:', o: ['1.5-2 C', '0 C', '6 C', '4 C'], a: 0 },
  { section: 8, d: 1, t: 'mc', q: 'After global $CO_2$ emissions reach net zero, temperatures are expected to:', o: ['Crash', 'Oscillate wildly', 'Keep rising fast', 'Stabilize nearly flat'], a: 3 },
  { section: 8, d: 1, t: 'mc', q: 'A carbon budget is best described as:', o: ['A battery', 'Money for coal', 'Allowed emissions for a temperature target', 'A yearly tax'], a: 2 },
  { section: 8, d: 1, t: 'sa', q: 'With TCRE of $0.45$ C per $1000$ Gt of $CO_2$, how much warming in C results from $500$ Gt of emissions?', a: 0.225 },
  { section: 8, d: 1, t: 'sa', q: 'What two-word name labels the allowed emissions for a temperature target?', a: ['carbon budget'] },
  { section: 8, d: 2, t: 'mc', q: 'The remaining carbon budget shrinks each year by about:', o: ['4 GtCO2', '0 GtCO2', '400 GtCO2', '40 GtCO2'], a: 3 },
  { section: 8, d: 2, t: 'mc', q: 'At the current trend, $1.5$ C of warming is crossed around the:', o: ['2200s', '2020s', '2030s', '2100s'], a: 2 },
  { section: 8, d: 2, t: 'mc', q: 'Overshoot scenarios temporarily exceed a target and later return using:', o: ['More emissions', 'Carbon removal', 'Luck', 'Volcanoes'], a: 1 },
  { section: 8, d: 2, t: 'mc', q: 'Holding $1.5$ C needs global net zero $CO_2$ around:', o: ['2050', '2100', '2200', '2030'], a: 0 },
  { section: 8, d: 2, t: 'sa', q: 'A $300$ Gt carbon budget draining at $40$ Gt per year lasts how many years? Give one decimal.', a: 7.5 },
  { section: 8, d: 2, t: 'sa', q: 'With $0.20$ C of allowable warming left and TCRE of $0.45$ C per $1000$ Gt, what is the remaining budget in Gt of $CO_2$?', a: 444 },
  { section: 8, d: 3, t: 'mc', q: 'Each $CO_2$ doubling adds the same forcing increment because forcing is:', o: ['Linear', 'Logarithmic', 'Exponential', 'Random'], a: 1 },
  { section: 8, d: 3, t: 'mc', q: 'TCRE stays nearly linear because ocean uptake and forcing saturation:', o: ['Roughly cancel in trend', 'Vanish', 'Explode', 'Add up'], a: 0 },
  { section: 8, d: 3, t: 'mc', q: 'Zero-emissions commitment (ZEC) after net zero is close to:', o: ['-1 C', '2 C', '1 C more', 'Zero extra warming'], a: 3 },
  { section: 8, d: 3, t: 'mc', q: 'Carbon dioxide removal (CDR) is needed in overshoot paths to:', o: ['Seed clouds', 'Raise temps', 'Draw $CO_2$ back down', 'Make fuel only'], a: 2 },
  { section: 8, d: 3, t: 'sa', q: 'Each $CO_2$ doubling adds $3.7$ W/m2. What total forcing in W/m2 results from three doublings (280 to 2240 ppm)? Give one decimal.', a: 11.1 },
  { section: 8, d: 3, t: 'sa', q: 'With TCRE of $0.60$ C per $1000$ Gt (upper end), how much warming in C results from $1000$ Gt? Give one decimal.', a: 0.6 },
  { section: 8, d: 4, t: 'mc', q: 'Adaptation differs from mitigation in that it:', o: ['Costs nothing', 'Needs no planning', 'Cuts emissions', 'Copes with impacts'], a: 3 },
  { section: 8, d: 4, t: 'mc', q: 'Loss-and-damage finance addresses:', o: ['Tourism', 'Profits', 'Irreversible climate harms', 'Tax cuts'], a: 2 },
  { section: 8, d: 4, t: 'mc', q: 'The Paris global stocktake reviews national pledges every:', o: ['Year', 'Five years', 'Century', 'Decade exactly'], a: 1 },
  { section: 8, d: 4, t: 'mc', q: 'Net zero still allows residual emissions balanced by:', o: ['Carbon removal', 'More coal', 'Hopes', 'Nothing'], a: 0 },
  { section: 8, d: 4, t: 'sa', q: 'Residual emissions of $5$ Gt with $5$ Gt of removal give what net emissions in Gt?', a: 0 },
  { section: 8, d: 4, t: 'sa', q: 'Methane at $80$ times $CO_2$ over $20$ years: $0.40$ GtCH4 equals how many GtCO2e?', a: 32 },
  { section: 8, d: 4, t: 'sa', q: 'What three-letter acronym names carbon dioxide removal?', a: ['CDR', 'cdr'] },
  { section: 8, d: 5, t: 'mc', q: 'Holding $1.5$ C instead of $2$ C spares:', o: ['Major extra impacts (reefs, ice, heat)', 'Money only', 'Time only', 'Nothing'], a: 0 },
  { section: 8, d: 5, t: 'mc', q: 'Tipping-cascade risk between $1.5$ and $2$ C is judged:', o: ['Falling', 'Irrelevant', 'Zero', 'Rising steeply'], a: 3 },
  { section: 8, d: 5, t: 'mc', q: 'Solar geoengineering ideas carry big risks of:', o: ['Nothing', 'Cooling too well', 'Side effects and governance failure', 'Cost only'], a: 2 },
  { section: 8, d: 5, t: 'sa', q: 'The $2$ C budget was $1150$ Gt from 2020 and $200$ Gt is used. What is left in Gt?', a: 950 },
  { section: 8, d: 5, t: 'sa', q: 'The $1.5$ C budget was $500$ Gt from 2020 and $200$ Gt is used. What is left in Gt?', a: 300 },
  { section: 8, d: 5, t: 'sa', q: 'That $300$ Gt budget at $35$ Gt/yr lasts how many years? Give one decimal.', a: 8.6 },
  { section: 8, d: 5, t: 'sa', q: 'Emissions of $40$ Gt/yr must fall $45\\%$ by 2030. What is the target in Gt/yr?', a: 22 }
);
window.OPEN_POOL = window.OPEN_POOL || [];
window.OPEN_POOL.push(
  {
    section: 1,
    q: 'Global-mean incoming sunlight is $340$ W/m2 with albedo $0.30$. (a) Find the absorbed flux. (b) Find the effective radiating temperature with $\\sigma = 5.67\\times 10^{-8}$. (c) Compare with the observed $288$ K surface.',
    maxScore: 10,
    steps: [
      'Multiply by one minus albedo.',
      'Invert $F = \\sigma T^4$.',
      'Subtract for the greenhouse gap.'
    ],
    components: ['Correct absorbed flux', 'Correct effective temperature', 'Correct comparison'],
    criteria: [
      'Absorbed $238$ W/m2 (3 pts)',
      'Effective $255$ K (4 pts)',
      'Gap $33$ K is the greenhouse effect (3 pts)'
    ],
    solution: 'Absorbed flux is $340 \\times 0.70 = 238$ W/m2. Effective temperature is $(238/5.67\\times 10^{-8})^{1/4} = 255$ K. The observed $288$ K surface is $33$ K warmer: that gap is the greenhouse effect.'
  },
  {
    section: 1,
    q: '$CO_2$ rises $280$ to $560$ ppm. (a) Find the forcing with $dF = 5.35\\ln(C/C_0)$. (b) Find equilibrium warming with $\\lambda = 0.81$ K per W/m2. (c) Find the no-feedback warming with $0.31$.',
    maxScore: 10,
    steps: [
      'Evaluate the log formula.',
      'Multiply forcing by $\\lambda$.',
      'Repeat with $0.31$.'
    ],
    components: ['Correct forcing', 'Correct full warming', 'Correct no-feedback warming'],
    criteria: [
      'Forcing $3.71$ W/m2 (4 pts)',
      'Warming $3.0$ C (3 pts)',
      'No-feedback $1.2$ C (3 pts)'
    ],
    solution: 'Forcing is $5.35\\ln 2 = 3.71$ W/m2. Full warming is $3.71 \\times 0.81 = 3.0$ C. Without feedbacks it would be $3.71 \\times 0.31 = 1.2$ C: feedbacks multiply the response by $2.5$.'
  },
  {
    section: 1,
    q: 'Compare Earth ($288$ K), Venus ($737$ K) and Mars ($210$ K) surfaces with their airless blackbody temperatures ($255$, $230$, $210$ K) and explain the pattern.',
    maxScore: 10,
    steps: [
      'Compute each greenhouse gap.',
      'Rank the gaps.',
      'Link to atmospheric mass and $CO_2$.'
    ],
    components: ['Correct gaps', 'Correct ranking', 'Correct explanation'],
    criteria: [
      'Gaps $33$, $507$, $0$ K (4 pts)',
      'Venus huge, Earth middle, Mars none (3 pts)',
      'Thick $CO_2$ drives the gaps (3 pts)'
    ],
    solution: 'The gaps are $288-255 = 33$ K (Earth), $737-230 = 507$ K (Venus), and about $0$ K (Mars). Venus crushing $CO_2$ air makes a giant greenhouse, Earth modest air a $33$ K one, and Mars thin air almost none.'
  },
  {
    section: 2,
    q: 'Three latitude bands (equal area) show anomalies $+1.5$, $+1.2$ and $+0.9$ C. (a) Find the global mean. (b) Explain why anomalies beat absolute temperatures.',
    maxScore: 10,
    steps: [
      'Average the three anomalies.',
      'Note station moves and gaps.',
      'State the anomaly advantage.'
    ],
    components: ['Correct mean', 'Correct problem statement', 'Correct advantage'],
    criteria: [
      'Mean $1.2$ C (4 pts)',
      'Absolute means shift with coverage (3 pts)',
      'Anomalies cancel local biases (3 pts)'
    ],
    solution: 'The mean is $(1.5+1.2+0.9)/3 = 1.2$ C. Absolute temperatures jump when stations move or coverage changes, but anomalies subtract each station own mean, cancelling local offsets and isolating real change.'
  },
  {
    section: 2,
    q: 'Earth traps $0.90$ W/m2 over $5.1\\times 10^{14}$ m2. (a) Find the total power. (b) Express it in Hiroshima bombs per second ($6.3\\times 10^{13}$ J each). (c) Say where most heat goes.',
    maxScore: 10,
    steps: [
      'Multiply flux by area.',
      'Divide by bomb energy.',
      'Name the ocean reservoir.'
    ],
    components: ['Correct power', 'Correct bomb rate', 'Correct reservoir'],
    criteria: [
      'Power $4.6\\times 10^{14}$ W (4 pts)',
      'Rate $7.3$ bombs/s (3 pts)',
      'Over $90\\%$ into oceans (3 pts)'
    ],
    solution: 'Total power is $0.90 \\times 5.1\\times 10^{14} = 4.6\\times 10^{14}$ W, or $4.6\\times 10^{14}/6.3\\times 10^{13} = 7.3$ bombs per second. More than $90\\%$ of that heat accumulates in the oceans.'
  },
  {
    section: 2,
    q: 'Land ($30\\%$ of area) warms $1.8$ C while ocean ($70\\%$) warms $0.90$ C. (a) Find the global mean. (b) Explain why land outpaces ocean.',
    maxScore: 10,
    steps: [
      'Weight by area fractions.',
      'Compute the mean.',
      'Cite heat capacity and evaporation.'
    ],
    components: ['Correct weighting', 'Correct mean', 'Correct explanation'],
    criteria: [
      'Setup $0.3(1.8)+0.7(0.9)$ (3 pts)',
      'Mean $1.17$ C (4 pts)',
      'Low heat capacity, less evaporation (3 pts)'
    ],
    solution: 'The mean is $0.3 \\times 1.8 + 0.7 \\times 0.90 = 1.17$ C. Land has tiny heat capacity next to the ocean and limited water for evaporative cooling, so the same forcing warms it roughly twice as fast.'
  },
  {
    section: 3,
    q: 'An ice sample has $\\delta^{18}O = -35$ per mil against slope $0.33$ per mil per C from a $-30$ per mil present. (a) Find the shift. (b) Find the temperature difference.',
    maxScore: 10,
    steps: [
      'Subtract for the isotope shift.',
      'Divide by the slope.',
      'State colder or warmer.'
    ],
    components: ['Correct shift', 'Correct temperature gap', 'Correct sign'],
    criteria: [
      'Shift $-5$ per mil (3 pts)',
      'Gap $-15$ C (4 pts)',
      'Colder past (3 pts)'
    ],
    solution: 'The shift is $-35-(-30) = -5$ per mil. Dividing by $0.33$ per mil per C gives $-15$ C: the ice formed in air about $15$ C colder than present.'
  },
  {
    section: 3,
    q: '$CO_2$ swings $180$ to $280$ ppm across a termination. (a) Find the forcing change. (b) With $\\lambda = 0.81$, find the implied warming. (c) Compare with the $\\sim 5$ C polar record.',
    maxScore: 10,
    steps: [
      'Apply $5.35\\ln(C/C_0)$.',
      'Multiply by $\\lambda$.',
      'Note polar amplification.'
    ],
    components: ['Correct forcing', 'Correct warming', 'Correct comparison'],
    criteria: [
      'Forcing $2.36$ W/m2 (4 pts)',
      'Warming $1.9$ C (3 pts)',
      'Poles amplify $2$-$3$ times (3 pts)'
    ],
    solution: 'Forcing is $5.35\\ln(280/180) = 2.36$ W/m2, implying $2.36 \\times 0.81 = 1.9$ C globally. Polar records show $\\sim 5$ C because high latitudes amplify global change two to three times.'
  },
  {
    section: 3,
    q: 'Explain why $CO_2$ lagging temperature by centuries at terminations does not contradict $CO_2$ driving modern warming.',
    maxScore: 10,
    steps: [
      'Identify the orbital trigger.',
      'Describe $CO_2$ as feedback then.',
      'Contrast with fossil forcing now.'
    ],
    components: ['Correct trigger', 'Correct feedback role', 'Correct modern contrast'],
    criteria: [
      'Orbit paces terminations (3 pts)',
      '$CO_2$ amplifies after release (4 pts)',
      'Today we inject $CO_2$ first (3 pts)'
    ],
    solution: 'Terminations start with orbital wiggles; warming oceans then release $CO_2$, which amplifies the change as a feedback (hence the lag). Today the order is reversed: fossil $CO_2$ injected first acts as the forcing that drives warming.'
  },
  {
    section: 4,
    q: 'Keeling $CO_2$ rose $315.7$ to $424.6$ ppm over $66$ years. (a) Find the total rise. (b) Find the mean rate. (c) Compare with today $2.5$ ppm/yr rate.',
    maxScore: 10,
    steps: [
      'Subtract for the rise.',
      'Divide by the years.',
      'Contrast past mean with now.'
    ],
    components: ['Correct rise', 'Correct rate', 'Correct comparison'],
    criteria: [
      'Rise $108.9$ ppm (3 pts)',
      'Rate $1.65$ ppm/yr (4 pts)',
      'Today runs $50\\%$ faster (3 pts)'
    ],
    solution: 'The rise is $424.6-315.7 = 108.9$ ppm, averaging $108.9/66 = 1.65$ ppm/yr. Today growth near $2.5$ ppm/yr runs about $50\\%$ faster than that long-term mean.'
  },
  {
    section: 4,
    q: 'Emissions run $40$ GtCO2/yr with $45\\%$ airborne ($7.81$ GtCO2/ppm). (a) Find the airborne GtCO2. (b) Find the ppm growth. (c) Name the sinks taking the rest.',
    maxScore: 10,
    steps: [
      'Multiply by the airborne fraction.',
      'Convert with $7.81$.',
      'Split ocean and land.'
    ],
    components: ['Correct airborne mass', 'Correct ppm', 'Correct sinks'],
    criteria: [
      'Airborne $18$ GtCO2 (4 pts)',
      'Growth $2.3$ ppm (3 pts)',
      'Ocean plus land sinks (3 pts)'
    ],
    solution: 'Airborne $CO_2$ is $0.45 \\times 40 = 18$ GtCO2, or $18/7.81 = 2.3$ ppm of growth. Ocean and land sinks divide the remaining $22$ GtCO2 roughly between them.'
  },
  {
    section: 4,
    q: '$CO_2$ at $425$ ppm grows $2.5$ ppm/yr. (a) When is $450$ ppm reached? (b) When is $500$ ppm reached? (c) What assumption does this linear projection make?',
    maxScore: 10,
    steps: [
      'Divide the gaps by the rate.',
      'Add to the present.',
      'State constant-growth limits.'
    ],
    components: ['Correct $450$ timing', 'Correct $500$ timing', 'Correct caveat'],
    criteria: [
      '$450$ ppm in $10$ years (4 pts)',
      '$500$ ppm in $30$ years (3 pts)',
      'Constant rate and sinks (3 pts)'
    ],
    solution: 'The $25$ ppm gap to $450$ closes in $25/2.5 = 10$ years; the $75$ ppm gap to $500$ in $30$ years. This assumes growth stays $2.5$ ppm/yr, ignoring emission cuts or weakening sinks.'
  },
  {
    section: 5,
    q: 'Warming adds to $1.2$ C as: GHG $+1.6$, aerosol $-0.50$, natural $+0.10$ C. (a) Check the sum. (b) What would warming be without aerosols? (c) What does that imply for cleanup?',
    maxScore: 10,
    steps: [
      'Add the three terms.',
      'Drop the aerosol term.',
      'Note the masked warming.'
    ],
    components: ['Correct sum', 'Correct no-aerosol value', 'Correct implication'],
    criteria: [
      'Sum $1.2$ C (3 pts)',
      '$1.7$ C without aerosols (4 pts)',
      'Cleaning air unmasks heat (3 pts)'
    ],
    solution: 'The sum is $1.6-0.50+0.10 = 1.2$ C. Without aerosol masking it would be $1.6+0.10 = 1.7$ C: aerosols currently hide about $0.50$ C, so scrubbing pollution without cutting $CO_2$ speeds warming.'
  },
  {
    section: 5,
    q: 'Explain the stratospheric-cooling fingerprint: why greenhouse warming cools the stratosphere while solar warming would not.',
    maxScore: 10,
    steps: [
      'Note $CO_2$ traps heat below.',
      'Contrast extra Sun heating all layers.',
      'State the observed pattern.'
    ],
    components: ['Correct trapping argument', 'Correct solar contrast', 'Correct verdict'],
    criteria: [
      'Less heat reaches the stratosphere (4 pts)',
      'More Sun would warm it (3 pts)',
      'Observed cooling fits GHGs (3 pts)'
    ],
    solution: 'Extra $CO_2$ traps upwelling heat lower down, so less reaches and warms the stratosphere, which cools. A brighter Sun would instead warm every layer. Satellites show the stratosphere cooling while the surface warms: the greenhouse fingerprint.'
  },
  {
    section: 5,
    q: 'A heatwave is $4$ times more likely with warming. (a) Find FAR $= 1 - 1/4$. (b) Interpret it. (c) Name one method used for such studies.',
    maxScore: 10,
    steps: [
      'Evaluate the FAR formula.',
      'Explain the attributable share.',
      'Name ensemble attribution.'
    ],
    components: ['Correct FAR', 'Correct interpretation', 'Correct method'],
    criteria: [
      'FAR $0.75$ (4 pts)',
      '$75\\%$ of risk from warming (3 pts)',
      'With/without model ensembles (3 pts)'
    ],
    solution: 'FAR is $1-1/4 = 0.75$: three quarters of the event risk comes from human warming. Such studies compare big model ensembles run with and without greenhouse forcing.'
  },
  {
    section: 6,
    q: 'Doubled $CO_2$ gives $3.7$ W/m2. (a) Find no-feedback warming with $0.31$ K per W/m2. (b) Find warming with $\\lambda = 0.81$. (c) Find the feedback factor.',
    maxScore: 10,
    steps: [
      'Multiply forcing by $0.31$.',
      'Multiply by $0.81$.',
      'Divide the two.'
    ],
    components: ['Correct Planck warming', 'Correct full warming', 'Correct factor'],
    criteria: [
      'Planck $1.15$ C (4 pts)',
      'Full $3.0$ C (3 pts)',
      'Factor $2.6$ (3 pts)'
    ],
    solution: 'No-feedback warming is $3.7 \\times 0.31 = 1.15$ C. With feedbacks $3.7 \\times 0.81 = 3.0$ C. The feedback factor is $3.0/1.15 = 2.6$: feedbacks more than double the bare response.'
  },
  {
    section: 6,
    q: 'Feedback gain is $g = 0.65$. (a) Find the amplification $1/(1-g)$. (b) A $1.2$ C bare response becomes what? (c) What happens as $g$ nears $1$?',
    maxScore: 10,
    steps: [
      'Evaluate $1/(1-g)$.',
      'Multiply the bare response.',
      'Take the limit.'
    ],
    components: ['Correct factor', 'Correct warming', 'Correct runaway limit'],
    criteria: [
      'Factor $2.86$ (4 pts)',
      'Warming $3.4$ C (3 pts)',
      'Blows up (runaway) (3 pts)'
    ],
    solution: 'Amplification is $1/(1-0.65) = 2.86$, turning $1.2$ C into $3.4$ C. As gain $g$ approaches $1$, the factor $1/(1-g)$ blows up: the runaway limit.'
  },
  {
    section: 6,
    q: 'Sea ice (albedo $0.60$) over $2\\%$ of the globe melts to ocean (albedo $0.06$) under $340$ W/m2 sun. (a) Find the local absorption jump. (b) Find the global-mean forcing. (c) Compare with present $CO_2$ forcing of $2.2$ W/m2.',
    maxScore: 10,
    steps: [
      'Difference the albedos times sunlight.',
      'Scale by the area fraction.',
      'Compare the two forcings.'
    ],
    components: ['Correct local jump', 'Correct global forcing', 'Correct comparison'],
    criteria: [
      'Local $+184$ W/m2 (4 pts)',
      'Global $+3.68$ W/m2 (3 pts)',
      'Exceeds $CO_2$ forcing (3 pts)'
    ],
    solution: 'Locally absorption jumps $(0.60-0.06) \\times 340 = 184$ W/m2. Over $2\\%$ of the globe that averages to $3.68$ W/m2, exceeding the $2.2$ W/m2 of $CO_2$: ice-albedo is a major positive feedback.'
  },
  {
    section: 7,
    q: 'A $700$ m layer ($\\alpha = 1.7\\times 10^{-4}$/K) warms $0.40$ K. (a) Find the thermosteric rise. (b) Compare with $3.7$ mm/yr observed total.',
    maxScore: 10,
    steps: [
      'Multiply $h\\alpha\\Delta T$.',
      'Convert to familiar units.',
      'Contrast stock versus rate.'
    ],
    components: ['Correct rise', 'Correct units', 'Correct comparison'],
    criteria: [
      'Rise $4.76$ cm (4 pts)',
      'Equals $47.6$ mm (3 pts)',
      'Stock from decades of warming (3 pts)'
    ],
    solution: 'The rise is $700 \\times 1.7\\times 10^{-4} \\times 0.40 = 0.0476$ m $= 4.76$ cm. That $47.6$ mm stock built over decades of warming, versus $3.7$ mm added each single year now.'
  },
  {
    section: 7,
    q: 'Greenland loses $270$ Gt/yr and Antarctica $150$ Gt/yr ($360$ Gt $= 1$ mm). (a) Find each sea-level term. (b) Find the ice total. (c) Compare with $3.7$ mm/yr.',
    maxScore: 10,
    steps: [
      'Divide each by $360$.',
      'Add the terms.',
      'Subtract from the observed total.'
    ],
    components: ['Correct Greenland term', 'Correct Antarctic term', 'Correct remainder'],
    criteria: [
      'Greenland $0.75$ mm/yr (3 pts)',
      'Antarctica $0.42$ mm/yr (3 pts)',
      'Remainder $\\sim 2.5$ mm/yr expansion plus glaciers (4 pts)'
    ],
    solution: 'Greenland gives $270/360 = 0.75$ mm/yr and Antarctica $150/360 = 0.42$ mm/yr, totaling $1.17$ mm/yr. The rest of the $3.7$ mm/yr comes from thermal expansion plus mountain glaciers.'
  },
  {
    section: 7,
    q: 'Ocean pH falls $8.1$ to $7.7$. (a) Find the acidity factor. (b) Explain the threat to shell-builders.',
    maxScore: 10,
    steps: [
      'Use $10^{\\Delta pH}$.',
      'Evaluate the factor.',
      'Link carbonate loss to shells.'
    ],
    components: ['Correct setup', 'Correct factor', 'Correct mechanism'],
    criteria: [
      'Setup $10^{0.4}$ (3 pts)',
      'Factor $2.5$ (4 pts)',
      'Less carbonate for shells (3 pts)'
    ],
    solution: 'Acidity rises by $10^{8.1-7.7} = 10^{0.4} = 2.5$ times. Extra $CO_2$ consumes carbonate ions, leaving shell-builders short of building material.'
  },
  {
    section: 8,
    q: 'TCRE is $0.45$ C per $1000$ GtCO2 with $0.30$ C left to $1.5$ C. (a) Find the budget. (b) At $40$ Gt/yr, how long does it last? (c) What if emissions halve?',
    maxScore: 10,
    steps: [
      'Divide warming left by TCRE.',
      'Divide budget by emissions.',
      'Double the lifetime.'
    ],
    components: ['Correct budget', 'Correct years', 'Correct halved case'],
    criteria: [
      'Budget $667$ GtCO2 (4 pts)',
      'Lasts $16.7$ years (3 pts)',
      'Lasts $33$ years (3 pts)'
    ],
    solution: 'The budget is $0.30/0.45 \\times 1000 = 667$ GtCO2. At $40$ Gt/yr it lasts $667/40 = 16.7$ years; halving emissions to $20$ Gt/yr stretches it to $33$ years.'
  },
  {
    section: 8,
    q: 'Each tonne of $CO_2$ adds about the same warming (TCRE). (a) Explain the two cancelling trends. (b) Use it to price $1$ GtCO2 at TCRE $0.45$/1000 Gt.',
    maxScore: 10,
    steps: [
      'Name forcing saturation.',
      'Name weakening ocean uptake.',
      'Scale TCRE to $1$ Gt.'
    ],
    components: ['Correct saturation point', 'Correct uptake point', 'Correct per-Gt warming'],
    criteria: [
      'Log forcing weakens per tonne (4 pts)',
      'Sinks weaken too (3 pts)',
      '$0.00045$ C per GtCO2 (3 pts)'
    ],
    solution: 'Logarithmic forcing gives less push per extra tonne, but ocean and land sinks also absorb a shrinking share, and the two trends roughly cancel into linear TCRE. At $0.45$ C per $1000$ Gt, each GtCO2 adds $0.00045$ C.'
  },
  {
    section: 8,
    q: 'Explain why global temperature stabilizes after net-zero $CO_2$ instead of falling fast or rising on.',
    maxScore: 10,
    steps: [
      'Note forcing stops growing.',
      'Note oceans keep taking heat.',
      'Balance the two lags.'
    ],
    components: ['Correct forcing point', 'Correct ocean point', 'Correct flat verdict'],
    criteria: [
      'No new forcing added (4 pts)',
      'Oceans absorb leftover imbalance (3 pts)',
      'Near-flat for centuries (3 pts)'
    ],
    solution: 'Net zero freezes $CO_2$, so no new forcing piles up, while oceans keep soaking the leftover imbalance. Falling $CO_2$ uptake and fading aerosol cooling roughly offset the realized past warming: temperatures hold nearly flat for centuries.'
  }
);

window.QUIZ_EXTRA = window.QUIZ_EXTRA || [];
window.QUIZ_EXTRA.push(
{"section":1,"d":1,"t":"mc","q":"Incoming solar radiation at top of atmosphere averages about 340 W/m^2 over the spherical Earth because the solar constant is spread over:","o":["Four times cross-sectional area (sphere surface)","Twice area","Same disk area","Atmosphere only"],"a":0},
{"section":1,"d":2,"t":"mc","q":"Planetary albedo near 0.30 means about 30 percent of incoming sunlight is:","o":["Reflected to space","Absorbed by oceans","Converted to latent heat","Lost as infrared only"],"a":0},
{"section":1,"d":3,"t":"sa","q":"Incoming 340 W/m^2 with albedo 0.30 gives absorbed flux in W/m^2:","a":"238"},
{"section":1,"d":4,"t":"mc","q":"Earth radiates to space mainly as:","o":["Thermal infrared","Visible light","Ultraviolet","Radio waves"],"a":0},
{"section":1,"d":5,"t":"mc","q":"Effective radiating temperature (about 255 K) is colder than surface (288 K) mainly because greenhouse gases:","o":["Reduce infrared escape to space","Block incoming sunlight","Heat the Sun","Increase albedo"],"a":0},
{"section":2,"d":1,"t":"mc","q":"Global mean surface warming since late 1800s is roughly:","o":["1.1-1.2 C","0.2 C","3 C","Negative"],"a":0},
{"section":2,"d":2,"t":"mc","q":"Warmest years in instrumental record cluster in:","o":["Recent decades (2015 onward mostly)","1850s","1900-1920 only","No pattern"],"a":0},
{"section":2,"d":3,"t":"sa","q":"Give approximate human-caused warming since preindustrial (1850-1900) in degrees C, one decimal.","a":["1.1","1.2","1.3","1.5"]},
{"section":2,"d":4,"t":"mc","q":"Ocean heat content rise confirms warming because oceans absorb most excess energy (over 90 percent) as:","o":["Internal heat","Kinetic energy","Chemical energy","Light"],"a":0},
{"section":2,"d":5,"t":"ms","q":"Which are independent warming evidence lines? Select all that apply.","o":["Surface thermometers","Satellite lower-troposphere","Ocean heat content","Polar bear anecdotes alone"],"a":[0,1,2]},
{"section":3,"d":1,"t":"mc","q":"Antarctic ice cores (EPICA Dome C) reach back about 800,000 years of trapped:","o":["Air bubbles recording past CO2","Liquid water only","Tree rings","Sediment layers"],"a":0},
{"section":3,"d":2,"t":"mc","q":"Ice-core CO2 stayed roughly 180-300 ppm for 800,000 years until:","o":["Industrial fossil-fuel era rise above 400 ppm","Last ice age start","1900 volcanic spray","Ocean formation"],"a":0},
{"section":3,"d":3,"t":"sa","q":"Give the oldest EPICA ice age in thousands of years (about 800).","a":["800"]},
{"section":3,"d":4,"t":"mc","q":"Temperature proxy in ice cores uses isotopes of:","o":["Water (oxygen/deuterium ratios)","Trapped CO2 only","Dust counts","Ash layers"],"a":0},
{"section":3,"d":5,"t":"mc","q":"Ice-core lag of CO2 behind initial warming in deglaciations does not contradict greenhouse forcing because CO2 acted as:","o":["Feedback amplifying warming","Sole trigger always","Inert tracer only","Cooling agent"],"a":0},
{"section":4,"d":1,"t":"mc","q":"Keeling Curve from Mauna Loa (1958 onward) tracks atmospheric:","o":["CO2 concentration (ppm)","Oxygen","Methane only","Temperature"],"a":0},
{"section":4,"d":2,"t":"mc","q":"Seasonal zigzag in Keeling Curve reflects Northern Hemisphere growing-season:","o":["Photosynthesis drawdown and winter respiration release","Volcanic CO2","Ocean outgassing only","Fossil burning seasonality only"],"a":0},
{"section":4,"d":3,"t":"sa","q":"Keeling CO2 rose from about 315 ppm in 1958 to above 420 ppm by early 2020s. Give 2023-2024 level approx ppm.","a":["420","424","425","419"]},
{"section":4,"d":4,"t":"mc","q":"Annual CO2 growth accelerates in years with strong El Nino partly because land sinks weaken from:","o":["Drought and heat reducing uptake","More photosynthesis","Less respiration always","Ocean cooling"],"a":0},
{"section":4,"d":5,"t":"ms","q":"Which confirm fossil origin of rising CO2? Select all that apply.","o":["Declining atmospheric O2 matching combustion","Carbon-13 depletion (Suess effect)","Radiocarbon dilution (no 14C in fossil fuels)","Rising CO2 with no isotope change"],"a":[0,1,2]},
{"section":5,"d":1,"t":"mc","q":"Attribution studies find observed warming is explained by greenhouse gases plus aerosols, not solar brightening, because solar output since 1950s has been:","o":["Roughly flat to slightly declining","Rising sharply","Doubled","Zero"],"a":0},
{"section":5,"d":2,"t":"mc","q":"Stratosphere cooling while troposphere warms is a greenhouse fingerprint because increased CO2:","o":["Traps heat lower down, less reaches stratosphere","Blocks Sun to stratosphere","Heats stratosphere directly","Cools by ozone only"],"a":0},
{"section":5,"d":3,"t":"sa","q":"Solar-driven warming would warm the whole atmosphere uniformly. Observed stratosphere trend is:","a":["cooling"]},
{"section":5,"d":4,"t":"mc","q":"Nighttime minimum temperatures rising faster than daytime maxima fits greenhouse forcing because greenhouse gases:","o":["Reduce nighttime infrared loss","Block daytime sun strongly","Increase clouds at noon only","Heat by albedo"],"a":0},
{"section":5,"d":5,"t":"ms","q":"Which are greenhouse fingerprints (not expected from Sun alone)? Select all that apply.","o":["Troposphere warming with stratosphere cooling","Nights warming faster than days","Arctic amplification","Uniform warming at all altitudes"],"a":[0,1,2]},
{"section":6,"d":1,"t":"mc","q":"Water vapor feedback is positive because warmer air can hold more water vapor, which is itself a:","o":["Greenhouse gas trapping more infrared","Cooling aerosol","Reflector only","Inert gas"],"a":0},
{"section":6,"d":2,"t":"mc","q":"Clausius-Clapeyron gives saturation vapor pressure rising about 7 percent per degree C of:","o":["Warming","Cooling","Pressure","Humidity drop"],"a":0},
{"section":6,"d":3,"t":"sa","q":"Give approx percent increase in saturation vapor pressure per 1 C warming.","a":["7"]},
{"section":6,"d":4,"t":"mc","q":"Ice-albedo feedback: melting snow/ice lowers albedo, causing:","o":["More solar absorption and further warming","Less absorption","Cooling immediately","No change"],"a":0},
{"section":6,"d":5,"t":"mc","q":"Cloud feedback sign uncertainty persists because clouds both reflect sunlight (cooling) and trap infrared (warming) depending on:","o":["Cloud type, altitude, and coverage","Ocean salinity","Wind only","Day length"],"a":0},
{"section":7,"d":1,"t":"mc","q":"Thermal expansion of seawater contributes roughly half of recent global sea-level rise because warm water:","o":["Expands in volume","Evaporates","Freezes","Becomes denser"],"a":0},
{"section":7,"d":2,"t":"mc","q":"Melting floating sea ice does not raise sea level much (Archimedes), unlike melting land ice from:","o":["Greenland/Antarctica glaciers","Sea ice","Icebergs already floating","Lake ice"],"a":0},
{"section":7,"d":3,"t":"sa","q":"Give approximate global mean sea-level rise rate in recent decades in mm per year (about 3-4).","a":["3.7","3.4","3.6","4.0"]},
{"section":7,"d":4,"t":"mc","q":"Satellite altimetry shows some regions sea level falling due to:","o":["Land uplift after ice-sheet rebound (subsidence/uplift patterns)","Ocean shrinking","Gravity changes from ice loss","Tides only"],"a":0},
{"section":7,"d":5,"t":"ms","q":"Which raise global mean sea level? Select all that apply.","o":["Thermal expansion","Land-ice melt","Groundwater transfer to oceans","Floating sea-ice melt (major)"],"a":[0,1,2]},
{"section":8,"d":1,"t":"mc","q":"SSP scenarios (Shared Socioeconomic Pathways) pair emissions pathways with:","o":["Socioeconomic assumptions (population, growth, policy)","Only temperature targets","Volcanic forcing","Ocean currents"],"a":0},
{"section":8,"d":2,"t":"mc","q":"SSP1-2.6 is a low-emissions pathway aiming to limit warming to about:","o":["1.5-2 C range","4 C","6 C","No warming at all"],"a":0},
{"section":8,"d":3,"t":"sa","q":"Name the high-fossil SSP pathway numbered 5 with 8.5 forcing: give SSP5 as answer format SSP5-8.5.","a":["SSP5-8.5"]},
{"section":8,"d":4,"t":"mc","q":"RCP/SSP forcing numbers (e.g. 2.6, 4.5, 8.5) denote radiative forcing in:","o":["Watts per square meter by 2100","Degrees C","Percent CO2","mm sea level"],"a":0},
{"section":8,"d":5,"t":"ms","q":"Which are scenario families in current assessments? Select all that apply.","o":["SSP1 sustainability","SSP2 middle-of-road","SSP3 regional rivalry","SSP9 geoengineering only"],"a":[0,1,2]}
);
