const fs=require('node:fs'),{execFileSync}=require('node:child_process');
for(const name of fs.readdirSync(__dirname).filter(f=>f.endsWith('.cjs')&&f!=='run.cjs').sort())execFileSync(process.execPath,[__dirname+'/'+name],{stdio:'inherit'});
