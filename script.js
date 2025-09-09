document.getElementById("inspectBtn").addEventListener("click", async () =
  const log = document.getElementById("statusLog"); 
  log.innerText = "🔍 Inspection started..."; 
  const inspectionData = { 
    inspector: "Dennis", 
    module: "CVC Onsite Inspection", 
    timestamp: new Date().toISOString(), 
    status: "Complete" 
  }; 
  const zip = new JSZip(); 
  zip.file("inspection.json", JSON.stringify(inspectionData, null, 2)); 
  zip.file("restore.txt", "Restore point: v1.0.1 ^| 2025-09-09 ^| CDC SMART BIZ"); 
  const blob = await zip.generateAsync({ type: "blob" }); 
  const link = document.createElement("a"); 
  link.href = URL.createObjectURL(blob); 
  link.download = "cvc-inspection-v1.zip"; 
  link.click(); 
  log.innerText = "✅ Inspection complete. ZIP sealed and downloaded."; 
}); 
