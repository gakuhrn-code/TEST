const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('api', {
  greet: (name) => fetch(`/api/greet/${encodeURIComponent(name)}`).then(r => r.json())
});
