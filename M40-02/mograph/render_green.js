const {chromium}=require('playwright');const {spawn}=require('child_process');
(async()=>{
 const [page_,out,audio,fps,dur]=process.argv.slice(2);
 const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
 await p.goto('file://'+page_); await p.waitForTimeout(2500);
 await p.evaluate(()=>document.fonts.ready);
 await p.addStyleTag({content:`aside{display:none!important}.wrap{display:block!important;padding:0!important;min-height:0!important}
  .holder{width:1080px!important;height:1920px!important}#stage{left:0!important;top:0!important;transform:none!important;background:#00b140!important}#vid{display:none!important}body{margin:0;background:#00b140}
  .g{text-shadow:0 8px 0 #111!important}.ico svg,.ii svg{filter:drop-shadow(0 8px 0 #111)!important}.badge,.week .sq{box-shadow:0 8px 0 #111!important}.cal svg{filter:drop-shadow(0 8px 0 #111)!important}`});
 await p.evaluate(()=>{window.__key=true});
 const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',fps,'-i','-','-i',audio,'-map','0:v','-map','1:a','-c:v','libx264','-preset','slow','-crf','12','-pix_fmt','yuv420p','-tune','animation','-r',fps,'-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',out],{stdio:['pipe','inherit','inherit']});
 const N=Math.round(parseFloat(dur)*parseFloat(fps)); const st=p.locator('#stage');
 for(let i=0;i<N;i++){
   await p.evaluate(x=>window.__frame(x),i/parseFloat(fps));
   const buf=await st.screenshot({type:'png'});
   if(!ff.stdin.write(buf)) await new Promise(r=>ff.stdin.once('drain',r));
   if(i%150===0) console.log('frame',i,'/',N);
 }
 ff.stdin.end(); await new Promise(r=>ff.on('close',r)); await b.close(); console.log('done');
})();
