import Character from "../models/Character.js";

export default class CharacterService {
    constructor() {
        this.characters = [];
        this.nextId = 1;
    }

    // Cria um novo personagem
    create(name, faction, level) {
        if (!name || !faction || typeof level !== "number") {
            throw new Error("Dados inválidos para criar personagem.");
        }
        const newCharacter = new Character(this.nextId++, name, faction, level);
        this.characters.push(newCharacter);
        return newCharacter;
    }

    // Retorna a lista de personagens
    list() {
        return this.characters;
    }

    // Retorna um personagem pelo ID
    getById(id) {
        const character = this.characters.find((c) => c.id === id);
        if (!character) throw new Error("Personagem não encontrado.");
        return character;
    }

    // Atualiza um personagem existente
    update(id, data) {
        const character = this.getById(id);
        if (data.name) character.name = data.name;
        if (data.faction) character.faction = data.faction;
        if (data.level && typeof data.level === "number") character.level = data.level;
        return character;
    }

    // Remove um personagem pelo ID
    delete(id) {
        const index = this.characters.findIndex((c) => c.id === id);
        if (index === -1) throw new Error("Personagem não encontrado.");
        const removed = this.characters.splice(index, 1);
        return removed[0];
    }
}
