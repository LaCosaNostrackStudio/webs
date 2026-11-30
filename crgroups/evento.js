document.querySelector('#plan').addEventListener('submit', event => {
  event.preventDefault();
  const fields = new FormData(event.currentTarget);
  const labels = {tipo:'Tipo de evento',fecha:'Fecha tentativa',lugar:'Lugar',invitados:'Invitados',ideas:'Ambientación'};
  const lines = Array.from(fields, ([key,value]) => labels[key] + ': ' + (value.trim() || 'Por definir'));
  const file = new Blob(['CR Groups · Resumen del evento\n\n' + lines.join('\n')], {type:'text/plain;charset=utf-8'});
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = 'Mi-evento-CR-Groups.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 2000);
});
