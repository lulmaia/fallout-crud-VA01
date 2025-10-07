import CharacterService from "../src/services/CharacterService.js";

let service;

beforeEach(() => {
    service = new CharacterService();
});

test("Deve criar um novo personagem", () => {
    const c = service.create("Raul Tejada", "Brotherhood of Steel", 20);
    expect(c.id).toBe(1);
    expect(c.name).toBe("Raul Tejada");
});

test("Deve listar personagens", () => {
    service.create("Raul Tejada", "Brotherhood of Steel", 20);
    service.create("Piper Wright", "Diamond City", 15);
    expect(service.list().length).toBe(2);
});

test("Deve encontrar personagem por ID", () => {
    const created = service.create("Nick Valentine", "Synth", 25);
    const found = service.getById(created.id);
    expect(found.name).toBe("Nick Valentine");
});

test("Deve atualizar personagem", () => {
    const c = service.create("Codsworth", "Vault 111", 10);

    // Atualizando level
    let updated = service.update(c.id, { level: 12 });
    expect(updated.level).toBe(12);

    // Atualizando name
    updated = service.update(c.id, { name: "Codsworth Updated" });
    expect(updated.name).toBe("Codsworth Updated");

    // Atualizando faction
    updated = service.update(c.id, { faction: "New Faction" });
    expect(updated.faction).toBe("New Faction");

    // Atualizando múltiplos campos
    updated = service.update(c.id, { name: "Final Name", faction: "Final Faction", level: 99 });
    expect(updated.name).toBe("Final Name");
    expect(updated.faction).toBe("Final Faction");
    expect(updated.level).toBe(99);
});

test("Deve deletar personagem", () => {
    const c = service.create("Dogmeat", "Companion", 5);
    const deleted = service.delete(c.id);
    expect(deleted.name).toBe("Dogmeat");
    expect(service.list().length).toBe(0);
});

test("Deve lançar erro ao criar com dados inválidos", () => {
    expect(() => service.create("", "", "level")).toThrow();
});

test("Deve lançar erro ao tentar deletar personagem inexistente", () => {
    expect(() => service.delete(99)).toThrow("Personagem não encontrado.");
});
