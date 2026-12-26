const buscar = selector => document.querySelector(selector);
const servicios = buscar('#servicios');
const formato = new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' });
buscar('time').textContent = new Date().toLocaleDateString('es-PE', { dateStyle: 'long' });

function calcular() {
  let subtotal = 0;
  for (const fila of servicios.children) {
    const [, cantidad, precio] = fila.querySelectorAll('input');
    subtotal += cantidad.valueAsNumber * Math.round(precio.valueAsNumber * 100);
  }
  const tasa = Math.round(buscar('#iva').valueAsNumber * 100);
  const impuesto = Math.round(subtotal * tasa / 10000);
  const valido = !document.querySelector('input[type=number]:invalid');
  const importe = centavos => valido ? formato.format(centavos / 100) : '—';
  buscar('#subtotal').value = importe(subtotal);
  buscar('#impuesto').value = importe(impuesto);
  buscar('#total').value = importe(subtotal + impuesto);
}

function agregar(concepto = '', cantidad = 1, precio = '') {
  const fila = buscar('template').content.firstElementChild.cloneNode(true);
  const campos = fila.querySelectorAll('input');
  campos[0].value = concepto;
  campos[1].value = cantidad;
  campos[2].value = precio;
  fila.querySelector('button').onclick = () => {
    fila.remove();
    calcular();
  };
  servicios.append(fila);
  calcular();
  if (!concepto) campos[0].focus();
}

buscar('#agregar').onclick = () => agregar();
buscar('form').oninput = calcular;
buscar('form').onsubmit = evento => {
  evento.preventDefault();
  window.print();
};

agregar('Diseño de identidad', 1, 4500);
agregar('Fotografía de producto', 6, 350);
agregar('Diseño de menú', 2, 700);

window.addEventListener('beforeprint', () => {
  for (const campo of document.querySelectorAll('input')) {
    campo.parentElement.dataset.valor = campo.value;
  }
});
