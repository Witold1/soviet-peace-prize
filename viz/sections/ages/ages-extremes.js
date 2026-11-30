var AGE_EXTREME_CACHE = null;

function ageYearsRounded(person) {
  return Math.round(Number(person.age));
}

function ageExtremeSets() {
  if (AGE_EXTREME_CACHE) return AGE_EXTREME_CACHE;
  var ranked = PEOPLE_SEEN.slice().sort(function (a, b) {
    return a.age - b.age;
  });
  // Round to whole years so cutoffs read cleanly: Davis 35.3 → 35, Kent 84.9 → 85.
  AGE_EXTREME_CACHE = {
    young: ranked.filter(function (person) { return ageYearsRounded(person) <= 35; }),
    old: ranked.filter(function (person) { return ageYearsRounded(person) >= 85; }).reverse()
  };
  return AGE_EXTREME_CACHE;
}

function ageExtremeHas(list, person) {
  if (!person || !list) return false;
  for (var i = 0; i < list.length; i++) {
    if (list[i].i === person.i) return true;
  }
  return false;
}

function isAgeYoungExtreme(person) {
  return ageExtremeHas(ageExtremeSets().young, person);
}

function isAgeOldExtreme(person) {
  return ageExtremeHas(ageExtremeSets().old, person);
}
