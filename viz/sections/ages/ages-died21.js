function isDied21st(person) {
  return person.deathYear != null && person.deathYear >= 2000;
}

function died21People() {
  return PEOPLE_SEEN.filter(isDied21st);
}
