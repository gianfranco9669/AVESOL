import {
  categorias,
  destacados,
  diferenciales,
  metricas,
  navegacion,
  procesos,
  segmentos,
  testimonios
} from './datos';

const iconos = {
  frio: `
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 2h2v6.17l2.59-2.58L17 7l-4 4-4-4 1.41-1.41L11 8.17V2Zm-8 9h6v2H3v-2Zm12 0h6v2h-6v-2ZM7 17l1.41-1.41L11 18.17V12h2v6.17l2.59-2.58L17 17l-4 4-4-4Zm4-2.25 1 1.73 1-1.73L12 13l-1 1.75Z"/></svg>
  `,
  caja: `
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 3 6.5v11L12 22l9-4.5v-11L12 2Zm0 2.18 6.32 3.16L12 10.5 5.68 7.34 12 4.18ZM5 9.02l6 3v7.28l-6-3V9.02Zm14 7.28-6 3v-7.28l6-3v7.28Z"/></svg>
  `,
  camion: `
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h11v8h2.59L19 16V9h-3V5h3.83L22 8.17V18h-2a3 3 0 1 1-6 0H10a3 3 0 1 1-6 0H2V7a2 2 0 0 1 1-2Zm4 14a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm10 0a1 1 0 1 0 .001-2.001A1 1 0 0 0 17 19Z"/></svg>
  `,
  escudo: `
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 4 5v6c0 5.55 3.84 10.74 8 12 4.16-1.26 8-6.45 8-12V5l-8-3Zm-1 14-4-4 1.41-1.41L11 13.17l4.59-4.58L17 10l-6 6Z"/></svg>
  `,
  usuarios: `
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 11c1.66 0 2.99-1.79 2.99-4S17.66 3 16 3s-3 1.79-3 4 1.34 4 3 4Zm-8 0c1.66 0 2.99-1.79 2.99-4S9.66 3 8 3 5 4.79 5 7s1.34 4 3 4Zm0 2c-2.33 0-7 1.17-7 3.5V20h14v-3.5C15 14.17 10.33 13 8 13Zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.94 1.97 3.45V20h6v-3.5c0-2.33-4.67-3.5-7-3.5Z"/></svg>
  `,
  mensaje: `
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v15l-4-3H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm2 4v2h12V8H6Zm0 4v2h8v-2H6Z"/></svg>
  `,
  ubicacion: `
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z"/></svg>
  `
};

const tarjetaCategoria = ({ nombre, descripcion }, indice) => `
  <article class="tarjeta categoria">
    <span class="indice">0${indice + 1}</span>
    <h3>${nombre}</h3>
    <p>${descripcion}</p>
    <a href="#contacto" class="enlace-secundario">Solicitar información</a>
  </article>
`;

const tarjetaDiferencial = ({ titulo, detalle }, icono) => `
  <article class="tarjeta diferencial">
    <div class="icono">${icono}</div>
    <h3>${titulo}</h3>
    <p>${detalle}</p>
  </article>
`;

const tarjetaDestacado = ({ nombre, descripcion, etiqueta }) => `
  <article class="tarjeta destacado">
    <span class="chip">${etiqueta}</span>
    <h3>${nombre}</h3>
    <p>${descripcion}</p>
    <a href="#contacto" class="enlace-secundario">Pedir catálogo</a>
  </article>
`;

const lineaProceso = ({ paso, titulo, descripcion }) => `
  <article class="paso-proceso">
    <span>${paso}</span>
    <div>
      <h3>${titulo}</h3>
      <p>${descripcion}</p>
    </div>
  </article>
`;

const tarjetaTestimonio = ({ empresa, texto }) => `
  <article class="tarjeta testimonio">
    <p>“${texto}”</p>
    <strong>${empresa}</strong>
  </article>
`;

const aplicacion = document.querySelector('#aplicacion');

