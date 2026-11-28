/* Anthocyan AI 8.1 offline data: elements, constants, units. No dependencies. */
(function () {
  'use strict';
  // [atomic number, symbol, name, atomic mass u]
  var ELEMENTS = [
    [1, "H", "Hydrogen", 1.008], [2, "He", "Helium", 4.003],
    [3, "Li", "Lithium", 6.94], [4, "Be", "Beryllium", 9.012],
    [5, "B", "Boron", 10.81], [6, "C", "Carbon", 12.011],
    [7, "N", "Nitrogen", 14.007], [8, "O", "Oxygen", 15.999],
    [9, "F", "Fluorine", 18.998], [10, "Ne", "Neon", 20.18],
    [11, "Na", "Sodium", 22.99], [12, "Mg", "Magnesium", 24.305],
    [13, "Al", "Aluminium", 26.982], [14, "Si", "Silicon", 28.085],
    [15, "P", "Phosphorus", 30.974], [16, "S", "Sulfur", 32.06],
    [17, "Cl", "Chlorine", 35.45], [18, "Ar", "Argon", 39.948],
    [19, "K", "Potassium", 39.098], [20, "Ca", "Calcium", 40.078],
    [21, "Sc", "Scandium", 44.956], [22, "Ti", "Titanium", 47.867],
    [23, "V", "Vanadium", 50.942], [24, "Cr", "Chromium", 51.996],
    [25, "Mn", "Manganese", 54.938], [26, "Fe", "Iron", 55.845],
    [27, "Co", "Cobalt", 58.933], [28, "Ni", "Nickel", 58.693],
    [29, "Cu", "Copper", 63.546], [30, "Zn", "Zinc", 65.38],
    [31, "Ga", "Gallium", 69.723], [32, "Ge", "Germanium", 72.63],
    [33, "As", "Arsenic", 74.922], [34, "Se", "Selenium", 78.971],
    [35, "Br", "Bromine", 79.904], [36, "Kr", "Krypton", 83.798],
    [53, "I", "Iodine", 126.9], [74, "W", "Tungsten", 183.84],
    [78, "Pt", "Platinum", 195.08], [47, "Ag", "Silver", 107.87],
    [79, "Au", "Gold", 196.97], [80, "Hg", "Mercury", 200.59],
    [82, "Pb", "Lead", 207.2], [92, "U", "Uranium", 238.03]
  ];
  // [name, symbol, value, unit]
  var CONSTANTS = [
    ["Speed of light", "c", 299792458, "m/s"],
    ["Planck constant", "h", 6.62607015e-34, "J·s"],
    ["Reduced Planck", "ħ", 1.054571817e-34, "J·s"],
    ["Boltzmann constant", "kB", 1.380649e-23, "J/K"],
    ["Avogadro constant", "NA", 6.02214076e23, "1/mol"],
    ["Elementary charge", "e", 1.602176634e-19, "C"],
    ["Electron mass", "me", 9.1093837015e-31, "kg"],
    ["Proton mass", "mp", 1.67262192369e-27, "kg"],
    ["Gravitational constant", "G", 6.6743e-11, "N·m²/kg²"],
    ["Vacuum permittivity", "ε0", 8.8541878128e-12, "F/m"],
    ["Vacuum permeability", "μ0", 1.25663706212e-6, "N/A²"],
    ["Gas constant", "R", 8.314462618, "J/(mol·K)"],
    ["Faraday constant", "F", 96485.33212, "C/mol"],
    ["Stefan-Boltzmann", "σ", 5.670374419e-8, "W/(m²K⁴)"],
    ["Fine structure", "α", 7.2973525693e-3, "—"],
    ["Atomic mass unit", "u", 1.6605390666e-27, "kg"],
    ["Electronvolt", "eV", 1.602176634e-19, "J"],
    ["Standard gravity", "g", 9.80665, "m/s²"],
    ["Atmosphere", "atm", 101325, "Pa"],
    ["Parsec", "pc", 3.085677581e16, "m"]
  ];
  // unit -> factor to base unit. temp handled specially.
  var UNITS = {
    length: { m: 1, km: 1000, cm: 0.01, mm: 0.001, um: 1e-6, nm: 1e-9, mi: 1609.34, yd: 0.9144, ft: 0.3048, in: 0.0254, nmi: 1852, au: 1.496e11, ly: 9.4607e15 },
    mass: { kg: 1, g: 0.001, mg: 1e-6, t: 1000, lb: 0.453592, oz: 0.0283495 },
    time: { s: 1, ms: 0.001, min: 60, h: 3600, day: 86400, week: 604800, year: 31557600 },
    data: { B: 1, KB: 1024, MB: 1048576, GB: 1073741824, TB: 1099511627776 },
    speed: { "m/s": 1, "km/h": 0.277778, mph: 0.44704, "ft/s": 0.3048, knot: 0.514444 },
    area: { m2: 1, cm2: 0.0001, km2: 1e6, ha: 10000, acre: 4046.86, ft2: 0.092903, mi2: 2589988 },
    volume: { L: 1, mL: 0.001, m3: 1000, cm3: 0.001, gal: 3.78541, qt: 0.946353, pint: 0.473176, "fl-oz": 0.0295735 },
    energy: { J: 1, kJ: 1000, cal: 4.184, kcal: 4184, eV: 1.602176634e-19, kWh: 3.6e6, BTU: 1055.06 },
    pressure: { Pa: 1, kPa: 1000, bar: 100000, atm: 101325, mmHg: 133.322, psi: 6894.76 },
    angle: { deg: 1, rad: 57.29578, grad: 0.9, turn: 360 }
  };
  var UNIT_ALIASES = {
    meter: "m", meters: "m", metre: "m", metres: "m", kilometer: "km", kilometers: "km", kilometre: "km",
    centimetre: "cm", centimeter: "cm", millimeter: "mm", millimetre: "mm", micrometer: "um", micrometers: "um",
    mile: "mi", miles: "mi", yard: "yd", yards: "yd", feet: "ft", foot: "ft", inch: "in", inches: "in",
    kilogram: "kg", kilograms: "kg", gram: "g", grams: "g", milligram: "mg", tonne: "t", ton: "t",
    pound: "lb", pounds: "lb", ounce: "oz", ounces: "oz",
    second: "s", seconds: "s", millisecond: "ms", minute: "min", minutes: "min", hour: "h", hours: "h",
    day: "day", days: "day", byte: "B", bytes: "B", kilobyte: "KB", megabyte: "MB", gigabyte: "GB",
    celsius: "C", fahrenheit: "F", kelvin: "K", litre: "L", liter: "L", litres: "L", gallon: "gal", gallons: "gal",
    joule: "J", joules: "J", calorie: "cal", calories: "cal", degree: "deg", degrees: "deg", radian: "rad", radians: "rad"
  };
  window.OFFLINE_DATA = { ELEMENTS: ELEMENTS, CONSTANTS: CONSTANTS, UNITS: UNITS, UNIT_ALIASES: UNIT_ALIASES };
})();
