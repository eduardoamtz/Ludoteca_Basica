export const JuegoQueries = {

  crear: `
    INSERT INTO juegos(nombre,categoria,edad_minima,disponible,cantidad)
    VALUES ($1,$2,$3,$4,$5) 
    RETURNING *;
  `,

  listar: `
    SELECT * FROM juegos
    ORDER BY id;
  `,

  buscar: `
      SELECT *
      FROM juegos
      WHERE nombre ILIKE $1
    `,

  obtenerPorId: `
    SELECT * FROM juegos
    WHERE id = $1;
  `,

  actualizar: `
    UPDATE juegos
    SET 
        nombre=$1, 
        categoria=$2, 
        edad_minima=$3, 
        disponible=$4,
        cantidad=$5
    WHERE id=$6 RETURNING *;
  `,

};
