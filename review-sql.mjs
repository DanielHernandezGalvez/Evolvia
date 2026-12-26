import fs from 'node:fs'
if(process.env.VERCEL_ENV==='preview' && process.env.VERCEL_GIT_COMMIT_REF==='preview-evolvia'){
 const files=fs.readdirSync('drizzle').filter(f=>f.endsWith('.sql'))
 if(files.length!==1)throw Error('Expected initial schema')
 const ddl=fs.readFileSync('drizzle/'+files[0],'utf8')
 if(!ddl.split(';').every(q=>/^(CREATE TABLE |CREATE INDEX |ALTER TABLE .* ADD CONSTRAINT |$)/.test(q.replaceAll('--> statement-breakpoint','').trim())))throw Error('Review schema')
 fs.mkdirSync('public',{recursive:true})
 fs.writeFileSync('public/schema-review.txt',ddl)
}
