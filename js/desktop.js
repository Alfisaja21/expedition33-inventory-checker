;(() => {
  'use strict'
  const api=window.e33Desktop
  if(!api) return
  const css=document.createElement('link')
  css.rel='stylesheet'
  css.href='css/desktop.css'
  document.head.append(css)
  const bar=document.createElement('section')
  bar.id='e33bar'
  bar.setAttribute('aria-label','Save desktop')
  bar.innerHTML='<strong role="status">Mencari save…</strong>'+
    '<select aria-label="Akun Steam" hidden></select><select aria-label="Slot save" hidden></select>'+
    '<button>Muat ulang sekarang</button><button>Pilih file manual</button>'+
    '<label><input type="checkbox" checked> Perbarui otomatis</label>'+
    '<label><input type="checkbox" checked> Mode rekaman layar</label><label><input type="checkbox" checked> Ikuti slot terbaru</label><output></output>'
  document.body.prepend(bar)
  const [status,accounts,slots,reload,pick,,,,notice]=bar.children
  const [auto,privacy,latest]=bar.querySelectorAll('input')
  let rows=[],active=null,prior=null,time='',saveTime=0,sequence=0,queue=Promise.resolve(),timer,scanning=false,loading=false
  const pause=ms=>new Promise(r=>setTimeout(r,ms))
  const label=row=>privacy.checked ?
    (row.steamId ? row.fileName.replace(/\d{9,}/g,'••••') : 'Manual.sav') : row.fileName
  const account=row=>privacy.checked ? row.steamIdMasked : row.steamId
  function paint(){
    const groups=[...new Set(rows.map(r=>r.steamId))]
    const group=active?.steamId
    const list=rows.filter(r=>r.steamId===group)
    accounts.replaceChildren(...groups.map((id,i)=>new Option(account(rows.find(r=>r.steamId===id)),i)))
    slots.replaceChildren(...list.map((row,i)=>new Option(label(row),i)))
    accounts.hidden=groups.length<2 && !!group || !groups.length
    slots.hidden=!group || (groups.length===1 && list.length<2)
    accounts.selectedIndex=groups.indexOf(group)
    slots.selectedIndex=list.findIndex(r=>r.filePath===active?.filePath)
    if(active && time) status.textContent='Terhubung: '+(group?account(active)+' · ':'')+
      label(active)+' · File diubah '+(saveTime?new Date(saveTime).toLocaleString('id-ID'):'tidak diketahui')+' · Dibaca '+time
  }
  function delta(ids){
    clearTimeout(timer)
    notice.textContent=''
    if(prior){
      const added=ids.filter(id=>!prior.has(id))
      const counts=new Map()
      for(const id of added){
        const item=CATALOG.items.find(x=>x.id===id)
        const name=CATEGORY_BY_ID.get(item?.category)?.label || 'Lainnya'
        counts.set(name,(counts.get(name)||0)+1)
      }
      if(added.length){
        notice.textContent='+'+added.length+' item baru: '+[...counts].map(([k,n])=>k+' '+n).join(', ')
        timer=setTimeout(()=>{notice.textContent=''},9000)
      }
    }
    prior=new Set(ids)
  }
  function load(row){
    if(!row) return
    const token=++sequence
    loading=true
    if(active?.filePath!==row.filePath || row.local) {
      prior=null
      notice.textContent=''
    }
    auto.disabled=!!row.local
    active=row
    time=''
    paint()
    status.textContent='Membaca save…'
    queue=queue.then(async()=>{
      for(let i=0;i<4 && token===sequence;i++){
        try {
          const result=row.local ? {buffer:await row.local.arrayBuffer(),mtimeMs:row.local.lastModified} : await api.readSave(row.filePath)
          const data=result.buffer
          if(token!==sequence) return
          const ids=await window.E33_loadSaveBuffer(data,'Inventory.sav')
          if(token!==sequence) return
          delta(ids)
          saveTime=result.mtimeMs; active.mtimeMs=saveTime; time=new Date().toLocaleTimeString('id-ID'); loading=false
          paint()
          return
        } catch {
          if(i<3) await pause(1000)
        }
      }
      if(token===sequence){
        loading=false
        status.textContent='Save gagal dibaca. Data terakhir tetap ditampilkan.'
        setStatusMessage('Periksa file .sav atau pilih slot lain.','warn')
      }
    })
  }
  async function scan(force=true){
    if(scanning) return
    scanning=true
    try {
      const info=await api.getInfo()
      rows=await api.scanSaves()
      const slotsOnly=rows.filter(r=>/^EXPEDITION_\d+\.sav$/i.test(r.fileName))
      const newest=slotsOnly[0] || rows[0]
      const row=latest.checked ? newest : rows.find(r=>r.filePath===active?.filePath) || rows.find(r=>r.filePath===info.last) || newest
      if(row && (force || row.filePath!==active?.filePath || row.mtimeMs!==saveTime)) load(row)
      else if(row) paint()
      else status.textContent='Folder atau save tidak ditemukan. Pilih file manual.'
    } catch {status.textContent='Pencarian gagal. Pilih file manual.'}
    finally{scanning=false}
  }
  accounts.onchange=()=>{
    latest.checked=false
    const group=[...new Set(rows.map(r=>r.steamId))][accounts.selectedIndex]
    load(rows.find(r=>r.steamId===group))
  }
  slots.onchange=()=>{latest.checked=false;load(rows.filter(r=>r.steamId===active.steamId)[slots.selectedIndex])}
  reload.onclick=()=>active && !active.steamId ? load(active) : scan()
  auto.onchange=()=>api.setWatching(auto.checked).catch(()=>{notice.textContent='Gagal mengatur pembaruan otomatis.'})
  privacy.onchange=paint
  latest.onchange=()=>{if(latest.checked)scan()}
  pick.onclick=async()=>{
    try {
      const filePath=await api.chooseSaveFile()
      if(filePath) {
        latest.checked=false
        auto.disabled=false
        await api.setWatching(auto.checked)
        load(rows.find(r=>r.filePath===filePath) || {filePath,fileName:filePath.split(/[\\/]/).pop()})
      }
    } catch {notice.textContent='Pilih file .sav lokal yang valid, maksimal 50 MiB.'}
  }
  window.addEventListener('e33-local',async e=>{
    const file=e.detail
    if(!(file instanceof File) || !/\.sav$/i.test(file.name) || !file.size || file.size>50*1024**2){
      notice.textContent='File .sav tidak valid.'
      return
    }
    auto.checked=false
    latest.checked=false
    await api.setWatching(false)
    load({local:file,fileName:file.name})
  })
  api.onSaveChanged(()=>{if(auto.checked && !active?.local) latest.checked ? scan(true) : active ? load(active) : scan()})
  setInterval(()=>{if(auto.checked && latest.checked && !active?.local && !loading)scan(false)},5000)
  scan()
})()
