const fs=require('node:fs'),path=require('node:path');
const {build}=require('esbuild');
const resolveLocal={
  name:'local-files',
  setup(api){
    api.onResolve({filter:/.*/},({path:id,importer})=>({
      path:require.resolve(id,{paths:[importer?path.dirname(importer):__dirname]}),namespace:'local'
    }));
    api.onLoad({filter:/.*/,namespace:'local'},args=>({
      contents:fs.readFileSync(args.path,'utf8'),
      loader:args.path.endsWith('.html')?'text':'jsx'
    }));
  }
};
async function generate(){
 const result=await build({entryPoints:['./main.jsx'],plugins:[resolveLocal],bundle:true,write:false,minify:true,legalComments:'inline',define:{'process.env.NODE_ENV':'"production"'},target:'es2020'});
 const js=result.outputFiles[0].text.replace(/<\/script/gi,'<\\/script');
 const css=fs.readFileSync('style.css','utf8');
 const licenses=['react','react-dom','scheduler'].map(x=>fs.readFileSync('node_modules/'+x+'/LICENSE','utf8')).join('\n');
 fs.writeFileSync('index.html','<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="Gabriel de Oliveira — desenvolvimento full stack e projetos pessoais."><title>Gabriel de Oliveira · Software</title><style>'+css+'</style><body><div id="root"></div><script>'+js+'</script><!--'+licenses+'--></body></html>');
}
generate().catch(err=>{console.error(err);process.exitCode=1});
