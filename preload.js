const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('api', {
  sendData: (data) => ipcRenderer.send('to-main', data),
  onUpdate: (callback) => window.addEventListener('message', callback)
})