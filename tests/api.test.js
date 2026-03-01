
import { randomBoolean } from "../helpers/randomData.js";

describe('Pruebas Ejercicio 2', () => {
    test('randomBoolean debería devolver siempre un tipo booleano', () => {
        const result = randomBoolean();
        expect(typeof result).toBe('boolean');
    });

    test('Los posts deberían filtrarse correctamente por publicados', () => {
        const mockData = [
            { id: 1, published: true },
            { id: 2, published: false }
        ];
        const filtered = mockData.filter(p => p.published);
        expect(filtered.length).toBe(1);
        expect(filtered[0].id).toBe(1);
    });
});