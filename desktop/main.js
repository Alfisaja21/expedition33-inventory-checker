'use strict'
const {app,BrowserWindow,ipcMain,dialog,Menu,shell,session,screen}=require('electron')
const path=require('node:path')
const fs=require('node:fs')
const {fileURLToPath,pathToFileURL}=require('node:url')
const finder=require('./savefinder')
const base=app.getAppPath()
const index=path.join(base,'index.html')
const home=pathToFileURL(index).href
const title='Expedition 33 Inventory Checker'
const root=process.env.LOCALAPPDATA ?
  path.join(process.env.LOCALAPPDATA,'Sandfall','Saved','SaveGames') : null
let win,manual=null,selected=null,watching=true,stop,revision=0
app.commandLine.appendSwitch('disable-background-networking')
app.commandLine.appendSwitch('disable-component-update')
function signal(){ if(win && !win.isDestroyed()) win.webContents.send('changed') }
function monitor(){
  stop?.()
  if(selected && watching) stop=finder.watchSave(root,selected,manual,signal)
}
function settings(name,value){
  const file=path.join(app.getPath('userData'),name+'.json')
  try {
    if(value===undefined) return JSON.parse(fs.readFileSync(file,'utf8'))
    fs.writeFileSync(file,JSON.stringify(value),{mode:0o600})
  } catch { return null }
}
function handle(name,fn){
  ipcMain.handle(name,async(event,...args)=>{
    try {
      const frame=event.senderFrame
      if(!win || win.isDestroyed() || event.sender!==win.webContents || frame!==event.sender.mainFrame ||
        frame.url.split('#')[0]!==home) throw Error()
      return await fn(...args)
    } catch { throw new Error('Permintaan ditolak atau file belum siap.') }
  })
}
function allow(url){
  try {
    const u=new URL(url)
    if(u.protocol!=='file:' || u.host) return false
    const f=fileURLToPath(u)
    const rel=path.relative(base,f).split(path.sep).join('/')
    return (rel==='index.html' || /^(css|js|data)\/.+\.(css|js|svg|png|woff2?)$/i.test(rel)) &&
      fs.realpathSync(f)===path.join(fs.realpathSync(base),rel)
  } catch { return false }
}
function external(url){
  try {
    const u=new URL(url)
    if(/^https:\/\//i.test(url) && u.protocol==='https:' && u.hostname &&
      !u.username && !u.password && url.length<4096) shell.openExternal(u.href).catch(()=>{})
  } catch {}
}
function start(){
  const ses=session.fromPartition('e33')
  ses.webRequest.onBeforeRequest((req,done)=>done({cancel:!allow(req.url)}))
  ses.setPermissionRequestHandler((_wc,_perm,cb)=>cb(false))
  ses.setPermissionCheckHandler(()=>false)
  ses.on('will-download',(event,item)=>{
    if(!item.getURL().startsWith('blob:') || !/\.txt$/i.test(item.getFilename())) event.preventDefault()
  })
  const b=settings('window')
  const restore=b && ['x','y','width','height'].every(k=>Number.isSafeInteger(b[k])) &&
    b.width>=600 && b.height>=400 && screen.getAllDisplays().some(({workArea:w})=>
      b.x+80<w.x+w.width && b.x+b.width>w.x+80 && b.y>=w.y && b.y<w.y+w.height-40)
  win=new BrowserWindow({width:restore?b.width:1280,height:restore?b.height:860,
    ...(restore?{x:b.x,y:b.y}:{}),title,icon:path.join(__dirname,'icon.png'),
    webPreferences:{session:ses,preload:path.join(__dirname,'preload.js'),contextIsolation:true,
      sandbox:true,nodeIntegration:false,webSecurity:true,devTools:!app.isPackaged}})
  win.on('page-title-updated',e=>e.preventDefault())
  win.on('close',()=>{stop?.(); settings('window',win.getNormalBounds())})
  const wc=win.webContents
  if(!app.isPackaged) wc.on('before-input-event',(event,input)=>{
    if(input.type==='keyDown' && input.control && input.shift && input.code==='KeyI'){
      event.preventDefault()
      wc.toggleDevTools()
    }
  })
  wc.on('will-navigate',(e,url)=>{e.preventDefault(); external(url)})
  wc.on('will-redirect',e=>e.preventDefault())
  wc.setWindowOpenHandler(({url})=>{external(url);return {action:'deny'}})
  Menu.setApplicationMenu(Menu.buildFromTemplate([{label:'Aplikasi',submenu:[
    {label:'Muat ulang',accelerator:'Ctrl+R',click:signal},
    {label:'Buka folder save di Explorer',click:()=>{
      try {finder.validate(root,selected,manual);shell.showItemInFolder(selected)}
      catch {dialog.showMessageBox(win,{message:'Belum ada save yang dapat dibuka.'})}
    }},
    {label:'Tentang',click:()=>dialog.showMessageBox(win,{message:title,detail:'Versi '+app.getVersion()+' · Pembaca save lokal'})}
  ]}]))
  handle('scan',()=>finder.scanSaves(root))
  handle('info',()=>({last:settings('selection')?.filePath,watching}))
  handle('pick',async()=>{
    const res=await dialog.showOpenDialog(win,{properties:['openFile'],filters:[{name:'Save',extensions:['sav']}]})
    if(res.canceled) return null
    const file=res.filePaths[0]
    finder.validate(root,file,file)
    manual=file
    return file
  })
  handle('watch',value=>{
    if(typeof value!=='boolean') throw Error()
    watching=value
    monitor()
  })
  handle('read',async file=>{
    const id=++revision
    const buffer=await finder.readStableWithMeta(root,file,manual)
    if(id!==revision) throw Error()
    if(file!==selected){
      selected=file
      const row=finder.scanSaves(root).find(r=>r.filePath===file)
      settings('selection',row?{filePath:file,steamId:row.steamId}:{})
      monitor()
    }
    return buffer
  })
  win.loadFile(index)
}
if(!app.requestSingleInstanceLock()) app.quit()
else {
  app.on('second-instance',()=>{if(win){if(win.isMinimized())win.restore();win.focus()}})
  app.on('window-all-closed',()=>app.quit())
  app.whenReady().then(start)
}
