-- ===========================================
-- HALF OF FIRE
-- Tipos ENUM
-- ===========================================

CREATE TYPE tipo_arma AS ENUM (
    'ESPADA',
    'HACHA',
    'ARCO',
    'BASTON',
    'DAGA'
);

CREATE TYPE tipo_armadura AS ENUM (
    'CASCO',
    'PECHERA',
    'GUANTES',
    'BOTAS',
    'ESCUDO'
);

CREATE TYPE tipo_consumible AS ENUM (
    'POCION',
    'COMIDA',
    'BEBIDA',
    'HERRAMIENTA'
);

CREATE TYPE rareza_item AS ENUM (
    'COMUN',
    'POCO_COMUN',
    'RARO',
    'EPICO',
    'LEGENDARIO'
);