aplicacion.innerHTML = `
  <header class="encabezado" id="inicio">
    <div class="barra-superior contenedor">
      <a href="#inicio" class="marca" aria-label="AVESOL inicio">
        <span class="marca-isotipo">AV</span>
        <span class="marca-texto">
          <strong>AVESOL</strong>
          <small>Comercialización alimenticia</small>
        </span>
      </a>
      <nav class="navegacion" aria-label="Principal">
        ${navegacion
          .map(([etiqueta, ancla]) => `<a href="${ancla}">${etiqueta}</a>`)
          .join('')}
      </nav>
      <a href="#contacto" class="boton boton-primario boton-nav">Consulta comercial</a>
      <button class="boton-menu" type="button" aria-expanded="false" aria-label="Abrir menú">
        <span></span><span></span><span></span>
      </button>
    </div>
  </header>

  <main>
    <section class="hero seccion">
      <div class="contenedor grilla-hero">
        <div class="hero-texto">
          <span class="eyebrow">Distribución profesional de alimentos congelados</span>
          <h1>Abastecimiento comercial con stock, cadena de frío y respaldo operativo.</h1>
          <p class="hero-descripcion">
            En AVESOL desarrollamos soluciones de comercialización para supermercados, distribuidores,
            comercios y gastronomía que necesitan continuidad, respuesta y una propuesta seria en
            productos congelados.
          </p>
          <div class="acciones">
            <a href="#contacto" class="boton boton-primario">Solicitar catálogo</a>
            <a href="#productos" class="boton boton-secundario">Ver líneas de producto</a>
          </div>
          <div class="metricas">
            ${metricas
              .map(
                ({ valor, etiqueta }) => `
                  <article>
                    <strong>${valor}</strong>
                    <span>${etiqueta}</span>
                  </article>
                `
              )
              .join('')}
          </div>
        </div>
        <div class="hero-visual" aria-label="Escena ilustrada de productos congelados y logística">
          <div class="hero-panel hero-panel-principal">
            <span>Operación B2B</span>
            <h2>Productos congelados para una cadena de abastecimiento confiable.</h2>
            <p>Soluciones pensadas para volumen, reposición y atención comercial sostenida.</p>
          </div>
          <div class="hero-panel hero-panel-secundario panel-frio">
            <div class="icono">${iconos.frio}</div>
            <strong>Cadena de frío</strong>
            <p>Conservación y despacho bajo control.</p>
          </div>
          <div class="hero-panel hero-panel-secundario panel-logistica">
            <div class="icono">${iconos.camion}</div>
            <strong>Distribución</strong>
            <p>Entregas coordinadas para cada canal.</p>
          </div>
          <div class="bloque-foto bloque-foto-1" role="img" aria-label="Cajas de alimentos congelados en cámara de frío"></div>
          <div class="bloque-foto bloque-foto-2" role="img" aria-label="Operación logística y transporte de mercadería"></div>
        </div>
      </div>
    </section>

    <section class="seccion" id="nosotros">
      <div class="contenedor grilla-nosotros">
        <div class="visual-institucional">
          <div class="tarjeta institucional principal">
            <span class="eyebrow">Quiénes somos</span>
            <h2>Una empresa orientada a comercializar y distribuir con criterio de negocio.</h2>
            <p>
              AVESOL acompaña operaciones comerciales que requieren previsibilidad, surtido y capacidad
              de respuesta. Nuestro enfoque está puesto en conectar productos, logística y atención
              comercial para sostener relaciones de largo plazo.
            </p>
          </div>
          <div class="tarjeta institucional secundaria">
            <strong>Presencia comercial</strong>
            <p>Una estructura pensada para abastecer distintos canales con orden, seriedad y continuidad.</p>
          </div>
        </div>
        <div class="contenido-nosotros">
          <span class="eyebrow">Sobre AVESOL</span>
          <h2>Comercialización alimenticia con foco en calidad, abastecimiento y servicio.</h2>
          <p>
            No somos un frigorífico productor: somos una comercializadora/distribuidora que trabaja para
            acercar soluciones concretas a clientes que necesitan mercadería confiable, stock ordenado y
            una atención comercial profesional.
          </p>
          <p>
            Nuestra propuesta combina conocimiento del rubro alimenticio, cuidado de la cadena de frío y
            una lógica de distribución que prioriza el cumplimiento. Así, AVESOL se posiciona como un
            socio comercial para negocios que no pueden detener su operación.
          </p>
          <div class="mini-grid">
            <article>
              <strong>Abastecimiento</strong>
              <p>Planificación de reposición y continuidad comercial para distintas escalas de compra.</p>
            </article>
            <article>
              <strong>Logística</strong>
              <p>Coordinación operativa para que la mercadería llegue en condiciones y a tiempo.</p>
            </article>
            <article>
              <strong>Relación comercial</strong>
              <p>Seguimiento cercano para cotizaciones, pedidos, consultas y expansión de surtido.</p>
            </article>
            <article>
              <strong>Escalabilidad</strong>
              <p>Base preparada para crecer con nuevos productos, fichas técnicas y catálogos detallados.</p>
            </article>
          </div>
        </div>
      </div>
    </section>

    <section class="seccion seccion-alterna" id="productos">
      <div class="contenedor">
        <div class="cabecera-seccion">
          <span class="eyebrow">Líneas de producto</span>
          <h2>Categorías preparadas para abastecer canales comerciales exigentes.</h2>
          <p>
            Una estructura de oferta pensada para responder a supermercados, distribuidores, comercios,
            carnicerías y gastronomía con categorías claras y posibilidad de expansión hacia un catálogo más profundo.
          </p>
        </div>
        <div class="grilla-categorias">
          ${categorias.map(tarjetaCategoria).join('')}
        </div>
      </div>
    </section>

    <section class="seccion" id="diferenciales">
      <div class="contenedor">
        <div class="cabecera-seccion">
          <span class="eyebrow">Por qué elegir AVESOL</span>
          <h2>Una propuesta sólida para clientes que valoran continuidad y cumplimiento.</h2>
          <p>
            Cada punto de nuestra operación está orientado a sostener confianza comercial: desde la calidad
            de la mercadería hasta la coordinación logística y la respuesta del equipo.
          </p>
        </div>
        <div class="grilla-diferenciales">
          ${diferenciales
            .map((item, indice) => tarjetaDiferencial(item, Object.values(iconos)[indice % 6]))
            .join('')}
        </div>
      </div>
    </section>

    <section class="seccion seccion-soluciones" id="soluciones">
      <div class="contenedor grilla-soluciones">
        <div>
          <span class="eyebrow">Soluciones para tu negocio</span>
          <h2>Trabajamos junto a quienes necesitan una operación de compra más simple y confiable.</h2>
          <p>
            AVESOL está preparada para acompañar negocios con necesidades recurrentes de abastecimiento,
            demanda sostenida y búsqueda de un proveedor comercial que entienda los tiempos reales del mercado.
          </p>
          <a href="#contacto" class="boton boton-primario">Hablar con ventas</a>
        </div>
        <div class="lista-segmentos">
          ${segmentos
            .map(
              (segmento) => `
                <article>
                  <span></span>
                  <p>${segmento}</p>
                </article>
              `
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="seccion seccion-alterna" id="catalogo">
      <div class="contenedor">
        <div class="cabecera-seccion entre-lineas">
          <div>
            <span class="eyebrow">Destacados y catálogo</span>
            <h2>Una base visual lista para evolucionar hacia catálogo digital, fichas o PDF comercial.</h2>
          </div>
          <p>
            Esta sección deja preparada una lógica escalable para cargar productos destacados, especificaciones,
            presentaciones, marcas comercializadas y futuras descargas de catálogo.
          </p>
        </div>
        <div class="grilla-destacados">
          ${destacados.map(tarjetaDestacado).join('')}
        </div>
      </div>
    </section>

    <section class="seccion" id="logistica">
      <div class="contenedor grilla-logistica">
        <div>
          <span class="eyebrow">Proceso y abastecimiento</span>
          <h2>Cómo trabajamos para sostener una experiencia comercial ordenada.</h2>
          <p>
            Diseñamos un flujo operativo que combina selección comercial, resguardo del producto,
            coordinación logística y seguimiento posterior para sostener relaciones más eficientes con cada cliente.
          </p>
        </div>
        <div class="linea-tiempo">
          ${procesos.map(lineaProceso).join('')}
        </div>
      </div>
    </section>

    <section class="seccion seccion-confianza">
      <div class="contenedor">
        <div class="cabecera-seccion">
          <span class="eyebrow">Confianza comercial</span>
          <h2>Estructura preparada para mostrar testimonios, tipos de clientes o marcas asociadas.</h2>
          <p>
            Hasta contar con validaciones reales, dejamos una estructura editorial sobria para reflejar la
            experiencia de distintos perfiles de cliente y reforzar credibilidad institucional.
          </p>
        </div>
        <div class="grilla-testimonios">
          ${testimonios.map(tarjetaTestimonio).join('')}
        </div>
      </div>
    </section>

    <section class="seccion cta-final">
      <div class="contenedor caja-cta">
        <div>
          <span class="eyebrow">Impulsá tu abastecimiento</span>
          <h2>Solicitá catálogo, consultá precios o iniciá una relación comercial con AVESOL.</h2>
        </div>
        <div class="acciones">
          <a href="#contacto" class="boton boton-primario">Pedir catálogo</a>
          <a href="https://wa.me/5491112345678" class="boton boton-secundario" target="_blank" rel="noreferrer">WhatsApp comercial</a>
        </div>
      </div>
    </section>

    <section class="seccion seccion-contacto" id="contacto">
      <div class="contenedor grilla-contacto">
        <div class="contacto-info">
          <span class="eyebrow">Contacto</span>
          <h2>Canales abiertos para consultas comerciales y pedidos de información.</h2>
          <p>
            Compartinos tu tipo de negocio, volumen estimado o categorías de interés. Nuestro equipo puede
            ayudarte a evaluar una propuesta comercial alineada a tu operación.
          </p>
          <div class="datos-contacto">
            <article>
              <div class="icono">${iconos.mensaje}</div>
              <div>
                <strong>Email</strong>
                <a href="mailto:comercial@avesol.com.ar">comercial@avesol.com.ar</a>
              </div>
            </article>
            <article>
              <div class="icono">${iconos.usuarios}</div>
              <div>
                <strong>WhatsApp</strong>
                <a href="https://wa.me/5491112345678" target="_blank" rel="noreferrer">+54 9 11 1234 5678</a>
              </div>
            </article>
            <article>
              <div class="icono">${iconos.ubicacion}</div>
              <div>
                <strong>Ubicación operativa</strong>
                <p>Área metropolitana de Buenos Aires · Cobertura a coordinar según canal y volumen.</p>
              </div>
            </article>
          </div>
        </div>

        <div class="panel-contacto">
          <form class="formulario" aria-label="Formulario de contacto comercial">
            <div class="campo">
              <label for="nombre">Nombre y apellido</label>
              <input id="nombre" name="nombre" type="text" placeholder="Tu nombre" />
            </div>
            <div class="dos-columnas">
              <div class="campo">
                <label for="empresa">Empresa</label>
                <input id="empresa" name="empresa" type="text" placeholder="Nombre de tu empresa" />
              </div>
              <div class="campo">
                <label for="rubro">Rubro</label>
                <select id="rubro" name="rubro">
                  <option>Seleccionar</option>
                  <option>Mayorista / Distribuidor</option>
                  <option>Supermercado / Autoservicio</option>
                  <option>Gastronomía</option>
                  <option>Comercio minorista</option>
                </select>
              </div>
            </div>
            <div class="dos-columnas">
              <div class="campo">
                <label for="email">Email</label>
                <input id="email" name="email" type="email" placeholder="nombre@empresa.com" />
              </div>
              <div class="campo">
                <label for="telefono">Teléfono</label>
                <input id="telefono" name="telefono" type="tel" placeholder="+54 9 ..." />
              </div>
            </div>
            <div class="campo">
              <label for="mensaje">Consulta</label>
              <textarea id="mensaje" name="mensaje" rows="5" placeholder="Contanos qué categorías te interesan, zona de entrega y volumen estimado."></textarea>
            </div>
            <button class="boton boton-primario" type="submit">Enviar consulta</button>
            <small>Formulario de demostración listo para integrarse con email, CRM o WhatsApp.</small>
          </form>
          <div class="mapa-placeholder" role="img" aria-label="Mapa ilustrativo de cobertura logística de AVESOL">
            <span>Cobertura logística</span>
            <strong>AMBA y expansión regional</strong>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="pie">
    <div class="contenedor grilla-footer">
      <div>
        <a href="#inicio" class="marca marca-footer">
          <span class="marca-isotipo">AV</span>
          <span class="marca-texto">
            <strong>AVESOL</strong>
            <small>Comercialización alimenticia</small>
          </span>
        </a>
        <p>
          Web institucional preparada para comunicar solidez comercial, categorías de producto y canales de contacto.
        </p>
      </div>
      <div>
        <h3>Navegación</h3>
        <div class="footer-links">
          ${navegacion.map(([etiqueta, ancla]) => `<a href="${ancla}">${etiqueta}</a>`).join('')}
        </div>
      </div>
      <div>
        <h3>Contacto comercial</h3>
        <div class="footer-links">
          <a href="mailto:comercial@avesol.com.ar">comercial@avesol.com.ar</a>
          <a href="https://wa.me/5491112345678" target="_blank" rel="noreferrer">WhatsApp</a>
          <a href="#contacto">Formulario de consulta</a>
        </div>
      </div>
    </div>
    <div class="subpie contenedor">
      <span>© 2026 AVESOL. Todos los derechos reservados.</span>
      <span>Diseño corporativo para comercialización y distribución de congelados.</span>
    </div>
  </footer>
`;

const botonMenu = document.querySelector('.boton-menu');
const navegacionElemento = document.querySelector('.navegacion');
const formulario = document.querySelector('.formulario');

botonMenu?.addEventListener('click', () => {
  const activo = navegacionElemento.classList.toggle('abierta');
  botonMenu.setAttribute('aria-expanded', String(activo));
});

navegacionElemento?.querySelectorAll('a').forEach((enlace) => {
  enlace.addEventListener('click', () => {
    navegacionElemento.classList.remove('abierta');
    botonMenu?.setAttribute('aria-expanded', 'false');
  });
});

formulario?.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const boton = formulario.querySelector('button');
  const etiquetaOriginal = boton.textContent;
  boton.textContent = 'Consulta preparada';
  boton.disabled = true;

  setTimeout(() => {
    boton.textContent = etiquetaOriginal;
    boton.disabled = false;
    formulario.reset();
  }, 1800);
});
