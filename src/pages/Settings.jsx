import { useState } from 'react'
import { getSettings, saveSettings } from '../utils/api'

export default function Settings() {
  const [settings, setSettings] = useState(getSettings())
  
  const handleSave = () => {
    saveSettings(settings)
    alert('Settings saved!')
  }
  
  return (
    <div>
      <h1>Settings</h1>
      <div className="card">
        <label>
          Site Name:
          <input 
            value={settings.siteName} 
            onChange={e => setSettings({...settings, siteName: e.target.value})}
          />
        </label>
        <br /><br />
        <label>
          <input 
            type="checkbox" 
            checked={settings.darkMode}
            onChange={e => setSettings({...settings, darkMode: e.target.checked})}
          />
          Dark Mode
        </label>
        <br /><br />
        <button className="btn btn-primary" onClick={handleSave}>Save</button>
      </div>
    </div>
  )
}
