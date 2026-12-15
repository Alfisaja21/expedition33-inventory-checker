
function findAscii(bytes,needle,start=0){
  const n=[...new TextEncoder().encode(needle)];
  outer:for(let i=start;i<=bytes.length-n.length;i++){for(let j=0;j<n.length;j++)if(bytes[i+j]!==n[j])continue outer;return i;}return -1;
}

function findAllAscii(bytes,needle){
  const out=[];let p=0;
  while(true){
    const i=findAscii(bytes,needle,p);
    if(i<0)break;
    out.push(i);p=i+1;
  }
  return out;
}

function readFString(view,bytes,offset){
  if(offset<0||offset+4>bytes.length)return null;
  const len=view.getInt32(offset,true);
  if(len===0)return {value:"",next:offset+4};
  if(len>0&&len<=1024){
    const end=offset+4+len;
    if(end>bytes.length||bytes[end-1]!==0)return null;
    const chunk=bytes.subarray(offset+4,end-1);
    for(const b of chunk)if(b===0||b<0x20||b>0x7e)return null;
    return {value:new TextDecoder("ascii").decode(chunk),next:end};
  }
  if(len<0&&len>=-512){
    const chars=-len,end=offset+4+chars*2;
    if(end>bytes.length||bytes[end-1]!==0||bytes[end-2]!==0)return null;
    const chunk=bytes.subarray(offset+4,end-2);
    let value="";
    for(let i=0;i<chunk.length;i+=2){
      const cp=chunk[i]|(chunk[i+1]<<8);
      if(cp===0||cp<0x20||cp>0x7e)return null;
      value+=String.fromCharCode(cp);
    }
    return {value,next:end};
  }
  return null;
}

function parseMapAt(view,bytes,offset,endLimit){
  if(offset+4>endLimit)return null;
  const count=view.getInt32(offset,true);
  if(count<1||count>5000)return null;
  let p=offset+4;const entries=[];
  for(let i=0;i<count;i++){
    const key=readFString(view,bytes,p);
    if(!key||!key.value||!/^[\x20-\x7E]{1,160}$/.test(key.value))return null;
    p=key.next;
    if(p+4>endLimit)return null;
    const quantity=view.getInt32(p,true);
    p+=4;
    if(quantity<0||quantity>1000000)return null;
    entries.push({id:key.value,quantity});
  }
  return {entries,count,end:p,offset};
}

function parseSave(buffer){
  const bytes=new Uint8Array(buffer);
  if(bytes.length<8)throw new Error("File terlalu kecil untuk menjadi save GVAS yang valid.");
  if(String.fromCharCode(...bytes.subarray(0,4))!=="GVAS")throw new Error("Signature GVAS tidak ditemukan. Pilih file save Expedition 33 yang benar.");
  const markers=findAllAscii(bytes,"InventoryItems");
  if(!markers.length)throw new Error('Properti "InventoryItems" tidak ditemukan.');
  const view=new DataView(buffer);let best=null;
  for(const marker of markers){
    const markerEnd=marker+"InventoryItems".length;
    const nextNotified=findAscii(bytes,"NotifiedObjects",markerEnd);
    const limit=Math.min(bytes.length,markerEnd+131072,nextNotified>=0?nextNotified:bytes.length);
    for(let offset=Math.max(0,markerEnd-8);offset<limit-4;offset++){
      const candidate=parseMapAt(view,bytes,offset,limit);
      if(!candidate)continue;
      const known=candidate.entries.filter(x=>KNOWN_IDS.has(x.id)).length;
      const score=known*10000+candidate.count*100-(offset-markerEnd)*0.01;
      if(!best||score>best.score)best={...candidate,score,marker};
    }
  }
  if(!best)throw new Error('Marker InventoryItems ditemukan, tetapi MapProperty tidak berhasil dibaca.');
  const map=new Map();
  for(const x of best.entries)map.set(x.id,x.quantity);
  if(map.size!==best.count)throw new Error("Map InventoryItems berisi key duplikat; hasil tidak dipakai.");
  return {entries:[...map.entries()].map(([id,quantity])=>({id,quantity})),count:best.count};
}

async function loadSave(file){
  $("status").className="status";
  $("status").textContent="Membaca save secara lokal...";
  try{
    const result=parseSave(await file.arrayBuffer());
    inventory=new Map(result.entries.map(x=>[x.id,x.quantity]));
    totalEntries=result.count;currentFileName=file.name;currentFileSize=file.size;
    const known=[...inventory.keys()].filter(id=>KNOWN_IDS.has(id)).length;
    const excluded=[...inventory.keys()].filter(id=>EXCLUDED_IDS.has(id)).length;
    const unknown=inventory.size-known-excluded;
    $("status").className="status good";
    $("status").textContent=`Berhasil membaca ${result.count} entri InventoryItems. ${known} ID cocok dengan katalog tervalidasi, ${excluded} ID termasuk daftar dikeluarkan, dan ${unknown} ID belum dipetakan.`;
    renderAll();
  }catch(e){
    $("status").className="status error";
    $("status").textContent=e.message||"Gagal membaca save.";
  }
}
