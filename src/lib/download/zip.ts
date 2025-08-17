import JSZip from 'jszip'

export async function zipAndDownload(files: { name: string; dataUrl: string }[], zipName: string) {
  const zip = new JSZip()
  for (const f of files) {
    const base64 = f.dataUrl.split(',')[1]
    zip.file(f.name, base64!, { base64: true })
  }
  const blob = await zip.generateAsync({ type: 'blob' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = zipName.endsWith('.zip') ? zipName : `${zipName}.zip`
  a.click()
  URL.revokeObjectURL(a.href)
}

