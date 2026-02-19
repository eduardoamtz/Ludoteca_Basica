/**
 * @swagger
 * tags:
 *   name: Articulos
 *   description: Endpoints de articulos
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Articulo:
 *       type: object
 *       required:
 *         - nombre
 *         - descripcion
 *         - cantidad
 *         - estado
 *       properties:
 *         nombre:
 *           type: string
 *           example: "Pelota Didáctica"
 *         descripcion:
 *           type: string
 *           example: "Pelota para estimulacion"
 *         cantidad:
 *           type: integer
 *           example: 5
 *         estado:
 *           type: string
 *           example: "Disponible"
 */

/**
 * @swagger
 * /api/articulos:
 *   get:
 *     summary: Listar todos los artículos
 *     tags: [Articulos]
 *     responses:
 *       200:
 *         description: Lista de artículos
 *       500:
 *         description: Error interno del servidor
 */


/**
 * @swagger
 * /api/articulos/{id}:
 *   get:
 *     summary: Obtener un artículo por ID
 *     tags: [Articulos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del artículo
 *     responses:
 *       200:
 *         description: Artículo encontrado
 *       404:
 *         description: No encontrado
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /api/articulos:
 *   post:
 *     summary: Registrar un nuevo artículo
 *     tags: [Articulos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Articulo'
 *     responses:
 *       201:
 *         description: Artículo registrado correctamente
 *       500:
 *         description: Error interno del servidor
 */


/**
 * @swagger
 * /api/articulos/{id}:
 *   put:
 *     summary: Actualizar un artículo
 *     tags: [Articulos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del artículo
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Articulo'
 *     responses:
 *       200:
 *         description: Artículo actualizado
 *       500:
 *         description: Error interno del servidor
 */

