import imagenHerramientas from '../assets/blogs/herramientas-basicas.jpeg'
import imagenTaladro from '../assets/blogs/taladro.jpeg'

const blogs = [
  {
    id: 1,
    slug: 'herramientas-basicas-para-el-hogar',
    titulo: '5 herramientas básicas que no pueden faltar en tu hogar',
    fecha: '5 de diciembre de 2026',
    categoria: 'Herramientas',
    imagen: imagenHerramientas,
    resumen:
      'Conoce las herramientas esenciales que te ayudarán a resolver reparaciones y tareas sencillas en casa.',
    contenido: [
      'Tener herramientas básicas en el hogar permite solucionar pequeñas reparaciones y realizar trabajos de mantención.',
      'Un martillo, un juego de destornilladores, un alicate, una huincha de medir y una llave ajustable forman un excelente kit inicial para cualquier hogar.',
      'Al momento de elegir herramientas, es recomendable considerar la calidad de los materiales y utilizar cada herramienta para la función que fue diseñada.',
      'En Ferretería Los Maestros puedes encontrar herramientas y accesorios para tus proyectos y reparaciones.'
    ]
  },
  {
    id: 2,
    slug: 'como-elegir-taladro',
    titulo: '¿Cómo elegir el taladro adecuado para tus proyectos?',
    fecha: '28 de noviembre de 2026',
    categoria: 'Herramientas',
    imagen: imagenTaladro,
    resumen:
      'Conoce las diferencias entre los taladros eléctricos, inalámbricos y percutores para elegir el más adecuado.',
    contenido: [
      'El tipo de taladro que necesitas depende principalmente del material que vas a perforar y de la frecuencia con que utilizarás la herramienta.',
      'Los taladros inalámbricos destacan por su comodidad y movilidad, mientras que los modelos eléctricos permiten trabajar sin depender de una batería.',
      'Para superficies resistentes, como hormigón o ladrillo, un taladro con función percutora puede facilitar el trabajo.',
      'Recuerda utilizar una broca apropiada para cada material y seguir las recomendaciones de seguridad del fabricante.'
    ]
  }
]

export default blogs

// Almacena los dos artículos del blog de Ferretería Los Maestros.
// Cada artículo tiene un identificador y un slug único.
// El slug permite acceder a cada publicación mediante una ruta individual.
// Las imágenes se importan desde la carpeta assets/blogs.
// Cada imagen se reutiliza en el listado y en el artículo completo.