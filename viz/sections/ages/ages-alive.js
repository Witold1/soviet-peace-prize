function alivePeople() {
  return PEOPLE_SEEN.filter(function (person) { return person.living; });
}
