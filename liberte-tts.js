const assets={"flow_lm_flow_int8.onnx": ["https://huggingface.co/Vincweb/pocket-tts-french-onnx/resolve/84541283b060685dbc7f9f9d8066f4b00235820c/flow_lm_flow_int8.onnx", "edee960ed0d3783bc31c9d3ae182884562193d78bbc3ab28fefa23bd2949e0e4"], "flow_lm_main_int8.onnx": ["https://huggingface.co/Vincweb/pocket-tts-french-onnx/resolve/84541283b060685dbc7f9f9d8066f4b00235820c/flow_lm_main_int8.onnx", "fbdafb5f3f004565114aca628ebf96c4c5c6e861d953f293351c2c585fbc211f"], "mimi_decoder_int8.onnx": ["https://huggingface.co/Vincweb/pocket-tts-french-onnx/resolve/84541283b060685dbc7f9f9d8066f4b00235820c/mimi_decoder_int8.onnx", "b7fd081d6ee991521553a32ffc19981bc40a68042c3219cd1b6845c983c84e21"], "text_embeddings.f16": ["https://huggingface.co/Vincweb/pocket-tts-french-onnx/resolve/84541283b060685dbc7f9f9d8066f4b00235820c/text_embeddings.f16", "00cbfe5ea0e0a93689e07917750cc99193af02800e35190333dbbcef50a6d2af"], "tokenizer.json": ["https://huggingface.co/Vincweb/pocket-tts-french-onnx/resolve/84541283b060685dbc7f9f9d8066f4b00235820c/tokenizer.json", "6211acffe9cb95172f71f0051f18e26ea305b2b32ea00b331ee976551c70887f"], "marius.safetensors": ["https://huggingface.co/kyutai/pocket-tts-without-voice-cloning/resolve/1e08e6a23401048648a9fdcfde2f89348215c2a7/languages/french/embeddings/marius.safetensors", "f2b741148f2bc01f617e0aedfc5767f477b150b36f98490fa49f8ed0a39556fd"], "javert.safetensors": ["https://huggingface.co/kyutai/pocket-tts-without-voice-cloning/resolve/1e08e6a23401048648a9fdcfde2f89348215c2a7/languages/french/embeddings/javert.safetensors", "de53da3263a749289bfed884faab4aba87541133828af506412f88becd3adbc1"], "ort-wasm-simd-threaded.mjs": ["https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0/dist/ort-wasm-simd-threaded.mjs", "30dd851d9c00622940500f71ddd2ff8820c5cb65270816080175b958705385a8"], "ort.wasm.bundle.min.mjs": ["https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0/dist/ort.wasm.bundle.min.mjs", "e53392ea5f0e654acf1866c16564b340661ed5d238f692c3c2bd40b940f924a2"], "ort-wasm-simd-threaded.wasm": ["https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0/dist/ort-wasm-simd-threaded.wasm", "71aef04959c5c1b6de461b6538e2058e306610034a85aad2742d0c7fd4533fe4"], "tokenizers.min.mjs": ["https://cdn.jsdelivr.net/npm/@huggingface/tokenizers@0.2.0/dist/tokenizers.min.mjs", "258e46332101335ce8d95aed7745b19ac3b46d37f3e159a89cf894c2ea9b1d3a"], "lamejs.js": ["https://cdn.jsdelivr.net/npm/@breezystack/lamejs@1.2.7/dist/lamejs.js", "1c5f944911ccf2f6e29ab36c2e568363210ab16f50c0d76077060f40ecf91d28"]},cfg={"language": "french", "sample_rate": 24000, "frame_rate": 12.5, "latent_dim": 32, "conditioning_dim": 1024, "text_embeddings": {"rows": 4001, "dim": 1024, "dtype": "float16"}, "flow_layers": [{"name": "transformer.layers.0.self_attn", "heads": 16, "head_dim": 64}, {"name": "transformer.layers.1.self_attn", "heads": 16, "head_dim": 64}, {"name": "transformer.layers.2.self_attn", "heads": 16, "head_dim": 64}, {"name": "transformer.layers.3.self_attn", "heads": 16, "head_dim": 64}, {"name": "transformer.layers.4.self_attn", "heads": 16, "head_dim": 64}, {"name": "transformer.layers.5.self_attn", "heads": 16, "head_dim": 64}], "mimi_states": [{"name": "decoder.model.0", "key": "previous", "dtype": "float32", "shape": [1, 512, 6]}, {"name": "decoder.model.0", "key": "first", "dtype": "bool", "shape": [1]}, {"name": "decoder.model.2", "key": "partial", "dtype": "float32", "shape": [1, 256, 6]}, {"name": "decoder.model.3.block.1", "key": "previous", "dtype": "float32", "shape": [1, 256, 2]}, {"name": "decoder.model.3.block.1", "key": "first", "dtype": "bool", "shape": [1]}, {"name": "decoder.model.3.block.3", "key": "previous", "dtype": "float32", "shape": [1, 128, 0]}, {"name": "decoder.model.3.block.3", "key": "first", "dtype": "bool", "shape": [1]}, {"name": "decoder.model.5", "key": "partial", "dtype": "float32", "shape": [1, 128, 5]}, {"name": "decoder.model.6.block.1", "key": "previous", "dtype": "float32", "shape": [1, 128, 2]}, {"name": "decoder.model.6.block.1", "key": "first", "dtype": "bool", "shape": [1]}, {"name": "decoder.model.6.block.3", "key": "previous", "dtype": "float32", "shape": [1, 64, 0]}, {"name": "decoder.model.6.block.3", "key": "first", "dtype": "bool", "shape": [1]}, {"name": "decoder.model.8", "key": "partial", "dtype": "float32", "shape": [1, 64, 4]}, {"name": "decoder.model.9.block.1", "key": "previous", "dtype": "float32", "shape": [1, 64, 2]}, {"name": "decoder.model.9.block.1", "key": "first", "dtype": "bool", "shape": [1]}, {"name": "decoder.model.9.block.3", "key": "previous", "dtype": "float32", "shape": [1, 32, 0]}, {"name": "decoder.model.9.block.3", "key": "first", "dtype": "bool", "shape": [1]}, {"name": "decoder.model.11", "key": "previous", "dtype": "float32", "shape": [1, 64, 2]}, {"name": "decoder.model.11", "key": "first", "dtype": "bool", "shape": [1]}, {"name": "decoder_transformer.transformer.layers.0.self_attn", "key": "offset", "dtype": "int64", "shape": [1]}, {"name": "decoder_transformer.transformer.layers.0.self_attn", "key": "cache", "dtype": "float32", "shape": [2, 1, 0, 8, 64]}, {"name": "decoder_transformer.transformer.layers.1.self_attn", "key": "offset", "dtype": "int64", "shape": [1]}, {"name": "decoder_transformer.transformer.layers.1.self_attn", "key": "cache", "dtype": "float32", "shape": [2, 1, 0, 8, 64]}, {"name": "upsample.convtr", "key": "partial", "dtype": "float32", "shape": [1, 512, 16]}], "temperature": 0.3, "eos_threshold": -4.0, "min_frames_before_eos": 6, "tokens_per_second": 3.0, "gen_seconds_padding": 2.0, "frames_after_eos": null, "remove_semicolons": true, "pad_with_spaces_for_short_inputs": false, "replace_characters": {"\"": "", "\u201c": "", "\u201d": "", "\u201e": "", "\u00ab": "", "\u00bb": "", "\u2019": "'", "\u2018": "'", ":": ",", "(": "", ")": "", "[": "", "]": ""}, "sampler_decode_steps": 1, "format": "volume-board/pocket-tts-onnx@1", "models": {"flow_lm_main": "flow_lm_main_int8.onnx", "flow_lm_flow": "flow_lm_flow_int8.onnx", "mimi_decoder": "mimi_decoder_int8.onnx"}, "tokenizer": "tokenizer.json", "append_terminal_punctuation": true, "capitalize_first_letter": true, "max_tokens_per_chunk": 50, "default_voice": "estelle", "voices": {"estelle": {"file": "voices/estelle.f16", "dtype": "float16", "offsets": [154, 154, 154, 154, 154, 154], "origin": "hf://kyutai/tts-voices/unmute-prod-website/developpeuse-3.wav@1fc7395b7e012e2bbebfca14b942a4ef62ccc899"}}, "source": {"weights": "hf://kyutai/pocket-tts-without-voice-cloning/languages/french/model.safetensors@1e08e6a23401048648a9fdcfde2f89348215c2a7", "tokenizer": "hf://kyutai/pocket-tts-without-voice-cloning/languages/french/tokenizer.json@8843db76457a91db32077edf8dfcd1c0e3e755fd", "voice": "hf://kyutai/pocket-tts-without-voice-cloning/languages/french/embeddings/estelle.safetensors@1e08e6a23401048648a9fdcfde2f89348215c2a7"}};
// Pocket TTS by Kyutai, ONNX int8 conversion by Vincweb (CC BY 4.0).
// Local synthesis only. All downloaded assets are pinned by digest.
const status=message=>postMessage({message});
async function get(name){
 const [url,sha]=assets[name],key=new URL('./_modele/'+sha,location.href).href;
 let cache;
 try{cache=await caches.open('digiy-liberte-weights-1')}catch{}
 for(let attempt=0;attempt<2;attempt++){
  let r=await cache?.match(key).catch(()=>null),saved=!!r;
  if(!r)r=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',signal:AbortSignal.timeout(240000)});
  if(!r.ok)throw Error(name+' '+r.status);
  const bytes=await r.arrayBuffer();
  const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),x=>x.toString(16).padStart(2,'0')).join('');
  if(digest===sha){
   if(!saved&&cache)await cache.put(key,new Response(bytes)).catch(()=>{});
   return bytes;
  }
  if(!saved)break;
  await cache.delete(key)
 }
 throw Error('Intégrité '+name)
}
async function moduleFor(name){
 const url=URL.createObjectURL(new Blob([await get(name)],{type:'text/javascript'}));
 try{return await import(url)}finally{URL.revokeObjectURL(url)}
}
const decode=b=>JSON.parse(new TextDecoder().decode(b));
let ort,tokenizer,mp3,main,flow,mimi,emb,voice;
const f=(data,dims)=>new ort.Tensor('float32',data,dims);
function half(x){
 const e=(x>>10)&31,m=x&1023;
 return (x&32768?-1:1)*(e?(1+m/1024)*2**(e-15):m*2**-24)
}
function readVoice(b){
 const n=new DataView(b).getUint32(0,true),hdr=decode(new Uint8Array(b,8,n)),out={};
 cfg.flow_layers.forEach(({name},i)=>{
  for(const kind of ['cache','offset']){
   const {shape,data_offsets:[a,z]}=hdr[name+'/'+kind],T=kind==='offset'?BigInt64Array:Float32Array;
   out[kind+'_'+i]=new ort.Tensor(kind==='offset'?'int64':'float32',new T(b,8+n+a,(z-a)/T.BYTES_PER_ELEMENT),shape)
  }
 });return out
}
async function init(v){
 status('1/4 · Préparation du moteur sur cet appareil…');
 const mods=await Promise.all([moduleFor('ort.wasm.bundle.min.mjs'),moduleFor('tokenizers.min.mjs'),moduleFor('lamejs.js')]);
 ort=mods[0];mp3=new mods[2].Mp3Encoder(1,24000,64);
 ort.env.wasm.numThreads=1;ort.env.wasm.proxy=false;
 ort.env.wasm.wasmPaths={mjs:URL.createObjectURL(new Blob([await get('ort-wasm-simd-threaded.mjs')],{type:'text/javascript'}))};
 ort.env.wasm.wasmPaths.wasm=URL.createObjectURL(new Blob([await get('ort-wasm-simd-threaded.wasm')],{type:'application/wasm'}));
 tokenizer=new mods[1].Tokenizer(decode(await get('tokenizer.json')),{});
 emb=new Uint16Array(await get('text_embeddings.f16'));
 voice=readVoice(await get(v+'.safetensors'));
 const session=async name=>ort.InferenceSession.create(new Uint8Array(await get(name+'_int8.onnx')),{executionProviders:['wasm'],enableCpuMemArena:false,enableMemPattern:false});
 status('2/4 · Chargement du modèle français…');main=await session('flow_lm_main');
 status('3/4 · Préparation de la voix…');flow=await session('flow_lm_flow');
 status('4/4 · Préparation du son…');mimi=await session('mimi_decoder')
}
const carry=(o,names)=>Object.fromEntries(names.map(k=>[k.slice(4),o[k]]));
const ids=t=>tokenizer.encode(t).ids;
function split(text){
 let s=text.normalize('NFC').replace(/DIGIYLYFE/gi,'Didji Laïfe').replace(/DIGIY/gi,'Didji').replace(/;/g,',');
 for(const [a,b] of Object.entries(cfg.replace_characters||{}))s=s.replaceAll(a,b);
 s=s.replace(/\s+/g,' ').trim();
 const parts=[];
 while(s){
  let k=Math.min(195,s.length);
  while(k>1&&ids(s.slice(0,k)).length>49)k=Math.floor(k*.88);
  if(k<s.length){
   const head=s.slice(0,k),end=Math.max(...['. ','! ','? '].map(x=>head.lastIndexOf(x)));
   if(end>25)k=end+1;else if(head.lastIndexOf(' ')>0)k=head.lastIndexOf(' ')
  }
  let part=s.slice(0,k).trim();s=s.slice(k).trim();
  if(!part)continue;
  if(!/[.!?…]$/.test(part))part+='.';
  parts.push(part[0].toUpperCase()+part.slice(1))
 }
 return parts
}
async function speak(part){
 const tokens=ids(part),vec=new Float32Array(tokens.length*1024);
 tokens.forEach((id,j)=>{for(let k=0;k<1024;k++)vec[j*1024+k]=half(emb[id*1024+k])});
 const keys=main.outputNames.slice(2),zero=f(new Float32Array(0),[1,0,1024]);
 let state=carry(await main.run({...voice,sequence:f(new Float32Array(0),[1,0,32]),text_embeddings:f(vec,[1,tokens.length,1024])}),keys);
 let latent=f(new Float32Array(32).fill(NaN),[1,1,32]),frames=[],end=Infinity;
 const from=f(Float32Array.of(0),[1,1]),to=f(Float32Array.of(1),[1,1]);
 const limit=Math.ceil((tokens.length/3+3)*12.5);
 for(let i=0;i<limit;i++){
  const out=await main.run({...state,sequence:latent,text_embeddings:zero});state=carry(out,keys);
  if(out[main.outputNames[1]].data[0]>-4&&i>=6&&!isFinite(end))end=i+(part.split(' ').length<=4?5:3);
  if(i>=end)break;
  const x=Float32Array.from({length:32},()=>Math.sqrt(-.6*Math.log(1-Math.random()))*Math.cos(2*Math.PI*Math.random()));
  const dx=(await flow.run({x:f(x,[1,32]),c:out[main.outputNames[0]],s:from,t:to}))[flow.outputNames[0]].data;
  for(let j=0;j<32;j++)x[j]+=dx[j];
  frames.push(x);latent=f(x,[1,1,32])
 }
 let ms={};
 cfg.mimi_states.forEach(({key,dtype,shape},i)=>{
  const T={float32:Float32Array,int64:BigInt64Array,bool:Uint8Array}[dtype],v=new T(shape.reduce((a,b)=>a*b,1));
  if(key==='first')v.fill(dtype==='int64'?1n:1);
  ms['mimi_'+i]=new ort.Tensor(dtype,v,shape)
 });
 const audio=[];
 for(let i=0;i<frames.length;i+=12){
  const batch=frames.slice(i,i+12),v=new Float32Array(batch.length*32);batch.forEach((x,j)=>v.set(x,j*32));
  const out=await mimi.run({...ms,latent:f(v,[1,batch.length,32])});ms=carry(out,mimi.outputNames.slice(1));audio.push(out[mimi.outputNames[0]].data)
 }
 let peak=0;for(const a of audio)for(const x of a)peak=Math.max(peak,Math.abs(x));
 if(!Number.isFinite(peak)||peak<.0001)throw Error('Signal invalide');
 const gain=Math.min(5,.89/peak);
 for(const a of audio)for(let i=0;i<a.length;i+=1152){
  const p=mp3.encodeBuffer(Int16Array.from(a.subarray(i,i+1152),x=>x*gain*32767));if(p.length)chunks.push(p.slice())
 }
}
const chunks=[];
onmessage=async({data})=>{
 try{
  await init(data.voice);
  const parts=split(data.text);if(!parts.length)throw Error('Texte vide');
  for(let i=0;i<parts.length;i++){status('Création du MP3 · passage '+(i+1)+' sur '+parts.length+' · garde cette page ouverte.');await speak(parts[i])}
  chunks.push(mp3.flush());const blob=new Blob(chunks,{type:'audio/mpeg'});if(blob.size<500)throw Error('MP3 vide');postMessage({blob})
 }catch(e){postMessage({error:String(e.stack).slice(0,650)})}
};
