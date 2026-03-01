import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'

console.log('✅ main.jsx loaded')
console.log('🔄 React version:', React.version)

const rootElement = document.getElementById('root')
console.log('📄 Root element:', rootElement)

if (!rootElement) {
  console.error('❌ Root element not found!')
  document.body.innerHTML = '<h1 style="color:red; text-align:center; margin-top:50px">Error: Root element not found</h1>'
} else {
  console.log('✅ Starting App import...')
  try {
    // Import App component with error handling
    import('./App.jsx').then(({ default: App }) => {
      console.log('✅ App imported successfully')
      const root = ReactDOM.createRoot(rootElement)
      root.render(
        <React.StrictMode>
          <App />
        </React.StrictMode>
      )
      console.log('✅ React app rendered successfully')
    }).catch((err) => {
      console.error('❌ Error importing or rendering App:', err)
      rootElement.innerHTML = '<h1 style="color:red; text-align:center; margin:20px">Error: ' + err.message + '</h1><pre>' + err.stack + '</pre>'
    })
  } catch (err) {
    console.error('❌ Unexpected error:', err)
    rootElement.innerHTML = '<h1 style="color:red">Error: ' + err.message + '</h1>'
  }
}


