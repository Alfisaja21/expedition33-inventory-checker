'use strict'
const fs = require('node:fs')
const path = require('node:path')
const wait = require('node:timers/promises').setTimeout
const max = 50 * 1024 ** 2
function check(ok) {
  if (!ok) throw new Error('Save tidak valid atau tidak dapat diakses.')
}
function validSize(s) {
  check(s.isFile() && s.size > 0 && s.size <= max && s.nlink === 1)
}
function validate(root, file, manual = null) {
  check(typeof file === 'string' && path.isAbsolute(file) &&
    !file.split(/[\\/]/).includes('..') && !/^[\\/]{2}/.test(file))
  const full = path.resolve(file)
  check(!full.slice(path.parse(full).root.length).includes(':') &&
    path.extname(full).toLowerCase() === '.sav')
  const dir = path.dirname(full)
  const auto = root && path.dirname(dir) === path.resolve(root) && /^\d+$/.test(path.basename(dir))
  check(auto || full === manual)
  check(fs.realpathSync(full) === full && !fs.lstatSync(full).isSymbolicLink())
  if (auto) check(!fs.lstatSync(dir).isSymbolicLink() && !fs.lstatSync(root).isSymbolicLink())
  const stat = fs.statSync(full)
  validSize(stat)
  fs.accessSync(full, fs.constants.R_OK)
  return stat
}
function scanSaves(root) {
  const rows = []
  if (!root) return rows
  let accounts
  try { accounts = fs.readdirSync(root,{withFileTypes:true}) } catch { return rows }
  for (const a of accounts) {
    if (!a.isDirectory() || !/^\d+$/.test(a.name)) continue
    const dir = path.resolve(root,a.name)
    let files
    try { files = fs.readdirSync(dir) } catch { continue }
    for (const fileName of files) {
      const filePath = path.join(dir,fileName)
      try {
        const s = validate(root,filePath)
        const steamId = a.name
        rows.push({steamId,steamIdMasked:steamId.length>8 ?
          steamId.slice(0,4)+'••••••••'+steamId.slice(-4) : '••••',
          fileName,filePath,mtimeMs:s.mtimeMs,sizeBytes:s.size})
      } catch { /* Lewati file yang tidak dapat dibaca. */ }
    }
  }
  return rows.sort((a,b)=>b.mtimeMs-a.mtimeMs || a.filePath.localeCompare(b.filePath))
}
function choose(rows,last) {
  return rows.find(r=>r.filePath===last) || rows[0] || null
}
const stamp = s=>[s.dev,s.ino,s.size,s.mtimeMs,s.ctimeMs].join('/')
async function readStableWithMeta(root,file,manual,delay=450) {
  const before = validate(root,file,manual)
  await wait(delay)
  const key = stamp(before)
  check(stamp(validate(root,file,manual))===key)
  const handle = await fs.promises.open(file,fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW || 0))
  try {
    check(stamp(await handle.stat())===key && stamp(validate(root,file,manual))===key)
    const buf = await handle.readFile()
    check(buf.length===before.size && stamp(await handle.stat())===key &&
      stamp(validate(root,file,manual))===key)
    return {buffer:buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),mtimeMs:before.mtimeMs,sizeBytes:before.size}
  } finally { await handle.close() }
}
async function readStable(...args){return (await readStableWithMeta(...args)).buffer}
function watchSave(root,file,manual,notify,debounce=1500) {
  const current = ()=>{try { return stamp(validate(root,file,manual)) } catch {return null}}
  let last=current(), timer, watcher
  function changed() {
    clearTimeout(timer)
    timer=setTimeout(()=>{
      timer=null
      const next=current()
      if (next!==last) { last=next; notify() }
    },debounce)
  }
  try {
    watcher=fs.watch(path.dirname(file),(_,name)=>{
      if (!name || name.toLowerCase()===path.basename(file).toLowerCase()) changed()
    })
    watcher.on('error',()=>watcher.close())
  } catch { /* Pemeriksaan berkala tetap berjalan. */ }
  let seen=last
  const poll=setInterval(()=>{
    const next=current()
    if (seen!==next) { seen=next; if(next!==last && !timer) changed() }
  },2000)
  return ()=>{clearInterval(poll); watcher?.close(); clearTimeout(timer)}
}
module.exports={validate,scanSaves,choose,readStable,readStableWithMeta,watchSave}
