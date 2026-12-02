// Reusable reference-slide source; the live Page is edited through Artifact Session.
export function addTheoryReference(presentation, data) {
  const s = presentation.slides.add();
  s.background.fill = '#fff8ed';
  function text(value, x, y, width, height, size, color = '#271245', bold = false) {
    const shape = s.shapes.add({
      geometry: 'textbox', name: value.split('\n')[0],
      position: {left: x, top: y, width, height},
      fill: 'none', line: {fill: 'none', width: 0},
    });
    shape.text = value;
    shape.text.insets = 0;
    shape.text.style = {fontFamily: 'Arial', fontSize: size, color, bold};
  }
  text(data.subtitle, 70, 25, 1140, 40, 23, '#7550e8', true);
  text(data.title, 65, 75, 1150, 80, 52, '#271245', true);
  const table = s.tables.add({
    rows: data.rows.length, columns: 2, left: 70, top: 185,
    width: 1140, height: 360, columnWidths: [365, 775], values: data.rows,
  });
  table.borders.assign({fill: '#d8c9e2', width: 1});
  for (let r = 0; r < data.rows.length; r++) {
    for (let c = 0; c < 2; c++) {
      const cell = table.getCell(r, c);
      cell.fill = r === 0 ? '#eadef4' : '#fff8ed';
      cell.text.style = {
        fontFamily: 'Arial', fontSize: 24, color: '#271245', bold: r === 0 || c === 0,
      };
    }
  }
  text(data.dataLines.join('\n'), 70, 590, 1140, 75, 25);
  text(data.boundary, 70, 677, 1140, 30, 22, '#7550e8');
  s.speakerNotes.text = data.notes;
  return s;
}
