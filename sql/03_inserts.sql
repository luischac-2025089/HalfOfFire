-- ===========================================
-- CLASES DE PERSONAJE
-- ===========================================

INSERT INTO clase_personaje (
    nombre,
    vida_base,
    ataque_base,
    defensa_base,
    velocidad_base,
    oro_inicial
)
VALUES
('Caballero', 120, 15, 12, 8, 100),
('Bárbaro',   140, 18, 8,  7, 100),
('Arquero',   90,  14, 8,  15,100),
('Mago',      80,  20, 5,  12,100),
('Asesino',   95,  16, 7,  18,100);