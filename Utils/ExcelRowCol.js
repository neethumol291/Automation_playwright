const XLSX=require('xlsx')
function getCellData(row,col)
{
    const workbook=XLSX.readFile('Testdata/TestData.xlsx')
    const sheet =workbook.Sheets['LoginPage']
    const cellAddress=XLSX.utils.encode_cell({
        r:row-1 ,
        c:col-1
    })
    const cell=sheet[cellAddress]
    return cell?cell.v:undefined  
 }
 module.exports=[getCellData]
  