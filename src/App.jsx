import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [inventory, setInventory] = useState([]);
  
  // Unified Object-State mapping matrix tracking complex multi-field elements smoothly
  const [formData, setFormData] = useState({
    asset_name: '',
    category: '',
    serial_number: '',
    unit_price: '',
    status: 'Operational',
    last_inspected: ''
  });

  const [editId, setEditId] = useState(null);
  const [errors, setErrors] = useState({});
  const API_URL = 'http://localhost:5050/api/inventory'; 

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    try {
      const res = await axios.get(API_URL);
      setInventory(res.data);
    } catch (err) {
      console.error("Critical dataset download abort:", err);
    }
  };

  // Reusable multi-field handle state change monitor tracking atomic parameters automatically
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Advanced client-side schema verification tracking mechanisms
  const validateForm = () => {
    let activeErrors = {};
    if (!formData.asset_name.trim()) activeErrors.asset_name = "Asset tag tracking title notation is mandatory.";
    if (!formData.category) activeErrors.category = "Please match asset target catalog classifications.";
    if (!formData.serial_number.startsWith('SN-')) activeErrors.serial_number = "Valid structural serial tokens must initiate using standard 'SN-' markers.";
    if (Number(formData.unit_price) <= 0) activeErrors.unit_price = "Asset fiscal acquisition evaluations must clear values greater than 0.";
    if (!formData.last_inspected) activeErrors.last_inspected = "Date ledger timeline points are necessary records.";
    
    setErrors(activeErrors);
    return Object.keys(activeErrors).length === 0;
  };

  const handleFormSubmission = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      if (editId) {
        await axios.put(`${API_URL}/${editId}`, formData);
        setEditId(null);
      } else {
        await axios.post(API_URL, formData);
      }
      
      setFormData({
        asset_name: '',
        category: '',
        serial_number: '',
        unit_price: '',
        status: 'Operational',
        last_inspected: ''
      });
      fetchInventory();
    } catch (err) {
      alert("Pipeline operational breakdown error mapping. Ensure database constraints stay unbreached.");
    }
  };

  const initiateEditSequence = (item) => {
    setEditId(item.id);
    // Bind current matching element payload directly into active tracking context state loops
    setFormData({
      asset_name: item.asset_name,
      category: item.category,
      serial_number: item.serial_number,
      unit_price: item.unit_price,
      status: item.status,
      last_inspected: item.last_inspected.split('T')[0] // Clean database raw timestamp layouts elegantly
    });
  };

  const executePurgeCommand = async (id) => {
    if(window.confirm("Perform hard deletion protocol across selected unique enterprise hardware asset arrays?")) {
        try {
          await axios.delete(`${API_URL}/${id}`);
          fetchInventory();
        } catch (err) {
          console.error(err);
        }
    }
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'Segoe UI, sans-serif', maxWidth: '1100px', margin: '0 auto' }}>
      <h2 style={{ borderBottom: '3px solid #20232a', paddingBottom: '10px' }}>Enterprise IT Asset Ledger Management Dashboard</h2>
      
      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', marginTop: '20px' }}>
        
        {/* Dynamic Multi-Input Specialized Tracking Component Form Layout View */}
        <form onSubmit={handleFormSubmission} style={{ flex: '1', minWidth: '320px', background: '#f5f7f9', padding: '25px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          <h3 style={{ marginTop: '0' }}>{editId ? "Update Corporate Hardware Frame Parameters" : "Provision Corporate Capital Asset Elements"}</h3>
          
          <div style={{ marginBottom: '12px' }}>
            <label style={{ display: 'block', fontWeight: 'bold' }}>Asset Descriptor Identity Tag:</label>
            <input type="text" name="asset_name" value={formData.asset_name} onChange={handleInputChange} style={{ width: '100%', padding: '8px', borderRadius: '4px' }}/>
            {errors.asset_name && <span style={{ color: 'red', fontSize: '0.85rem' }}>{errors.asset_name}</span>}
          </div>

          <div style={{ marginBottom: '12px' }}>
            <label style={{ display: 'block', fontWeight: 'bold' }}>Operating Category Groupings:</label>
            <select name="category" value={formData.category} onChange={handleInputChange} style={{ width: '100%', padding: '8px', borderRadius: '4px' }}>
              <option value="">-- Choose Segment Matrix Alignment --</option>
              <option value="Workstations">Workstations & Compute Nodes</option>
              <option value="Networking">Networking Switch Fabrics</option>
              <option value="Servers">High Availability Server Infrastructure</option>
            </select>
            {errors.category && <span style={{ color: 'red', fontSize: '0.85rem' }}>{errors.category}</span>}
          </div>

          <div style={{ marginBottom: '12px' }}>
            <label style={{ display: 'block', fontWeight: 'bold' }}>Hardware Serial Fingerprint String:</label>
            <input type="text" name="serial_number" placeholder="SN-XXXXX" value={formData.serial_number} onChange={handleInputChange} style={{ width: '100%', padding: '8px', borderRadius: '4px' }}/>
            {errors.serial_number && <span style={{ color: 'red', fontSize: '0.85rem' }}>{errors.serial_number}</span>}
          </div>

          <div style={{ marginBottom: '12px' }}>
            <label style={{ display: 'block', fontWeight: 'bold' }}>Unit Base Acquisition Price (₦):</label>
            <input type="number" name="unit_price" value={formData.unit_price} onChange={handleInputChange} style={{ width: '100%', padding: '8px', borderRadius: '4px' }}/>
            {errors.unit_price && <span style={{ color: 'red', fontSize: '0.85rem' }}>{errors.unit_price}</span>}
          </div>

          <div style={{ marginBottom: '12px' }}>
            <label style={{ display: 'block', fontWeight: 'bold' }}>Real-time Life-cycle Allocation Status:</label>
            <select name="status" value={formData.status} onChange={handleInputChange} style={{ width: '100%', padding: '8px', borderRadius: '4px' }}>
              <option value="Operational">Operational / Active Deployment</option>
              <option value="In-Maintenance">In-Maintenance / Verification Required</option>
              <option value="Decommissioned">Decommissioned / Salvage Terminated</option>
            </select>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontWeight: 'bold' }}>Last Inspection Timeline Point:</label>
            <input type="date" name="last_inspected" value={formData.last_inspected} onChange={handleInputChange} style={{ width: '100%', padding: '8px', borderRadius: '4px' }}/>
            {errors.last_inspected && <span style={{ color: 'red', fontSize: '0.85rem' }}>{errors.last_inspected}</span>}
          </div>

          <button type="submit" style={{ width: '100%', background: '#20232a', color: '#61dafb', padding: '12px', border: 'none', fontWeight: 'bold', borderRadius: '4px', cursor: 'pointer' }}>
            {editId ? "Commit Parameters Re-Alignment" : "Complete Asset Integration Registry"}
          </button>
        </form>

        {/* Scaled Global Dataset View Tabular Render Component Representation Interface View */}
        <div style={{ flex: '2', minWidth: '500px' }}>
          <h3>Global Hardware Infrastructure Inventory Matrix</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#20232a', color: '#fff' }}>
                <th style={{ padding: '8px' }}>Asset Identifier Name</th>
                <th style={{ padding: '8px' }}>Classification</th>
                <th style={{ padding: '8px' }}>Serial Token</th>
                <th style={{ padding: '8px' }}>Valuation Cost</th>
                <th style={{ padding: '8px' }}>Status Code</th>
                <th style={{ padding: '8px' }}>Actions Matrix Mapping</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map((item) => (
                <tr key={item.id}>
                  <td style={{ padding: '8px', borderBottom: '1px solid #ccc' }}>{item.asset_name}</td>
                  <td style={{ padding: '8px', borderBottom: '1px solid #ccc' }}>{item.category}</td>
                  <td style={{ padding: '8px', borderBottom: '1px solid #ccc' }}><code>{item.serial_number}</code></td>
                  <td style={{ padding: '8px', borderBottom: '1px solid #ccc' }}>₦{Number(item.unit_price).toLocaleString()}</td>
                  <td style={{ padding: '8px', borderBottom: '1px solid #ccc' }}></td>
                    <span style={{
                      padding: '4px 8px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold',
                      background: item.status === 'Operational' ? '#e1f5fe' : item.status === 'In-Maintenance' ? '#fff3e0' : '#ffebee',
                      color: item.status === 'Operational' ? '#0288d1' : item.status === 'In-Maintenance' ? '#f57c00' : '#c62828'
                    }}>{item.status}</span>
                  
                  <td style={{ padding: '8px', borderBottom: '1px solid #ccc' }}>
                    <button onClick={() => initiateEditSequence(item)} style={{ marginRight: '5px', background: '#0288d1', color: '#fff', border: 'none', padding: '4px 8px', borderRadius: '3px', cursor: 'pointer' }}>Edit</button>
                    <button onClick={() => executePurgeCommand(item.id)} style={{ background: '#d32f2f', color: '#fff', border: 'none', padding: '4px 8px', borderRadius: '3px', cursor: 'pointer' }}>Purge</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;