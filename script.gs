function start() 
{
  const paraf = DriveApp.getFileById("your_image_id").getBlob();
  const semuaTabel = DocumentApp.getActiveDocument().getBody().getTables();
  aksiFilterisasiTabel(semuaTabel, paraf);
}

function aksiFilterisasiTabel(semuaTabel, paraf) 
{
  for 
  (
    let indeksTabel = 0;
    indeksTabel <= semuaTabel.length;
    indeksTabel++
  ) 
  {
    const tabelSaatIni = semuaTabel[indeksTabel];

    if (tabelSaatIni.getRow(0).getNumCells() <= 2) 
    { 
      continue; 
    }

    if (tabelSaatIni.getRow(0).getCell(2).getText().toLowerCase() !== "paraf instruktur ") 
    { 
      continue; 
    }

    aksiPengisianParaf(tabelSaatIni, paraf);
  }
}

function aksiPengisianParaf(tabel, paraf) 
{
  for 
  (
    let indeksBaris = 1; 
    indeksBaris < tabel.getNumRows(); 
    indeksBaris++
  ) 
  {
    const currentCell = tabel.getRow(indeksBaris).getCell(2);
    const currentCellWidth = currentCell.getWidth();

    currentCell.setWidth(currentCellWidth);

    const image = currentCell.appendImage(paraf);
    image.setWidth(currentCellWidth);
    image.setHeight(currentCellWidth * (image.getWidth() / image.getHeight()))

    console.log("gambar berhasil di ditambah");
  }
}
