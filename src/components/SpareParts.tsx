import React, { useState, useEffect } from 'react';
import './SpareParts.css';
import './MotorsMarketplace.css';

export const VEHICLE_TYPES = [
  'All Vehicles',
  'Cars & SUVs',
  'Bikes & Scooters',
  'Commercial Vans',
  'Buses',
  'Trucks / Lorries',
  'Agri Tractors',
  '3-Wheelers',
  'Electric (EV)'
];

export const PART_CATEGORIES = [
  'Tyres, Alloys & TPMS (All Vehicles)',
  'Braking Systems & Rotors',
  'Suspension, Steering & Arms',
  'Trims, Body Panels & Bumpers',
  'Dashboard, Dashcams & Infotainment',
  'Riding Wear, Helmets & Touring Gear',
  'Batteries, Electricals & EV Chargers',
  'Vehicle Care, Mats & Towing',
  'Filters, Oils & Engine Internals',
  'Clutch, Gearbox & Drivetrain'
];

export const VEHICLE_BRAND_MODELS: Record<string, Record<string, string[]>> = {
  'Cars & SUVs': {
    'Maruti Suzuki': ['Swift', 'Baleno', 'Brezza', 'Dzire', 'Ertiga', 'Grand Vitara', 'Fronx', 'WagonR', 'Alto K10', 'Ciaz'],
    'Hyundai': ['Creta', 'Venue', 'i20', 'Verna', 'Exter', 'Alcazar', 'Tucson', 'Aura', 'Grand i10 Nios'],
    'Tata Motors': ['Nexon', 'Punch', 'Harrier', 'Safari', 'Tiago', 'Tigor', 'Altroz', 'Curvv'],
    'Mahindra': ['Scorpio-N', 'XUV700', 'Thar / Thar Roxx', 'Bolero Neo', 'XUV 3XO', 'Scorpio Classic'],
    'Toyota': ['Innova Crysta', 'Innova HyCross', 'Fortuner', 'Urban Cruiser Hyryder', 'Glanza', 'Hilux'],
    'Honda': ['City 5th Gen', 'Elevate', 'Amaze', 'WR-V', 'Civic'],
    'Kia': ['Seltos', 'Sonet', 'Carens', 'EV6', 'Carnival'],
    'Volkswagen': ['Virtus', 'Taigun', 'Polo TSI', 'Vento', 'Tiguan'],
    'Skoda': ['Slavia', 'Kushaq', 'Octavia', 'Kodiaq', 'Superb'],
    'MG Motor': ['Hector', 'Astor', 'ZS EV', 'Comet EV', 'Gloster'],
    'Renault': ['Kiger', 'Triber', 'Kwid', 'Duster'],
    'Ford': ['EcoSport', 'Endeavour', 'Figo', 'Aspire']
  },
  'Bikes & Scooters': {
    'Royal Enfield': ['Classic 350', 'Hunter 350', 'Meteor 350', 'Himalayan 450', 'Bullet 350', 'Continental GT 650', 'Interceptor 650', 'Shotgun 650'],
    'Hero MotoCorp': ['Splendor Plus', 'HF Deluxe', 'Passion Pro', 'Glamour', 'Xpulse 200 4V', 'Xtreme 160R', 'Destini 125', 'Pleasure Plus'],
    'Honda 2Wheelers': ['Activa 6G / 125', 'Shine 125', 'SP 125', 'Unicorn', 'Dio', 'CB350 Hness', 'Hornet 2.0', 'CBR 650R'],
    'Bajaj Auto': ['Pulsar 150', 'Pulsar NS200', 'Pulsar N160', 'Platina 110', 'Dominar 400', 'Chetak EV', 'Avenger Cruise 220'],
    'TVS Motor': ['Apache RTR 160 4V', 'Apache RTR 200', 'Jupiter 110/125', 'Raider 125', 'Ntorq 125', 'Ronin 225', 'iQube Electric'],
    'Yamaha': ['YZF R15 V4', 'MT-15 V2', 'FZ-S Fi V4', 'Aerox 155', 'RayZR 125 Fi', 'Fazzio'],
    'Suzuki 2Wheelers': ['Access 125', 'Burgman Street', 'Gixxer SF 250', 'Avenis 125', 'V-Strom SX 250'],
    'KTM': ['Duke 200', 'Duke 250', 'Duke 390', 'RC 200', 'RC 390', 'Adventure 390'],
    'Jawa / Yezdi': ['Jawa 42', 'Jawa 350', 'Yezdi Adventure', 'Yezdi Scrambler', 'Yezdi Roadster'],
    'Kawasaki': ['Ninja 300', 'Ninja 400', 'Z650', 'Ninja 650', 'Versys 650']
  },
  '3-Wheelers': {
    'Bajaj Auto (RE)': ['RE Compact 4S (Petrol/CNG)', 'RE Maxima Cargo', 'Maxima Z Passenger', 'Compact Diesel', 'Qute Quadricycle'],
    'Piaggio Ape': ['Ape City Plus (CNG/Petrol)', 'Ape Auto DX', 'Ape Xtra LDX', 'Ape E-City FX Electric'],
    'Mahindra Alfa': ['Alfa DX Passenger', 'Alfa Load Champion', 'Alfa Plus Diesel', 'Mahindra Treo Electric'],
    'Atul Auto': ['Atul Rik Petrol/CNG', 'Atul Gem Cargo', 'Atul Elite Passenger EV'],
    'TVS King': ['TVS King Deluxe CNG', 'TVS King Duramax', 'TVS King Cargo']
  },
  'Commercial Vans': {
    'Maruti Suzuki (Eeco/Omni)': ['Eeco 5-Seater Std', 'Eeco 7-Seater AC', 'Eeco Cargo CNG', 'Omni 8-Seater (Legacy)'],
    'Force Motors (Traveller)': ['Traveller 3050 (9-13 Seater)', 'Traveller 3350 (14-17 Seater)', 'Traveller 4020 Super', 'Urbania Luxury MUV'],
    'Tata Motors (Magic/Winger)': ['Tata Magic Express 10-Seater', 'Tata Magic Mantra', 'Tata Winger Tourist/Executive', 'Tata Ace Gold EV/Diesel'],
    'Mahindra (Bolero Maxi/Supro)': ['Bolero Maxi Truck Plus', 'Bolero Camper 4x4', 'Supro Profit Truck Mini', 'Supro Van Passenger']
  },
  'Trucks / Lorries': {
    'Tata Motors Commercial': ['Tata 407 Gold SFC', 'Tata 709g LPT', 'Tata Signa 2823.K Tipper', 'Tata Signa 4825.T Heavy Truck', 'Tata Ultra T.7', 'Tata Prima 3530.K'],
    'Ashok Leyland': ['Dost+ / Bada Dost i4', 'Ecomet 1215 HE', 'Partner 6 Tyre', 'AVTR 2820 Multi-Axle', 'Captain 3123 Tipper', 'Taurus 2518'],
    'BharatBenz': ['1217C Tipper', '1617R Medium Rigid', '2823R Multi-Axle', '3528C Mining Tipper', '5528TT Tractor Trailer'],
    'Eicher Motors': ['Pro 2049 City Truck', 'Pro 3015 Medium Truck', 'Pro 6028 Tipper', 'Pro 8035XM Heavy Haulage'],
    'Mahindra Truck & Bus': ['Furio 7 Cargo', 'Furio 11 Heavy', 'Blazo X 28 Tipper', 'Blazo X 35 Haulage', 'Blazo X 49 Tractor Trailer'],
    'Volvo Trucks': ['Volvo FMX 460 Mining Tipper', 'Volvo FM 420 Puller', 'Volvo FH 520 Heavy Duty']
  },
  'Buses': {
    'Ashok Leyland Bus': ['Viking Passenger Chassis', 'Oyster School/Staff Bus', 'Freedom 42-Seater', 'MiTR Mini Bus'],
    'Tata Motors Bus': ['Starbus Ultra 34-Seater', 'LP 410 Bus Chassis', 'Starbus EV City Electric', 'Marcopolo Luxury Coach'],
    'Volvo Buses': ['Volvo 9400 B11R Multi-Axle', 'Volvo 9600 Intercity Luxury Coach', 'Volvo 8400 Low Floor City AC'],
    'Eicher Buses': ['Skyline Pro 3009', 'Starline 20.15', 'Route Star 24 Seater'],
    'BharatBenz Buses': ['1624 School/Tourist Bus', '917 Commuter Bus', '1017 Tourism AC'],
    'Force Motors Bus': ['Cruiser Deluxe', 'Citiline 10-Seater', 'Traveller Smart School Bus']
  },
  'Electric (EV)': {
    'Tata.ev': ['Nexon EV Long Range 45kWh', 'Punch EV Empowered', 'Tiago EV XT/XZ+', 'Tigor EV Tech', 'Curvv EV 55kWh'],
    'Ather Energy': ['Ather 450X 3.7kWh', 'Ather 450S 2.9kWh', 'Ather Rizta Family Scooter'],
    'MG Motor EV': ['MG ZS EV Excite', 'MG ZS EV Exclusive Pro ADAS', 'Comet EV'],
    'Mahindra EV': ['XUV400 Pro EL 39.4kWh', 'XUV400 EC 34.5kWh', 'Treo Electric'],
    'TVS Electric': ['TVS iQube S 3.4kWh', 'TVS iQube ST 5.1kWh'],
    'BYD Auto': ['BYD Atto 3 Extended Range', 'BYD Seal Premium AWD', 'BYD e6 MPV']
  },
  'Agri Tractors': {
    'Mahindra Tractor': ['575 DI XP Plus', 'Arjun Novo 605', 'Yuvo Tech+ 415', 'Oja 3140 4WD'],
    'Swaraj': ['Swaraj 744 FE', 'Swaraj 855 FE', 'Swaraj 735 XT', 'Swaraj Target 630'],
    'John Deere': ['5050 D GearPro', '5310 4WD', '5105 Utility', '5045 D PowerPro'],
    'Sonalika': ['DI 745 III Sikander', 'Tiger DI 65 4WD', 'Sikander DI 60', 'GT 26 Mini Tractor'],
    'Eicher Tractors': ['Eicher 380 Super DI', 'Eicher 485', 'Eicher 551 Super Plus'],
    'Escorts Farmtrac': ['Farmtrac 60 Powermaxx', 'Farmtrac 45 Classic', 'Powertrac Euro 50']
  }
};

