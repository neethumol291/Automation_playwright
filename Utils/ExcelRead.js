const XLSX=require('xlsx')

function getTestData(){ //user defined function when we call it .its gives excel data
    const workbook=XLSX.readFile('Testdata/TestData.xlsx')
    const sheet =workbook.Sheets['LoginPage']
    const data=XLSX.utils.sheet_to_json(sheet,{raw:false})

    return data


}
module.exports={getTestData}