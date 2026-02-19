export const ArticuloQueries = {

  crear: `
    INSERT INTO articulos(nombre, descripcion, cantidad, estado)
    VALUES ($1,$2,$3,$4)
    RETURNING *;
  `,

  listar: `
    SELECT * FROM articulos
    ORDER BY id;
  `,

  buscar: `
    SELECT *
    FROM articulos
    WHERE nombre ILIKE $1
      OR descripcion ILIKE $1
    `,

  obtenerPorId: `
    SELECT * FROM articulos
    WHERE id = $1;
  `,

  actualizar: `
    UPDATE articulos
    SET nombre=$1,
        descripcion=$2,
        cantidad=$3,
        estado=$4
    WHERE id=$5
    RETURNING *;
  `,

};
