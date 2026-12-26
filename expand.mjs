// Reconstruct the preview source tree from the browser upload.
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs'
import {dirname} from 'node:path'
for(const [file,contents] of Object.entries(JSON.parse(readFileSync('source.json','utf8')))){
 if(!/^(src|tests)\//.test(file)||file.split('/').includes('..')||file.includes('\\'))throw Error('Invalid path')
 mkdirSync(dirname(file),{recursive:true})
 writeFileSync(file,contents)
}
