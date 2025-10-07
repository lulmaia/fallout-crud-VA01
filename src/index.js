import CharacterService from "./services/CharacterService.js";

const service = new CharacterService();

console.log("Fallout CRUD");

service.create("Raul Tejada", "Brotherhood of Steel", 20);
service.create("Piper Wright", "Diamond City", 15);

console.log("Lista de personagens:", service.list());
