function isPosthumous(person) {
  var row = typeof pravdaOccFor === "function" ? pravdaOccFor(person) : null;
  var text = typeof pravdaOccText === "function" ? pravdaOccText(row) : "";
  if (text && text.indexOf("посмертно") !== -1) return true;
  if (person.deathYear == null || !person.announced || person.announced.length < 4) return false;
  var annYear = +person.announced.slice(0, 4);
  if (!annYear) return false;
  return person.deathYear < annYear;
}

function posthumousPeople() {
  return PEOPLE_SEEN.filter(isPosthumous);
}
