'use strict'
const {contextBridge,ipcRenderer}=require('electron')
contextBridge.exposeInMainWorld('e33Desktop',{
  scanSaves:()=>ipcRenderer.invoke('scan'),
  readSave:path=>ipcRenderer.invoke('read',path),
  chooseSaveFile:()=>ipcRenderer.invoke('pick'),
  setWatching:value=>ipcRenderer.invoke('watch',value),
  getInfo:()=>ipcRenderer.invoke('info'),
  onSaveChanged(callback){
    if(typeof callback!=='function') throw new TypeError()
    const listener=()=>callback()
    ipcRenderer.on('changed',listener)
    return ()=>ipcRenderer.removeListener('changed',listener)
  }
})
