function isBorn19th(person) {
  return person.birthYear != null && person.birthYear < 1900;
}

function century19People() {
  return PEOPLE_SEEN.filter(isBorn19th);
}
