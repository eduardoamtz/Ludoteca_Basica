/**
 * @swagger
 * tags:
 *   name: Juegos
 *   description: Endpoints de juegos
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Juego:
 *       type: object
 *       required:
 *        - nombre:
 *        - categoria:
 *        - edad_minima:
 *        - cantidad:
 *       properties:
 *         nombre:
 *           type: string
 *           example: "Cubo Rubik"
 *         categoria:
 *           type: string
 *           example: "Destreza mental"
 *         edad_minima:
 *           type: number
 *           example: 10
 *         disponible:
 *           type: boolean
 *           example: true
 *         cantidad:
 *           type: number
 *           example: 3
 */

/**
 * @swagger
 * /api/juegos:
 *   get:
 *     summary: Obtener todos los juegos
 *     tags: [Juegos]
 *     responses:
 *       200:
 *         description: Lista de juegos
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Juego'
 */

/**
 * @swagger
 * /api/juegos/{id}:
 *   get:
 *     summary: Obtener un juego por ID
 *     tags: [Juegos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Juego encontrado
 *       500:
 *         description: Error en el servidor
 */

/**
 * @swagger
 * /api/juegos:
 *   post:
 *     summary: Crear un juego
 *     tags: [Juegos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Juego'
 *     responses:
 *       201:
 *         description: Juego creado
 *       500:
 *         description: Error en el servidor
 */

/**
 * @swagger
 * /api/juegos/{id}:
 *   put:
 *     summary: Actualizar un juego
 *     tags: [Juegos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *        required: true
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/schemas/Juego'
 *     responses:
 *       200:
 *         description: Juego actualizado
 *       500:
 *         description: Error en el servidor
 */