const API_BASE = (import.meta as any).env?.VITE_API_URL || 'http://127.0.0.1:5000';

export default function SpareParts({ partnerDetails }: { partnerDetails?: any }) {
  const [selectedVehicleFilter, setSelectedVehicleFilter] = useState('All Vehicles');
  const [partsList, setPartsList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const defaultVehicleType = 'Cars & SUVs';
  const defaultBrand = Object.keys(VEHICLE_BRAND_MODELS[defaultVehicleType])[0];
  const defaultModel = VEHICLE_BRAND_MODELS[defaultVehicleType][defaultBrand][0];

  const [form, setForm] = useState({
    vehicleType: defaultVehicleType,
    brand: defaultBrand,
    model: defaultModel,
    category: PART_CATEGORIES[1],
    name: '',
    partNumber: '',
    price: '',
    stock: '24',
    location: 'Inside',
    imageUrl: '',
    imageName: ''
  });

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, imageUrl: reader.result as string, imageName: file.name }));
      }
    };
    reader.readAsDataURL(file);
  };

  const fetchSpares = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/spares`);
      if (res.ok) {
        const data = await res.json();
        setPartsList(Array.isArray(data.items) ? data.items : []);
      }
    } catch {
      setPartsList([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSpares();
  }, []);

  const handleVehicleTypeChange = (vType: string) => {
    const brands = Object.keys(VEHICLE_BRAND_MODELS[vType] || {});
    const firstBrand = brands[0] || '';
    const firstModel = firstBrand ? (VEHICLE_BRAND_MODELS[vType][firstBrand]?.[0] || '') : '';
    setForm((prev) => ({
      ...prev,
      vehicleType: vType,
      brand: firstBrand,
      model: firstModel
    }));
  };

  const handleBrandChange = (brand: string) => {
    const models = VEHICLE_BRAND_MODELS[form.vehicleType]?.[brand] || [];
    setForm((prev) => ({
      ...prev,
      brand,
      model: models[0] || ''
    }));
  };

  const handleOpenAddModal = () => {
    setEditingId(null);
    setForm({
      vehicleType: defaultVehicleType,
      brand: defaultBrand,
      model: defaultModel,
      category: PART_CATEGORIES[1],
      name: '',
      partNumber: '',
      price: '',
      stock: '24',
      location: 'Inside',
      imageUrl: '',
      imageName: ''
    });
    setShowAddModal(true);
  };

  const handleOpenEditModal = (item: any) => {
    const compat: string[] = Array.isArray(item.compatible) ? item.compatible : [];
    const matchedVType =
      VEHICLE_TYPES.find((vt) => vt !== 'All Vehicles' && compat.includes(vt)) ||
      (item.vehicleType === 'bike' ? 'Bikes & Scooters' : 'Cars & SUVs');
    const brands = Object.keys(VEHICLE_BRAND_MODELS[matchedVType] || {});
    const matchedBrand = brands.includes(item.brand) ? item.brand : (brands[0] || '');
    const models = VEHICLE_BRAND_MODELS[matchedVType]?.[matchedBrand] || [];
    const matchedModel = compat.find((c) => models.includes(c)) || models[0] || '';
    const descStr = String(item.desc || '');
    const locMatch = descStr.includes('Outside') ? 'Outside' : 'Inside';
    const stockMatch = descStr.match(/Stock:\s*(\d+)/i);

    setEditingId(item.id);
    setForm({
      vehicleType: matchedVType,
      brand: matchedBrand,
      model: matchedModel,
      category: PART_CATEGORIES.includes(item.systemCategory) ? item.systemCategory : PART_CATEGORIES[0],
      name: item.name || '',
      partNumber: item.subSystem || '',
      price: String(item.price || ''),
      stock: stockMatch ? stockMatch[1] : '24',
      location: locMatch,
      imageUrl: item.image || '',
      imageName: item.image ? 'Current Image' : ''
    });
    setShowAddModal(true);
  };

  const handleSavePart = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.price.trim()) {
      alert('Please enter Spare Part Name and Price.');
      return;
    }

    setSaving(true);
    const isBike = form.vehicleType === 'Bikes & Scooters';
    const numericPrice = Number(form.price.replace(/[^0-9.]/g, '')) || 0;

    try {
      const url = editingId ? `${API_BASE}/api/spares/${editingId}` : `${API_BASE}/api/spares`;
      const method = editingId ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          brand: form.brand,
          vehicleType: isBike ? 'bike' : 'car',
          compatible: [form.model, form.brand, form.vehicleType].filter(Boolean),
          categoryId: 'all',
          systemCategory: form.category,
          subSystem: form.partNumber.trim() || 'OEM',
          price: numericPrice,
          desc: `SKU: ${form.partNumber.trim() || 'OEM'} • Stock: ${form.stock || 10}`,
          image: form.imageUrl.trim() || undefined,
          merchantName: partnerDetails?.name || 'Partner Store',
          dispatchType: 'Self-Ship'
        })
      });

      if (res.ok) {
        setShowAddModal(false);
        setEditingId(null);
        setForm((prev) => ({ ...prev, name: '', partNumber: '', price: '', imageUrl: '', imageName: '' }));
        await fetchSpares();
      } else {
        alert('Failed to save spare part.');
      }
    } catch {
      alert('Unable to reach backend server.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeletePart = async (id: string) => {
    try {
      const res = await fetch(`${API_BASE}/api/spares/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setPartsList((prev) => prev.filter((item) => item.id !== id));
      }
    } catch {
      // ignore
    }
  };

  const filteredParts = partsList.filter((item) => {
    if (selectedVehicleFilter === 'All Vehicles') return true;
    const compat: string[] = Array.isArray(item.compatible) ? item.compatible : [];
    if (compat.some((c) => c === selectedVehicleFilter)) return true;
    const hasSpecificVehicleType = compat.some((c) => VEHICLE_TYPES.includes(c) && c !== 'All Vehicles');
    if (hasSpecificVehicleType) return false;
    if (selectedVehicleFilter === 'Bikes & Scooters' && item.vehicleType === 'bike') return true;
    if (selectedVehicleFilter === 'Cars & SUVs' && item.vehicleType === 'car') return true;
    return false;
  });

  const availableBrands = Object.keys(VEHICLE_BRAND_MODELS[form.vehicleType] || {});
  const availableModels = VEHICLE_BRAND_MODELS[form.vehicleType]?.[form.brand] || [];

  return (
    <div style={{ padding: '24px', maxWidth: '1280px', margin: '0 auto', fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '24px', fontWeight: 800, color: '#0f172a' }}>
            Spare Parts &amp; Accessories
          </h2>
          <p style={{ margin: '4px 0 0 0', fontSize: '13.5px', color: '#64748b' }}>
            Managed by {partnerDetails?.name || 'Partner Store'} • Live synced with User Store
          </p>
        </div>
        <button
          type="button"
          onClick={handleOpenAddModal}
          style={{
            background: '#2563eb',
            color: '#ffffff',
            border: 'none',
            borderRadius: '10px',
            padding: '10px 18px',
            fontSize: '14px',
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          + Add Spare Part
        </button>
      </div>

      {/* Vehicle Type Filter Pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '22px' }}>
        {VEHICLE_TYPES.map((vt) => {
          const active = selectedVehicleFilter === vt;
          return (
            <button
              key={vt}
              type="button"
              onClick={() => setSelectedVehicleFilter(vt)}
              style={{
                padding: '8px 14px',
                borderRadius: '8px',
                border: active ? '1px solid #2563eb' : '1px solid #e2e8f0',
                background: active ? '#2563eb' : '#ffffff',
                color: active ? '#ffffff' : '#334155',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              {vt}
            </button>
          );
        })}
      </div>

      {/* Parts Grid */}
      {loading ? (
        <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>Loading spare parts...</div>
      ) : filteredParts.length === 0 ? (
        <div
          style={{
            padding: '48px 24px',
            textAlign: 'center',
            background: '#f8fafc',
            border: '1px dashed #cbd5e1',
            borderRadius: '14px',
            color: '#64748b'
          }}
        >
          No spare parts added yet for <strong>{selectedVehicleFilter}</strong>. Click <strong>+ Add Spare Part</strong> to publish one.
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '18px' }}>
          {filteredParts.map((item) => (
            <div
              key={item.id}
              style={{
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '14px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 2px 8px rgba(15, 23, 42, 0.04)'
              }}
            >
              <div>
                <div style={{ height: '150px', background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', padding: '12px' }}>
                  {item.image ? (
                    <img src={item.image} alt={item.name} style={{ maxWidth: '120px', maxHeight: '120px', width: 'auto', height: 'auto', objectFit: 'contain' }} />
                  ) : (
                    <span style={{ color: '#94a3b8', fontSize: '13px' }}>No Image</span>
                  )}
                </div>
                <div style={{ padding: '14px' }}>
                  <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#2563eb', marginBottom: '6px' }}>
                    {(Array.isArray(item.compatible) ? item.compatible : []).slice(0, 3).join(' • ')}
                  </div>
                  <div style={{ fontSize: '15px', fontWeight: 700, color: '#0f172a', marginBottom: '4px' }}>
                    {item.name}
                  </div>
                  <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '10px' }}>
                    {item.desc || item.systemCategory}
                  </div>
                  <div style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>
                    ₹{Number(item.price).toLocaleString('en-IN')}
                  </div>
                </div>
              </div>
              <div style={{ padding: '10px 14px', borderTop: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                <button
                  type="button"
                  onClick={() => handleOpenEditModal(item)}
                  style={{
                    flex: 1,
                    background: '#f8fafc',
                    color: '#334155',
                    border: '1px solid #cbd5e1',
                    borderRadius: '8px',
                    padding: '6px 12px',
                    fontSize: '12.5px',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDeletePart(item.id)}
                  style={{
                    flex: 1,
                    background: '#fff1f2',
                    color: '#e11d48',
                    border: '1px solid #fecdd3',
                    borderRadius: '8px',
                    padding: '6px 12px',
                    fontSize: '12.5px',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Spare Part & Compatibility Modal */}
      {showAddModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '16px'
          }}
        >
          <div
            style={{
              background: '#ffffff',
              borderRadius: '16px',
              width: '100%',
              maxWidth: '640px',
              maxHeight: '88vh',
              overflowY: 'auto',
              padding: '16px 20px',
              boxShadow: '0 20px 40px rgba(15, 23, 42, 0.2)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <div>
                <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>
                  Add Spare Part &amp; Compatibility
                </h3>
                <p style={{ margin: '2px 0 0 0', fontSize: '12.5px', color: '#64748b' }}>
                  Add new spare part details and link compatible vehicles
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#64748b' }}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSavePart} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '4px' }}>Vehicle Type</label>
                  <select
                    value={form.vehicleType}
                    onChange={(e) => handleVehicleTypeChange(e.target.value)}
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                  >
                    {VEHICLE_TYPES.filter((v) => v !== 'All Vehicles').map((vt) => (
                      <option key={vt} value={vt}>{vt}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '4px' }}>Brand / Make</label>
                  <select
                    value={form.brand}
                    onChange={(e) => handleBrandChange(e.target.value)}
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                  >
                    {availableBrands.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '4px' }}>Model</label>
                  <select
                    value={form.model}
                    onChange={(e) => setForm((p) => ({ ...p, model: e.target.value }))}
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                  >
                    {availableModels.map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '4px' }}>Part Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                  >
                    {PART_CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '4px' }}>Spare Part Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder="e.g. Bosch Front Ceramic Brake Pad Set"
                  style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '4px' }}>Modal Number</label>
                  <input
                    type="text"
                    value={form.partNumber}
                    onChange={(e) => setForm((p) => ({ ...p, partNumber: e.target.value }))}
                    placeholder="e.g. BP-MS-SW04-2024"
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '4px' }}>Price (₹)</label>
                  <input
                    type="number"
                    required
                    value={form.price}
                    onChange={(e) => setForm((p) => ({ ...p, price: e.target.value }))}
                    placeholder="e.g. 2850"
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '4px' }}>Stock Quantity</label>
                <input
                  type="number"
                  value={form.stock}
                  onChange={(e) => setForm((p) => ({ ...p, stock: e.target.value }))}
                  style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '4px' }}>Product Image</label>
                <div
                  style={{
                    border: '1px dashed #cbd5e1',
                    borderRadius: '10px',
                    padding: '10px 12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    background: '#f8fafc'
                  }}
                >
                  {form.imageUrl ? (
                    <img
                      src={form.imageUrl}
                      alt="Preview"
                      style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                    />
                  ) : null}
                  <div style={{ flex: 1 }}>
                    {form.imageName && (
                      <div style={{ fontSize: '12px', fontWeight: 600, color: '#0f172a' }}>{form.imageName}</div>
                    )}
                    {form.imageUrl && (
                      <div style={{ fontSize: '11.5px', color: '#16a34a', fontWeight: 600 }}>✓ Uploaded successfully</div>
                    )}
                    <label
                      style={{
                        display: 'inline-block',
                        marginTop: '4px',
                        fontSize: '12px',
                        fontWeight: 700,
                        color: '#2563eb',
                        cursor: 'pointer'
                      }}
                    >
                      {form.imageUrl ? 'Change Image' : 'Upload Image'}
                      <input type="file" accept="image/*" onChange={handleImageFileChange} style={{ display: 'none' }} />
                    </label>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '8px' }}>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  style={{ padding: '9px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#ffffff', cursor: 'pointer', fontWeight: 600 }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  style={{ padding: '9px 18px', borderRadius: '8px', border: 'none', background: '#2563eb', color: '#ffffff', cursor: 'pointer', fontWeight: 700 }}
                >
                  {saving ? 'Saving...' : 'Save & Publish Part'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
