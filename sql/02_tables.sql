-- ===========================================
-- HALF OF FIRE
-- Creación de Tablas
-- ===========================================

CREATE TABLE usuario (

    id_usuario INTEGER GENERATED ALWAYS AS IDENTITY,

    nombre_usuario VARCHAR(50) NOT NULL,

    correo VARCHAR(100) NOT NULL,

    contrasena VARCHAR(255) NOT NULL,

    CONSTRAINT pk_usuario
        PRIMARY KEY (id_usuario),

    CONSTRAINT uq_usuario_nombre
        UNIQUE (nombre_usuario),

    CONSTRAINT uq_usuario_correo
        UNIQUE (correo)

);

CREATE TABLE clase_personaje (

    id_clase INTEGER GENERATED ALWAYS AS IDENTITY,

    nombre VARCHAR(30) NOT NULL,

    vida_base INTEGER NOT NULL,

    ataque_base INTEGER NOT NULL,

    defensa_base INTEGER NOT NULL,

    velocidad_base INTEGER NOT NULL,

    oro_inicial INTEGER NOT NULL,

    CONSTRAINT pk_clase_personaje
        PRIMARY KEY (id_clase),

    CONSTRAINT uq_clase_nombre
        UNIQUE (nombre)

);

CREATE TABLE personaje (

    id_personaje INTEGER GENERATED ALWAYS AS IDENTITY,

    id_usuario INTEGER NOT NULL,

    id_clase INTEGER NOT NULL,

    nombre VARCHAR(50) NOT NULL,

    nivel INTEGER NOT NULL DEFAULT 1,

    experiencia INTEGER NOT NULL DEFAULT 0,

    oro INTEGER NOT NULL,

    vida_actual INTEGER NOT NULL,

    CONSTRAINT pk_personaje
        PRIMARY KEY (id_personaje),

    CONSTRAINT fk_personaje_usuario
        FOREIGN KEY (id_usuario)
        REFERENCES usuario(id_usuario),

    CONSTRAINT fk_personaje_clase
        FOREIGN KEY (id_clase)
        REFERENCES clase_personaje(id_clase)

);

CREATE TABLE inventario (

    id_inventario INTEGER GENERATED ALWAYS AS IDENTITY,

    id_personaje INTEGER NOT NULL,

    capacidad_maxima INTEGER NOT NULL,

    CONSTRAINT pk_inventario
        PRIMARY KEY (id_inventario),

    CONSTRAINT uq_inventario_personaje
        UNIQUE (id_personaje),

    CONSTRAINT fk_inventario_personaje
        FOREIGN KEY (id_personaje)
        REFERENCES personaje(id_personaje)

);

CREATE TABLE item (

    id_item INTEGER GENERATED ALWAYS AS IDENTITY,

    nombre VARCHAR(80) NOT NULL,

    descripcion TEXT NOT NULL,

    rareza rareza_item NOT NULL,

    valor_compra INTEGER NOT NULL,

    valor_venta INTEGER NOT NULL,

    CONSTRAINT pk_item
        PRIMARY KEY (id_item),

    CONSTRAINT chk_item_valor_compra
        CHECK (valor_compra >= 0),

    CONSTRAINT chk_item_valor_venta
        CHECK (valor_venta >= 0)

);

CREATE TABLE arma (

    id_item INTEGER,

    tipo_arma tipo_arma NOT NULL,

    ataque INTEGER NOT NULL,

    CONSTRAINT pk_arma
        PRIMARY KEY (id_item),

    CONSTRAINT fk_arma_item
        FOREIGN KEY (id_item)
        REFERENCES item(id_item)
        ON DELETE CASCADE,

    CONSTRAINT chk_arma_ataque
        CHECK (ataque >= 0)

);

CREATE TABLE arma (

    id_item INTEGER,

    tipo_arma tipo_arma NOT NULL,

    ataque INTEGER NOT NULL,

    CONSTRAINT pk_arma
        PRIMARY KEY (id_item),

    CONSTRAINT fk_arma_item
        FOREIGN KEY (id_item)
        REFERENCES item(id_item)
        ON DELETE CASCADE,

    CONSTRAINT chk_arma_ataque
        CHECK (ataque >= 0)

);

CREATE TABLE slot_inventario (

    id_slot INTEGER GENERATED ALWAYS AS IDENTITY,

    id_inventario INTEGER NOT NULL,

    id_item INTEGER NOT NULL,

    cantidad INTEGER NOT NULL,

    equipado BOOLEAN NOT NULL DEFAULT FALSE,

    CONSTRAINT pk_slot_inventario
        PRIMARY KEY (id_slot),

    CONSTRAINT fk_slot_inventario_inventario
        FOREIGN KEY (id_inventario)
        REFERENCES inventario(id_inventario)
        ON DELETE CASCADE,

    CONSTRAINT fk_slot_inventario_item
        FOREIGN KEY (id_item)
        REFERENCES item(id_item),

    CONSTRAINT chk_slot_cantidad
        CHECK (cantidad > 0)

);

CREATE TABLE enemigo (

    id_enemigo INTEGER GENERATED ALWAYS AS IDENTITY,

    nombre VARCHAR(80) NOT NULL,

    descripcion TEXT NOT NULL,

    nivel INTEGER NOT NULL,

    vida_maxima INTEGER NOT NULL,

    ataque INTEGER NOT NULL,

    defensa INTEGER NOT NULL,

    velocidad INTEGER NOT NULL,

    oro_otorgado INTEGER NOT NULL,

    experiencia_otorgada INTEGER NOT NULL,

    CONSTRAINT pk_enemigo
        PRIMARY KEY (id_enemigo),

    CONSTRAINT chk_enemigo_nivel
        CHECK (nivel >= 1),

    CONSTRAINT chk_enemigo_vida
        CHECK (vida_maxima > 0),

    CONSTRAINT chk_enemigo_ataque
        CHECK (ataque >= 0),

    CONSTRAINT chk_enemigo_defensa
        CHECK (defensa >= 0),

    CONSTRAINT chk_enemigo_velocidad
        CHECK (velocidad >= 0),

    CONSTRAINT chk_enemigo_oro
        CHECK (oro_otorgado >= 0),

    CONSTRAINT chk_enemigo_exp
        CHECK (experiencia_otorgada >= 0)

);